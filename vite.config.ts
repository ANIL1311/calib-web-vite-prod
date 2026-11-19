import vinext from 'vinext';
import {defineConfig} from 'vite';
export default defineConfig({
  plugins:[vinext()],
  ssr:{external:['mysql2','mysql2/promise','exceljs','nodemailer']},
  server:{fs:{deny:['.env','.env.*','**/.git/**','**/server/**','**/scripts/**','**/*.pem']}}
});
