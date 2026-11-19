import {mkdir,access,writeFile,readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
import mysql from 'mysql2/promise';
import {settingsDir} from '../server/store.mjs';
process.umask(0o077);
const dir=settingsDir, data=join(dir,'mysql-data'), socketPath=join(dir,'mysql.sock');
const mysqld=process.env.MYSQLD || '/opt/homebrew/opt/mysql@8.4/bin/mysqld';
await mkdir(data,{recursive:true,mode:0o700});
const exists=async path=>access(path).then(()=>true,()=>false);
if(!await exists(join(data,'mysql')))execFileSync(mysqld,['--no-defaults','--initialize-insecure','--datadir='+data],{stdio:'inherit'});
if(!await exists(socketPath))execFileSync(mysqld,['--no-defaults','--daemonize','--skip-networking','--mysqlx=OFF','--datadir='+data,'--socket='+socketPath,'--pid-file='+join(dir,'mysql.pid'),'--log-error='+join(dir,'mysql.log')]);
const configFile=join(dir,'database.json');
if(!await exists(configFile)){
  const root=await mysql.createConnection({socketPath,user:'root'});
  try{
    const database='calib_portal',user='calib_app',password=randomBytes(32).toString('hex');
    await root.query('CREATE DATABASE IF NOT EXISTS calib_portal CHARACTER SET utf8mb4');
    await root.query("CREATE USER IF NOT EXISTS 'calib_app'@'localhost' IDENTIFIED BY ?",[password]);
    await root.query("ALTER USER 'calib_app'@'localhost' IDENTIFIED BY ?",[password]);
    await root.query("GRANT ALL ON calib_portal.* TO 'calib_app'@'localhost'");
    await writeFile(configFile,JSON.stringify({socketPath,user,password,database}),{mode:0o600,flag:'wx'});
  }finally{await root.end();}
}
const app=await mysql.createConnection(JSON.parse(await readFile(configFile,'utf8')));
await app.ping();await app.end();
console.log('Local MySQL is ready on its private Unix socket.');
