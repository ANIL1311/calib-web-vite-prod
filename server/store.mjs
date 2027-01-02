import mysql from 'mysql2/promise';
import {AsyncLocalStorage} from 'node:async_hooks';
import {createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

export const settingsDir = join(homedir(), 'Library', 'Application Support', 'CalibPortal');
let pool;
export function database() {
  if (!pool) {
    const config = process.env.DATABASE_URL || JSON.parse(readFileSync(join(settingsDir, 'database.json'), 'utf8'));
    pool = mysql.createPool(config);
  }
  return pool;
}
const context = new AsyncLocalStorage();
export const book = name => context.getStore().books[name];
export const sessionStore = () => context.getStore().sessions;
export const digestHex_ = text => createHash('sha256').update(text).digest('hex');
export function makePasswordHash_(password) {
  const salt = randomBytes(16).toString('hex');
  return ['scrypt',salt,scryptSync(password,salt,32).toString('hex')].join('$');
}
export function verifyPassword_(password, stored) {
  const [algorithm,salt,hash] = String(stored).split('$');
  if (!salt || !/^[a-f\d]{64}$/i.test(hash)) return false;
  const bytes = algorithm === 'scrypt' ? scryptSync(password,salt,32) :
    algorithm === 'sha256' ? Buffer.from(digestHex_(salt+':'+password),'hex') : null;
  return Boolean(bytes && timingSafeEqual(bytes, Buffer.from(hash,'hex')));
}
export function formatDate(date, pattern) {
  const iso = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
  const [yyyy,mm,dd] = iso.split('-');
  return pattern.replace('yyyy',yyyy).replace('MM',mm).replace('dd',dd);
}
export function createSession_(email,role,designation) {
  const token = randomUUID();
  sessionStore().create = {token,email,role,designation};
  return token;
}
export function getSession_(token) {
  const sessions = sessionStore();
  return token && sessions.token === token ? sessions.current : null;
}

// Row numbers and extra columns are significant in historical payroll and SRF records.
class Table {
  constructor(name) { this.name=name; this.rows=[]; this.dirty=new Set(); this.width=0; }
  getName() { return this.name; }
  getLastRow() { return this.rows.length; }
  getLastColumn() { return this.width; }
  appendRow(row) { this.getRange(this.rows.length+1,1,1,row.length).setValues([row]); }
  getDataRange() { return this.getRange(1,1,this.rows.length,this.width); }
  getRange(row,col,height=1,width=1) {
    const read = () => Array.from({length:height},(_,i)=>Array.from({length:width},(_,j)=>this.rows[row+i-1]?.[col+j-1] ?? ''));
    const write = values => {
      if (values.length!==height || values.some(r=>r.length!==width)) throw Error('Invalid table range dimensions');
      values.forEach((valuesRow,i)=>{
        const index=row+i-1;
        const target=this.rows[index] ||= [];
        valuesRow.forEach((v,j)=>{target[col+j-1]=v instanceof Date ? v.toISOString() : v;});
        this.dirty.add(index);
      });
      this.width=Math.max(this.width,col+width-1);
    };
    return {getValues:read,getDisplayValues:()=>read().map(r=>r.map(String)),setValues:write,setValue:v=>write([[v]])};
  }
}
class Book {
  constructor() { this.tables=new Map(); }
  getSheets() { return [...this.tables.values()]; }
  getSheetByName(name) { return this.tables.get(name); }
  insertSheet(name) {
    if(this.tables.has(name)) throw Error('Duplicate table '+name);
    const table=new Table(name); this.tables.set(name,table); return table;
  }
}
export async function transaction(token, work, {salary=false,mainTables}={}) {
  const conn=await database().getConnection();
  try {
    await conn.beginTransaction();
    // One InnoDB row serializes cross-module numbering, audit trails and revision checks.
    await conn.query('SELECT id FROM portal_lock WHERE id=1 FOR UPDATE');
    const books={main:new Book(),salary:new Book()};
    const scopes=salary?['main','salary']:['main'];
    const params=[scopes];
    let filter='r.scope_name IN (?)';
    if(mainTables){
      filter+=" AND (r.scope_name='salary' OR r.table_name IN (?))";
      params.push(mainTables);
    }
    const [records]=await conn.query(
      'SELECT t.id AS table_id,r.scope_name,r.table_name,r.row_no,r.cells FROM portal_rows r JOIN portal_tables t USING(scope_name,table_name) WHERE '+
      filter,params);
    // Sort metadata in the application so MySQL does not sort large JSON payloads.
    records.sort((a,b)=>a.table_id-b.table_id || a.row_no-b.row_no);
    for (const {scope_name,table_name,row_no,cells} of records) {
      const table=books[scope_name].getSheetByName(table_name) || books[scope_name].insertSheet(table_name);
      table.rows[row_no-1]=cells; table.width=Math.max(table.width,cells.length);
    }
    const [active]=token ? await conn.execute('SELECT email,role,designation FROM portal_sessions WHERE token_hash=? AND expires_at>UTC_TIMESTAMP()',[digestHex_(token)]) : [[]];
    const sessions={token,current:active[0],remove(){this.current=null;this.deleted=true;}};
    const result=await context.run({books,sessions},work);
    if(result?.success===false) { await conn.rollback(); return result; }
    for(const scope of scopes) for(const table of books[scope].getSheets()) {
      if(!table.dirty.size) continue;
      await conn.execute('INSERT IGNORE INTO portal_tables(scope_name,table_name) VALUES(?,?)',[scope,table.name]);
      for(const i of table.dirty) {
      await conn.execute('INSERT INTO portal_rows(scope_name,table_name,row_no,cells) VALUES(?,?,?,?) ON DUPLICATE KEY UPDATE cells=?',
        [scope,table.name,i+1,JSON.stringify(table.rows[i]),JSON.stringify(table.rows[i])]);
      }
    }
    if(sessions.create) {
      const {token,email,role,designation}=sessions.create;
      await conn.execute('INSERT INTO portal_sessions VALUES(?,?,?,?,UTC_TIMESTAMP()+INTERVAL 30 MINUTE)',[digestHex_(token),email,role,designation||'']);
      await conn.query('DELETE FROM portal_sessions WHERE expires_at<=UTC_TIMESTAMP()');
    }
    if(sessions.revokeEmail) await conn.execute('DELETE FROM portal_sessions WHERE email=?',[sessions.revokeEmail]);
    if(sessions.deleted && token) await conn.execute('DELETE FROM portal_sessions WHERE token_hash=?',[digestHex_(token)]);
    else if(sessions.current) await conn.execute('UPDATE portal_sessions SET expires_at=UTC_TIMESTAMP()+INTERVAL 30 MINUTE WHERE token_hash=?',[digestHex_(token)]);
    await conn.commit();
    return result;
  } catch(error) {await conn.rollback();throw error;} finally {conn.release();}
}
