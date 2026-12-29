# BLR Calibration Portal

The production server defaults to port 3000 and uses the `PORT` environment variable when provided. The development server runs locally at http://127.0.0.1:5176. The frontend uses React 19, the App Router, vinext and Vite 8, following the UDP frontend stack. React renders the sign-in and dashboard shells. The existing calibration forms, calculations, print layouts and PDF generators run as browser JavaScript. The Node API uses MySQL 8.4 and InnoDB transactions.

For new user-facing date-only fields, lists, previews and generated documents, use DD/MM/YYYY. Store and exchange date-only values as YYYY-MM-DD, and preserve existing non-date placeholders.

## Running locally

Use Node 22.13 or newer. The private MySQL launcher targets macOS with Homebrew. Install MySQL with `brew install mysql@8.4`. Run these commands from this repository.

```sh
npm ci
node scripts/local-mysql.mjs
npm run db:init -- --admin
npm run build
npm start
```

The admin bootstrap is for a fresh installation. It creates a random password and writes the email and password to `~/Library/Application Support/CalibPortal/local-login.txt` with owner-only permissions. On this machine the account is already provisioned. For subsequent starts use `node scripts/local-mysql.mjs` and `npm start`. Use `npm run dev` for Vite development with hot reload after stopping the built server on the same port. After a backend or asset change, rebuild before running `npm start`.

The private MySQL instance accepts connections through an owner-protected Unix socket. Data, database connection settings and the local mail folder live outside the repository in `~/Library/Application Support/CalibPortal`. To use another MySQL instance, provision an empty database, set `DATABASE_URL` in the environment or `.env.local`, then run `npm run db:init`. The account needs schema permissions for initialization and read/write access for normal operation. For another local installation path, set `MYSQLD` to the server binary.

## Custom letterhead conversion

Custom Letter Head prints the active XLSX worksheet with LibreOffice before placing it on the uploaded PDF letterhead. Install LibreOffice on the server or set `LIBREOFFICE_BIN` to its `soffice` executable. The local Codex runtime is also detected when available. This option supports XLSX files up to 20 MB; Excel and LibreOffice can differ in fonts, formulas, and pagination, so review generated reports against the source workbook. Report pages are rendered as images in the final PDF. Files are processed in a temporary directory and removed after conversion. Other Letter Head options do not require LibreOffice.

## AWS deployment

Deploy the `calib-portal` directory as the application root. Install all dependencies (including dev dependencies), run `npm run build`, and use `npm start` to run the built application. The server listens on `0.0.0.0` and honors the platform's `PORT`; set `PORT=5176` locally if you want to retain the previous production-server port. The build and start commands require the packages listed in `devDependencies`, including vinext and Vite.

Create a MySQL database reachable from the application and configure `DATABASE_URL` as `mysql://user:password@host:3306/database` (URL-encode special characters in credentials). Import the SQL dump into the empty target database, for example `mysql -h HOST -u USER -p DATABASE < backup.sql`. The dump contains application and payroll data, so transfer and store it securely and do not include it in the deployment ZIP. Set `APP_URL` to the public HTTPS URL and configure email settings below. Check the target MySQL version and connectivity before importing, and take a fresh export at cutover if local data has changed.

## Application coverage

| Area | Migrated behavior |
| --- | --- |
| Sign-in and users | Email/password verification, password setup and one-use reset links, inactive-user checks, admin/technical-manager permissions, separate payroll access, inactivity timeout and logout. Sessions use HttpOnly same-site cookies. Imported compatible password hashes upgrade on successful login. |
| Employees and customers | Create and update employees, activate/deactivate accounts, customer onboarding, contacts and aliases, customer search and audit history. |
| Quotations | Catalog and price history, multiple item types, charges, GST, discounts, rounding, revisions, quotation PDFs, admin email approval and email history. |
| Service request forms | Quote-linked and standalone SRFs, Lab and Onsite, NABL and Non-NABL, device quantities, checklists, review, edit, print and document links. |
| Billing | Manual and linked invoices, partial billing by device, multiple SRFs, invoice revisions, archived invoices, tax treatment, payment QR, eligible signatures, PDF preview and download. |
| Letterhead and reports | Calibration workbook/CSV input, NABL, Non-NABL and plain report output, PDF generation and history. The separate Reports navigation tile retains its original placeholder. |
| Payroll | Salary workbook input, monthly calculations, individual and combined payslips, history and Excel audit workbooks with a summary, employee sheets and formulas. |
| Dashboard | Quarterly quotation and invoice metrics, quotation trends, role-aware navigation, filters and local time display. |

## Importing existing records

Administrators can maintain the instrument catalog and invoice state codes from **Reference data** in the portal. The lists support search, adding, editing, removing, and restoring entries. Removing an entry hides it from new quotations or invoice lookups; it does not change historical documents. Existing blank `Active` values are treated as active. Renamed instruments retain a removed copy of their old name so the quotation history cannot recreate it during catalog backfill.

A fresh installation starts with a local administrator and empty business modules. The local restore on 19 November 2026 imported the operational and salary workbooks and retained the bootstrap administrator. The original XLSX exports, before-restore SQL backup, restored data dump and reconciliation report are under the local Application Support folder in `CalibPortal/imports/restore-qcGNda/`. For a real migration, export the operational and salary Google workbooks separately as XLSX. Import into a fresh MySQL database. Skip the admin bootstrap when the operational workbook already contains users. Use the same database configuration for all commands.

```sh
npm run db:init
npm run db:import -- main "/path/to/calibration.xlsx"
npm run db:import -- salary "/path/to/payroll.xlsx"
```

The importer preserves worksheet names, column headers, extra columns, row positions, dates, cached formula values and zero-padded identifiers. Each workbook import runs as one transaction. A populated destination sheet, unsupported cell value or formula missing its cached value aborts the import. The source workbook supplies the calculated values. Excel error cells keep their displayed error text. Payroll month keys retain their month format, and timestamp columns use the source portal’s Asia/Kolkata time zone. MySQL does not execute arbitrary spreadsheet formulas after import. Back up the destination before a real cutover and reconcile users, document numbers, totals, audit history and representative payroll periods against the exports.

MySQL stores each source row as a JSON cell array indexed by workbook, table and row number. This preserves historical schemas and custom columns. Multi-module operations acquire a shared InnoDB lock row before checking balances, revisions and sequence numbers. This first port favors consistency and compatibility. Measure concurrency and query performance with representative data before moving a multi-user production workload.

## Email and payroll configuration

Set local variables in `.env.local` and restart the app. Use environment variables or a secret store for deployed credentials.

| Setting | Purpose |
| --- | --- |
| APP_URL | Base URL for password reset links. Defaults to the local portal. |
| SMTP_URL, SMTP_FROM | SMTP transport and sender for password resets. With SMTP unset, the app saves an EML file under the private local mail folder. |
| QUOTATION_EMAIL_FROM, QUOTATION_EMAIL_SENDER_NAME, QUOTATION_EMAIL_REPLY_TO | Authorized quotation sender, display name and reply address. |
| GMAIL_OAUTH_CLIENT_ID, GMAIL_OAUTH_CLIENT_SECRET, GMAIL_OAUTH_REFRESH_TOKEN | Gmail credentials for sending approved quotations with PDF attachments. Use a token authorized for the configured mailbox and Gmail send scope. |
| SALARY_ACCESS_EMAILS | Optional comma-separated payroll access list. Defaults to the two accounts allowed by the original application. The local bootstrap administrator does not acquire salary access through its role. |

## Verification

`npm test` uses the private local MySQL socket to create a uniquely named temporary test database and removes it afterward. Tests use generated credentials and synthetic XLSX fixtures. They cover workbook import, role gates, employee and customer changes, audit logs, concurrent quotation creation, quote-to-SRF conversion, linked partial billing, invoice retries/revisions/archival, letterhead history, payroll XLSX contents, email request construction, reset-token reuse and logout. The Gmail transport is simulated and reset emails go to a temporary local folder.

Browser checks on the built app covered sign-in, reopening the session, seven module entry points, invoice PDF generation and rendering, quotation PDF generation, NABL letterhead PDF generation and logout. Live Gmail/SMTP delivery, production workbook reconciliation, production-scale load and every historical document layout require validation with the intended data and credentials.

## Calibration and mapping reminder service on Railway

Deploy a separate service from the same repository and branch as the portal. Give it the same `DATABASE_URL` and live mail settings as the portal, with access to the same MySQL database. Set its start command to `npm run reminders` and its Railway Cron Schedule to `0 10 * * *` and `30 3 * * *` (3:30 PM and 9:00 AM Asia/Kolkata; Railway cron uses UTC). If Railway allows only one schedule per service, use `0 10 * * *` for the afternoon service and a separate `30 3 * * *` morning service with the same configuration. Do not put a schedule on the web service. The reminder process exits after each run and closes its database connections. The database user needs permission to create the `reminder_runs` table on first run.

Before enabling the schedule, run `npm run reminders -- --preview` in an environment connected to the intended database; preview does not send mail or create the run table. Preview output contains customer and invoice information and should be treated as private. Review the results and check the existing SMTP (`SMTP_URL`, `SMTP_FROM`) or Gmail OAuth configuration (`GMAIL_OAUTH_CLIENT_ID`, `GMAIL_OAUTH_CLIENT_SECRET`, `GMAIL_OAUTH_REFRESH_TOKEN`, `QUOTATION_EMAIL_FROM`). Unlike password-reset development mail, reminders fail if a live transport is not configured. Gmail OAuth uses the quotation sender by default. Check actual email delivery after enabling.

Every run emails all three operations recipients when any identified device is due from today through 30 days ahead, inclusive. Otherwise, it emails only Anil with the next known future device, if any. The message includes a CSV for due devices and a separate CSV for invoice items needing review. Due dates use one calendar year from the invoice date (29 February becomes 28 February in a non-leap year); overdue devices are excluded. A later invoice for the same customer name, serial number (or device ID if serial is absent), and service supersedes an earlier one. Records with missing device identifiers, missing types, or missing invoice details need review; this means the digest is not a complete inventory until those records are corrected.

`reminder_runs` records one morning and one afternoon run per India date, including counts, errors, and the mail provider's message ID. A MySQL advisory lock prevents overlapping jobs. A send interrupted after it starts is marked `uncertain`, because the mail provider may have accepted it; inspect the sender's sent mail and the run row before any manual retry. Similarly, inspect a failed run before clearing its row for retry. Monitor failed or missing runs in Railway; the twice-daily email acts as a heartbeat but cannot itself alert if the job or mail provider is unavailable.
