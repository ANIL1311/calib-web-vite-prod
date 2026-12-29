import {randomUUID} from 'node:crypto';
import {book, sessionStore, createSession_, getSession_, makePasswordHash_, verifyPassword_, digestHex_, formatDate} from './store.mjs';
import {sendResetEmail, sendQuotation} from './mail.mjs';
import {AuditWorkbook} from './audit-workbook.mjs';

const SESSION_EXPIRY_SECONDS = 30 * 60;

const PASSWORD_RESET_EXPIRY_MINUTES = 60;
const APP_NAME = "BLR Calibration Service Hub";
const APP_VERSION = "v-2.0.0";
const APP_COPYRIGHT = "Copyright © 2026 BLR Techno Solutions Pvt Ltd";
const COMPANY_NAME = "BLR TECHNO SOLUTIONS (OPC) PVT.LTD.";
const COMPANY_ADDRESS = "No.16, Vinayaka Nilaya, 2nd main, Chandra Layout, Vijaya Nagar, Bangalore-560040.";
const COMPANY_CONTACT = "Landline: 080-49892288, Mobile: 8904522123, Mail: blrcalibration@gmail.com";
const QUOTATION_COMPANY_CONTACT = "Landline: 080-49892288, Mobile: 8904522123 / 9739040484, Mail: blrcalibration@gmail.com / vinfo@blrts.live";
const QUOTATION_CERTIFICATE_NUMBER = "CC-3824";
const COMPANY_LOGO_DATA_URL = "data:image/png;base64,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";
const USERS_SHEET_NAME = "Users";
const LEGACY_EMPLOYEES_SHEET_NAME = "Employees";
const SRF_SHEET_NAME = "SRF";
const QUOTATION_SHEET_NAME = "Quotations";
const INSTRUMENT_CATALOG_SHEET_NAME = "Instrument Catalog";
const QUOTATION_AUDIT_SHEET_NAME = "Quotation Audit Log";
const CUSTOMER_AUDIT_SHEET_NAME = "Customer Audit Log";
const PAYSLIP_HISTORY_SHEET_NAME = "Payslip History";
const LETTERHEAD_HISTORY_SHEET_NAME = "Letter Head History";
const LAB_FOOTER_CODE = "LAB/7.1/FF/02";
const ONSITE_FOOTER_CODE = "LAB/7.1/FF/03";
const QUOTATION_FOOTER_CODE = "LAB/7.1/FF/01";
const GST_PERCENT = 18;
const USER_HEADERS = [
  "name",
  "email",
  "designation",
  "employee_phone",
  "aadhaar_number",
  "date_of_join",
  "date_of_birth",
  "role",
  "status",
  "inactive_at",
  "inactive_by",
  "pass_hash",
  "pass_set"
];
const SRF_HEADERS = [
  "SRF No",
  "Quotation No",
  "SRF Type",
  "Reporting Address",
  "Reporting Same As Customer",
  "Updated At",
  "Updated By",
  "Created At",
  "Created By",
  "Customer Name",
  "Customer ID",
  "Customer Phone",
  "Customer Email",
  "Customer Alt Phone",
  "Customer Alt Email",
  "Customer Address",
  "DC Reference No",
  "Customer SPOC Name",
  "Customer SPOC Email",
  "Customer SPOC Phone",
  "Customer Alternate SPOC Name",
  "Customer Alternate SPOC Email",
  "Customer Alternate SPOC Phone",
  "Device Count",
  "Devices JSON",
  "Nomenclature",
  "Make",
  "Model",
  "Serial No",
  "ID No",
  "Range",
  "Accessories",
  "Specific Instructions",
  "Calibration Adjustments",
  "Calibration Due Frequency",
  "Calibration Due Frequency Custom",
  "Conformity Required",
  "Conformity Acceptance Criteria",
  "Decision Rule Manual",
  "Decision Rule Uncertainty",
  "Decision Rule Customer Requirement",
  "Decision Rule Other",
  "Decision Rule Pass Text",
  "Decision Rule Fail Text",
  "Capacity NABL Scope",
  "Capacity No Specify",
  "Reviewed Accepted By",
  "Reviewed Accepted By Role",
  "Receipt Condition",
  "Probable Completion Date",
  "Status",
  "Validate Before Remote Generation",
  "Decision Rule Mode"
];

const QUOTATION_HEADERS = [
  "Quotation No",
  "Created At",
  "Created By",
  "Quotation Type",
  "Quotation Validity",
  "Payment Terms",
  "Customer Name",
  "Customer ID",
  "Customer Phone",
  "Customer Email",
  "Customer Alt Phone",
  "Customer Alt Email",
  "Customer Address",
  "Customer Contact Person",
  "Customer GSTIN",
  "Customer Billing Address",
  "Customer Service Address",
  "Customer SPOC Name",
  "Customer SPOC Email",
  "Customer SPOC Phone",
  "Customer Alternate SPOC Name",
  "Customer Alternate SPOC Email",
  "Customer Alternate SPOC Phone",
  "Item Count",
  "Items JSON",
  "Charges JSON",
  "Sub Total",
  "Standard Charges Total",
  "Discount Percent",
  "Discount Amount",
  "GST Percent",
  "GST Amount",
  "Grand Total",
  "Notes",
  "Status",
  "SRF No",
  "SRF Created At",
  "Round Off Enabled", "Round Off"
];
const INSTRUMENT_CATALOG_HEADERS = [
  "Instrument Name",
  "Quotation Type",
  "Scope",
  "Range / Model",
  "Usage Count",
  "First Used At",
  "First Used By",
  "Last Used At",
  "Last Used By",
  "Active"
];
const CUSTOMER_HEADERS = [
  "Customer Record ID",
  "Customer Name",
  "Customer ID",
  "Customer Address",
  "GSTIN",
  "SPOC Name",
  "SPOC Email",
  "SPOC Phone",
  "Alternate SPOC Name",
  "Alternate SPOC Email",
  "Alternate SPOC Phone",
  "Created At",
  "Created By",
  "Updated At",
  "Updated By"
];
const CUSTOMER_AUDIT_HEADERS = [
  "Audit ID",
  "Customer Record ID",
  "Customer ID",
  "Customer Name",
  "Action",
  "Action At",
  "Action By",
  "Details JSON"
];
const QUOTATION_AUDIT_HEADERS = [
  "Audit ID",
  "Quotation No",
  "Action",
  "Action At",
  "Action By",
  "Details JSON"
];
const PAYSLIP_HISTORY_HEADERS = [
  "Payslip Key",
  "Payroll Month",
  "Payroll Month Label",
  "Employee ID",
  "Employee Email",
  "Salary Row Number",
  "Employee Name",
  "Designation",
  "Gender",
  "Bank Name",
  "Account No",
  "Annual CTC",
  "Monthly CTC",
  "PF Staff Contribution",
  "ESI Contribution",
  "Professional Tax",
  "Eligible Leaves",
  "Leaves Taken",
  "Extra Working Days",
  "Excess Leave Days",
  "LOP Days",
  "Total Days",
  "Total Working Days",
  "Attendance Adjustment",
  "Gross Pay",
  "Total Deductions",
  "Net Pay",
  "Gross Pay In Words",
  "Net Pay In Words",
  "Generated At",
  "Generated By",
  "Updated At",
  "Updated By"
];
const LETTERHEAD_HISTORY_HEADERS = [
  "History ID",
  "Letterhead Type",
  "Source File",
  "Generated PDF",
  "Certificate No",
  "Customer Name",
  "Instrument",
  "Serial No",
  "Calibration Date",
  "Generated At",
  "Generated By",
  "Report JSON"
];

const CUSTOMER_HEADER_ALIASES = {
  id: ["cust_id", "customer_id", "id", "customerid"],
  name: ["cust_name", "customer_name", "name", "customer"],
  phone: ["cust_ph_no", "cust_phone", "customer_ph_no", "customer_phone", "phone", "phone_no", "ph_no", "mobile", "mobile_no", "contact_no", "contact_number", "cust_mobile_no"],
  email: ["cust_email", "cust_email_id", "customer_email", "customer_email_id", "email", "email_id", "email_address", "mail", "mail_id", "customer_mail", "cust_mail"],
  altPhone: ["cust_alt_ph_no", "cust_alt_phone", "cust_alt_phone_no", "customer_alt_ph_no", "customer_alt_phone", "customer_alt_phone_no", "alt_ph_no", "alt_phone", "alt_phone_no", "alternate_ph_no", "alternate_phone", "alternate_phone_no", "alternative_ph_no", "alternative_phone", "alternative_phone_no", "cust_alternate_ph_no", "cust_alternate_phone", "cust_alternative_ph_no", "cust_alternative_phone"],
  altEmail: ["cust_alt_email", "cust_alt_email_id", "customer_alt_email", "customer_alt_email_id", "alt_email", "alt_email_id", "alternate_email", "alternate_email_id", "alternative_email", "alternative_email_id", "cust_alternate_email", "cust_alternate_email_id", "cust_alternative_email", "cust_alternative_email_id", "alt_mail", "alternate_mail"],
  address: ["cust_address", "customer_address", "address", "billing_address"],
  contactPerson: ["contact_person", "customer_contact_person", "cust_contact_person", "contact_name", "contactperson"],
  gstin: ["gstin", "gst_no", "gst_number", "customer_gstin", "cust_gstin"],
  billingAddress: ["billing_address", "customer_billing_address", "cust_billing_address"],
  serviceAddress: ["service_address", "site_address", "shipping_address", "delivery_address", "customer_service_address"],
  city: ["city", "customer_city", "cust_city"],
  state: ["state", "customer_state", "cust_state"],
  pincode: ["pincode", "pin_code", "postal_code", "zip", "customer_pincode"],
  spocName: ["spoc_name", "spoc", "customer_spoc_name"],
  spocEmail: ["spoc_email", "spoc_email_id", "customer_spoc_email"],
  spocPhone: ["spoc_ph_no", "spoc_phone", "spoc_phone_no", "customer_spoc_phone"],
  alternateSpocName: ["spoc_alternate_name", "alternate_spoc_name", "alt_spoc_name"],
  alternateSpocEmail: ["spoc_alternate_email", "alternate_spoc_email", "alt_spoc_email"],
  alternateSpocPhone: ["spoc_alternate_ph_no", "spoc_alternate_phone", "alternate_spoc_ph_no", "alternate_spoc_phone", "alt_spoc_phone"]
};

const QUOTATION_TYPES = ["Calibration", "Mapping", "Sales", "Service", "Service & Calibration", "Sales & Calibration"];
const QUOTATION_VALIDITIES = ["7 Days", "15 Days", "30 Days"];
const QUOTATION_PAYMENT_TERMS = ["15 days from invoice date", "30 days from invoice date", "100% advance payment", "Payment against performa invoice"];
const QUOTATION_UNIT_TYPES = ["Nos", "Pcs", "Set"];
const QUOTATION_CHARGE_TYPES = ["Onsite Transportation Charges/Visit", "Courier Charges", "Pickup & Delivery Charges"];



function applyAppConfig_(template) {
  template.appName = APP_NAME;
  template.appVersion = APP_VERSION;
  template.appCopyright = APP_COPYRIGHT;
  template.companyName = COMPANY_NAME;
  template.companyInfo = {
    name: COMPANY_NAME,
    address: COMPANY_ADDRESS,
    contact: COMPANY_CONTACT,
    quotationContact: QUOTATION_COMPANY_CONTACT,
    quotationCertificateNumber: QUOTATION_CERTIFICATE_NUMBER
  };
  template.logoUrl = getCompanyLogoUrl_();
}

function getCompanyLogoUrl_() {
  return COMPANY_LOGO_DATA_URL;
}

function normalizeEmail_(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function getSheet_(name) {
  return book("main")
    .getSheetByName(name);
}

function getOrCreateSheet_(name, headers) {
  const spreadsheet = book("main");
  let sheet = spreadsheet.getSheetByName(name);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
  }

  if (headers && sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers]);
  }

  return sheet;
}

function syncHeaderColumns_(sheet, headers) {
  if (!headers || !headers.length) {
    return;
  }

  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, headers.length)
      .setValues([headers]);
    return;
  }

  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const existingHeaders = sheet
    .getRange(1, 1, 1, lastColumn)
    .getValues()[0];
  const normalizedExisting = existingHeaders.map(normalizeHeader_);
  const missingHeaders = headers.filter(function(header) {
    return normalizedExisting.indexOf(normalizeHeader_(header)) === -1;
  });

  if (!missingHeaders.length) {
    return;
  }

  sheet
    .getRange(1, lastColumn + 1, 1, missingHeaders.length)
    .setValues([missingHeaders]);
}

function getHeaderInfo_(sheet) {
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const displayHeaders = sheet
    .getRange(1, 1, 1, lastColumn)
    .getValues()[0];

  return {
    displayHeaders: displayHeaders,
    normalizedHeaders: displayHeaders.map(normalizeHeader_)
  };
}

function normalizeHeader_(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function findHeaderIndex_(headers, aliases) {
  for (let i = 0; i < aliases.length; i++) {
    const alias = normalizeHeader_(aliases[i]);
    const index = headers.indexOf(alias);

    if (index !== -1) {
      return index;
    }
  }

  return -1;
}

function isAlternateHeader_(header) {
  return /(^|_)(alt|alternate|alternative)(_|$)/.test(header) ||
    header.indexOf("alternate") !== -1 ||
    header.indexOf("alternative") !== -1 ||
    header.indexOf("alt") === 0 ||
    header.indexOf("_alt") !== -1;
}

function includesAny_(value, parts) {
  for (let i = 0; i < parts.length; i++) {
    if (value.indexOf(parts[i]) !== -1) {
      return true;
    }
  }

  return false;
}

function findLooseCustomerHeader_(headers, parts, isAlternate) {
  for (let i = 0; i < headers.length; i++) {
    const header = headers[i];

    if (includesAny_(header, parts) && isAlternateHeader_(header) === isAlternate) {
      return i;
    }
  }

  return -1;
}

function findAnyHeader_(headers, aliases) {
  return findHeaderIndex_(headers, aliases);
}

function ensureUserSheet_() {
  const userSheet = getOrCreateSheet_(USERS_SHEET_NAME, USER_HEADERS);

  syncHeaderColumns_(userSheet, USER_HEADERS);
  migrateDepartmentToDesignation_(userSheet);
  backfillUserStatus_(userSheet);
  migrateLegacyEmployeesToUsers_(userSheet);

  return userSheet;
}

function migrateDepartmentToDesignation_(userSheet) {
  if (userSheet.getLastRow() <= 1) {
    return;
  }

  const headerInfo = getHeaderInfo_(userSheet);
  const headers = headerInfo.normalizedHeaders;
  const designationIndex = findAnyHeader_(headers, ["designation"]);
  const departmentIndex = findAnyHeader_(headers, ["department", "dept"]);

  if (designationIndex === -1 || departmentIndex === -1) {
    return;
  }

  const rowCount = userSheet.getLastRow() - 1;
  const designationValues = userSheet
    .getRange(2, designationIndex + 1, rowCount, 1)
    .getValues();
  const departmentValues = userSheet
    .getRange(2, departmentIndex + 1, rowCount, 1)
    .getValues();
  let changed = false;

  for (let i = 0; i < designationValues.length; i++) {
    if (!String(designationValues[i][0] || "").trim() && String(departmentValues[i][0] || "").trim()) {
      designationValues[i][0] = departmentValues[i][0];
      changed = true;
    }
  }

  if (changed) {
    userSheet
      .getRange(2, designationIndex + 1, rowCount, 1)
      .setValues(designationValues);
  }
}

function backfillUserStatus_(userSheet) {
  if (userSheet.getLastRow() <= 1) {
    return;
  }

  const headerInfo = getHeaderInfo_(userSheet);
  const headers = headerInfo.normalizedHeaders;
  const statusIndex = findAnyHeader_(headers, ["status", "active_status", "user_status"]);
  const emailIndex = findAnyHeader_(headers, ["email", "user_email", "email_id"]);

  if (statusIndex === -1 || emailIndex === -1) {
    return;
  }

  const rowCount = userSheet.getLastRow() - 1;
  const statusValues = userSheet
    .getRange(2, statusIndex + 1, rowCount, 1)
    .getValues();
  const emailValues = userSheet
    .getRange(2, emailIndex + 1, rowCount, 1)
    .getValues();
  let changed = false;

  for (let i = 0; i < statusValues.length; i++) {
    if (String(emailValues[i][0] || "").trim() && !String(statusValues[i][0] || "").trim()) {
      statusValues[i][0] = "Active";
      changed = true;
    }
  }

  if (changed) {
    userSheet
      .getRange(2, statusIndex + 1, rowCount, 1)
      .setValues(statusValues);
  }
}

function migrateLegacyEmployeesToUsers_(userSheet) {
  const employeeSheet = getSheet_(LEGACY_EMPLOYEES_SHEET_NAME);

  if (!employeeSheet || employeeSheet.getLastRow() <= 1) {
    return;
  }

  const userHeaderInfo = getHeaderInfo_(userSheet);
  const userHeaders = userHeaderInfo.normalizedHeaders;
  const userEmailIndex = findAnyHeader_(userHeaders, ["email", "user_email", "email_id"]);

  if (userEmailIndex === -1) {
    return;
  }

  const existingEmails = {};
  const userRows = userSheet
    .getDataRange()
    .getValues();

  for (let i = 1; i < userRows.length; i++) {
    const email = normalizeEmail_(userRows[i][userEmailIndex]);

    if (email) {
      existingEmails[email] = true;
    }
  }

  const employeeRows = employeeSheet
    .getDataRange()
    .getValues();
  const employeeHeaders = employeeRows[0].map(normalizeHeader_);
  const indexes = {
    name: findAnyHeader_(employeeHeaders, ["name", "user_name", "employee_name"]),
    email: findAnyHeader_(employeeHeaders, ["email", "user_email", "email_id"]),
    designation: findAnyHeader_(employeeHeaders, ["designation", "department", "dept"]),
    phone: findAnyHeader_(employeeHeaders, ["employee_phone", "phone", "phone_no", "mobile", "mobile_no"]),
    aadhaar: findAnyHeader_(employeeHeaders, ["aadhaar_number", "aadhar_number", "aadhaar", "aadhar"]),
    dateOfJoin: findAnyHeader_(employeeHeaders, ["date_of_join", "date_join", "doj", "joining_date"]),
    dateOfBirth: findAnyHeader_(employeeHeaders, ["date_of_birth", "dob", "birth_date"]),
    role: findAnyHeader_(employeeHeaders, ["role", "user_role"]),
    status: findAnyHeader_(employeeHeaders, ["status", "active_status", "user_status"])
  };
  const rowsToAppend = [];

  for (let i = 1; i < employeeRows.length; i++) {
    const row = employeeRows[i];
    const email = indexes.email === -1 ? "" : normalizeEmail_(row[indexes.email]);

    if (!email || existingEmails[email]) {
      continue;
    }

    existingEmails[email] = true;
    rowsToAppend.push(buildSrfRow_(userHeaderInfo.displayHeaders, {
      name: indexes.name === -1 ? "" : String(row[indexes.name] || "").trim(),
      email: email,
      designation: indexes.designation === -1 ? "" : String(row[indexes.designation] || "").trim(),
      employee_phone: indexes.phone === -1 ? "" : String(row[indexes.phone] || "").trim(),
      aadhaar_number: indexes.aadhaar === -1 ? "" : String(row[indexes.aadhaar] || "").trim(),
      date_of_join: indexes.dateOfJoin === -1 ? "" : row[indexes.dateOfJoin],
      date_of_birth: indexes.dateOfBirth === -1 ? "" : row[indexes.dateOfBirth],
      role: indexes.role === -1 ? "User" : String(row[indexes.role] || "User").trim(),
      status: indexes.status === -1 ? "Active" : String(row[indexes.status] || "Active").trim() || "Active",
      inactive_at: "",
      inactive_by: "",
      pass_hash: "",
      pass_set: ""
    }));
  }

  if (rowsToAppend.length) {
    userSheet
      .getRange(userSheet.getLastRow() + 1, 1, rowsToAppend.length, userHeaderInfo.displayHeaders.length)
      .setValues(rowsToAppend);
  }
}

function valueAt_(row, index) {
  if (index === -1) {
    return "";
  }

  return String(row[index] || "").trim();
}

function requireSession_(sessionToken) {
  const stored = getSession_(sessionToken);
  const user = stored && getUserByEmail_(stored.email, false);
  const session = user?.found && !isInactiveUserStatus_(user.status)
    ? {...stored, role:user.role, designation:user.designation} : null;

  if (!session) {
    return {
      ok: false,
      message: "Session expired. Please login again."
    };
  }

  return {
    ok: true,
    session: session
  };
}

function toIsoString_(value) {
  if (value instanceof Date) {
    return value.toISOString();
  }

  return String(value || "");
}

function toClientCellValue_(value) {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (value === null || value === undefined) {
    return "";
  }

  return String(value);
}

function formatDisplayDate_(value) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return String(value || "");
  return formatDate(date, "dd-MM-yyyy");
}

function getUsersSheetInfo_(shouldEnsurePasswordColumns) {
  const userSheet = getSheet_(USERS_SHEET_NAME);

  if (!userSheet) {
    return {
      ok: false,
      message: "Users sheet missing"
    };
  }

  if (shouldEnsurePasswordColumns) {
    syncHeaderColumns_(userSheet, USER_HEADERS);
    backfillUserStatus_(userSheet);
  }

  const headerInfo = getHeaderInfo_(userSheet);
  const headers = headerInfo.normalizedHeaders;

  return {
    ok: true,
    sheet: userSheet,
    headers: headers,
    indexes: {
      email: findHeaderIndex_(headers, ["email", "user_email", "email_id"]),
      name: findHeaderIndex_(headers, ["name", "user_name", "employee_name"]),
      designation: findHeaderIndex_(headers, ["designation", "department", "dept"]),
      role: findHeaderIndex_(headers, ["role", "user_role"]),
      status: findHeaderIndex_(headers, ["status", "active_status", "user_status"]),
      inactiveAt: findHeaderIndex_(headers, ["inactive_at", "inactive_date", "deactivated_at"]),
      inactiveBy: findHeaderIndex_(headers, ["inactive_by", "deactivated_by"]),
      passHash: findHeaderIndex_(headers, ["pass_hash"]),
      passSet: findHeaderIndex_(headers, ["pass_set"])
    }
  };
}

function isInactiveUserStatus_(status) {
  const value = normalizeHeader_(status);

  return ["inactive", "disabled", "deactivated", "no", "false", "0"].indexOf(value) !== -1;
}

function isTechnicalManagerDesignation_(designation) {
  return normalizeHeader_(designation) === "technical_manager";
}

function isAdminRole_(session) {
  return Boolean(session) && String(session.role || "").trim().toLowerCase() === "admin";
}

function hasFullModuleAccess_(session) {
  return isAdminRole_(session) || (Boolean(session) && isTechnicalManagerDesignation_(session.designation));
}
function hasSalaryAccess_(session) {
  const allowed = process.env.SALARY_ACCESS_EMAILS ?? 'chitra.pswamy@gmail.com,anilsm1311@gmail.com';
  return Boolean(session) && allowed.split(',').map(normalizeEmail_).includes(normalizeEmail_(session.email));
}

function getUserByEmail_(email, shouldEnsurePasswordColumns) {
  const userInfo = getUsersSheetInfo_(shouldEnsurePasswordColumns);

  if (!userInfo.ok) {
    return {
      found: false,
      message: userInfo.message
    };
  }

  const indexes = userInfo.indexes;
  const emailIndex = indexes.email === -1 ? 0 : indexes.email;
  const nameIndex = indexes.name === -1 ? 1 : indexes.name;
  const roleIndex = indexes.role === -1 ? 2 : indexes.role;
  const users = userInfo.sheet
    .getDataRange()
    .getValues();

  for (let i = 1; i < users.length; i++) {
    const rowEmail = normalizeEmail_(users[i][emailIndex]);

    if (rowEmail === email) {
      return {
        found: true,
        email: rowEmail,
        name: String(users[i][nameIndex] || "").trim(),
        designation: indexes.designation === -1 ? "" : String(users[i][indexes.designation] || "").trim(),
        role: String(users[i][roleIndex] || "User").trim() || "User",
        status: indexes.status === -1 ? "Active" : String(users[i][indexes.status] || "Active").trim() || "Active",
        inactiveAt: indexes.inactiveAt === -1 ? "" : users[i][indexes.inactiveAt],
        inactiveBy: indexes.inactiveBy === -1 ? "" : String(users[i][indexes.inactiveBy] || "").trim(),
        passHash: indexes.passHash === -1 ? "" : String(users[i][indexes.passHash] || "").trim(),
        passSet: indexes.passSet === -1 ? "" : users[i][indexes.passSet],
        rowNumber: i + 1,
        indexes: indexes,
        sheet: userInfo.sheet
      };
    }
  }

  return {
    found: false,
    message: "User doesn't exist"
  };
}



function getPasswordResetSheet_() {
  return getOrCreateSheet_("UserPasswordReset", [
    "Email",
    "Token Hash",
    "Created At",
    "Used At",
    "Status"
  ]);
}

function makeResetLink_(token) {
  const serviceUrl = (process.env.APP_URL || "http://127.0.0.1:5176/");

  if (serviceUrl) {
    return serviceUrl + "?resetToken=" + encodeURIComponent(token);
  }

  return "?resetToken=" + encodeURIComponent(token);
}

async function requestPasswordReset(email) {
  try {
    email = normalizeEmail_(email);

    if (!email) {
      return {
        success: false,
        message: "Enter email"
      };
    }

    const user = getUserByEmail_(email, true);

    if (!user.found) {
      return {
        success: false,
        message: "No active user found for this email."
      };
    }

    if (isInactiveUserStatus_(user.status)) {
      return {
        success: false,
        message: "No active user found for this email."
      };
    }

    const token = randomUUID() + randomUUID();
    const resetSheet = getPasswordResetSheet_();

    resetSheet.appendRow([
      email,
      digestHex_(token),
      new Date(),
      "",
      "Pending"
    ]);

    await sendResetEmail({
      to: email,
      subject: APP_NAME + " password reset",
      body:
        "Use the link below to set or reset your " +
        APP_NAME +
        " password. This link expires in " +
        PASSWORD_RESET_EXPIRY_MINUTES +
        " minutes.\n\n" +
        makeResetLink_(token)
    });

    return {
      success: true,
      message: process.env.SMTP_URL ? "Password reset link sent to your registered email." : "Password reset message saved in the local mail folder."
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to send password reset email."
    };
  }
}

function setPasswordFromReset(resetToken, password, confirmPassword) {
  try {
    resetToken = String(resetToken || "").trim();
    password = String(password || "");
    confirmPassword = String(confirmPassword || "");

    if (!resetToken) {
      return {
        success: false,
        message: "Password reset link is invalid."
      };
    }

    if (password.length < 8) {
      return {
        success: false,
        message: "Password must be at least 8 characters."
      };
    }

    if (password !== confirmPassword) {
      return {
        success: false,
        message: "Passwords do not match."
      };
    }

    const resetSheet = getPasswordResetSheet_();
    const rows = resetSheet
      .getDataRange()
      .getValues();
    const tokenHash = digestHex_(resetToken);
    const now = new Date();

    for (let i = rows.length - 1; i >= 1; i--) {
      const rowTokenHash = String(rows[i][1] || "").trim();
      const createdAt = new Date(rows[i][2]);
      const usedAt = rows[i][3];
      const status = String(rows[i][4] || "").trim();

      if (rowTokenHash !== tokenHash || usedAt || status === "Used") {
        continue;
      }

      if (!Number.isFinite(createdAt.getTime())) {
        return {
          success: false,
          message: "Password reset link is invalid."
        };
      }

      const ageMinutes = (now.getTime() - createdAt.getTime()) / 60000;

      if (ageMinutes > PASSWORD_RESET_EXPIRY_MINUTES) {
        resetSheet
          .getRange(i + 1, 5)
          .setValue("Expired");

        return {
          success: false,
          message: "Password reset link expired."
        };
      }

      const email = normalizeEmail_(rows[i][0]);
      const user = getUserByEmail_(email, true);

      if (!user.found) {
        return {
          success: false,
          message: "User no longer exists."
        };
      }

      if (isInactiveUserStatus_(user.status)) {
        return {
          success: false,
          message: "User is inactive."
        };
      }

      user.sheet
        .getRange(user.rowNumber, user.indexes.passHash + 1)
        .setValue(makePasswordHash_(password));
      user.sheet
        .getRange(user.rowNumber, user.indexes.passSet + 1)
        .setValue(new Date());

      sessionStore().revokeEmail = email;
      resetSheet
        .getRange(i + 1, 4, 1, 2)
        .setValues([[new Date(), "Used"]]);

      return {
        success: true,
        message: "Password updated. Sign in with your new password."
      };
    }

    return {
      success: false,
      message: "Password reset link is invalid or already used."
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to update password."
    };
  }
}



function touchSession(sessionToken) {
  const session = requireSession_(sessionToken).session;
  return session ? { success: true, expiresInSeconds: SESSION_EXPIRY_SECONDS } : { success: false, message: "Session expired. Please login again." };
}

function logout(token) {
  sessionStore().remove(token);
  return { success: true };
}

function login(email, password) {
  try {
    email = normalizeEmail_(email);
    password = String(password || "");

    if (!email || !password) {
      return {
        success: false,
        message: "Enter email and password"
      };
    }

    const user = getUserByEmail_(email, true);

    if (!user.found) {
      return {
        success: false,
        message: "Invalid email or password"
      };
    }

    if (isInactiveUserStatus_(user.status)) {
      return {
        success: false,
        message: "Your account is inactive. Contact an admin."
      };
    }

    if (!user.passHash) {
      return {
        success: false,
        message: "Password is not set. Use Reset password to create one."
      };
    }

    if (!verifyPassword_(password, user.passHash)) {
      return {
        success: false,
        message: "Invalid email or password"
      };
    }

    if (user.passHash.startsWith("sha256$")) {
      user.sheet.getRange(user.rowNumber, user.indexes.passHash + 1).setValue(makePasswordHash_(password));
    }
    const sessionToken = createSession_(email, user.role, user.designation);
    return {
      success: true,
      role: user.role,
      designation: user.designation,
      sessionToken: sessionToken
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Login failed"
    };
  }
}

// Original supplied JPEGs. Ink bounds control PDF placement without modifying the signatures.
function invoiceSignatureForUser_(email) {
  const normalizedEmail = normalizeEmail_(email);
  const account = ['technicalblrts@gmail.com', 'techincalblrts@gmail.com'].includes(normalizedEmail) ? 'chitra.pswamy' : normalizedEmail.split('@')[0];
  const signatures = {"blrtsreports":{"dataUrl":"data:image/jpeg;base64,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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwDIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/9k=","width":1076,"height":976,"inkBounds":[30,70,970,620]},"chitra.pswamy":{"dataUrl":"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAgGBgcGDQgHBwcJCQgNDw0IDw0ODQ8NDg0NEQ4TEhEOEBAVGCIbFRYgFxAQHCsdICQlKCgoExstMSwmMCInKCYBCQkJDQwNFw4OGCYdHR0mJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJicmJiYmJiYmJiYmJiYmJiYmJiYmJv/AABEIBK8DgAMBEQACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAAAQcFBggDBAL/xABJEAEAAQMCAgcGAgYGCAUFAAAAAQIDBAURBqEHEhMUITFSQVFhcYGRIrEjMkJyksEVYnOCorIWJFNjg5OjwjRDVNLhFyazw9H/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAgMEBQEG/8QAJxEBAAICAgICAgIDAQEAAAAAAAECAxEEMRIhMkETIjNRFCNCYQX/2gAMAwEAAhEDEQA/AL/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+O1o9/KQR21v1cpA7e36uUgdvb9XKQO3t+rlIHb2/VykDt7Xq5SB29v1cpA7e36uUgdvb9XKQO3t+rlIHb2/VykDt7fq5SB29r1cpA7e36uUgdva9XKQR3i16uUgd4terlIHeLXq5SCe8WvVykDvFr1cpA7e36uUgd4terlIHb2/VykDt7fq5SB29r1cpA7xa9XKQO3terlIHb2/VykDt7fq5SB29r1cpA7e36uUgdvb9XKQO3t+rlIHb2/VykDt7Xq5SB3i16uUgd4terlIHeLXq5SB29v1cpA7e36uUgdvb9XKQO8WvVykDvFr1cpA7xa9XKQO3terlIHb2vVykDt7Xq5SB3i16uUgd4terlII7xa9XKQT3i16uUgjvFr1cpA7xa9XKQO8WvVykDvFr1cpBPb2vVykDt7Xq5SCO8WvVykDvFr1cpBPeLXq5SB29v1cpA7xa9XKQO8WvVykDvFr1cpA7e16uUgd4terlIHb2vVykEd4terlIJ7xa9XKQO8WvVykDvFr1cpA7xa9XKQO8WvVykEd4terlIHeLXq5SB3i16uUgnvFr1cpA7e16uUgdva9XKQO8WvVykDvFr1cpA7xa9XKQO3terlIHb2vVykDt7Xq5SB3i16uUgd4terlIHeLXq5SB3i16uUgjvFr1cpA7xa9XKQO8WvVykE94terlIHeLXq5SB29v1cpA7e16uUgdvb9XKQO8WvVykDt7Xq5SB3i16uUgdvb9XKQO3terlIHb2/VykDt7fq5SB29v1cpA7e36uUgdvb9XKQO3t+rlIHb2/VykDt7fq5SB21Hq5SD//2Q==","width":896,"height":1199,"inkBounds":[290,478,295,180]}};
  return Object.prototype.hasOwnProperty.call(signatures, account) ? Object.assign({name: account === 'chitra.pswamy' ? 'Chitra' : 'Joy'}, signatures[account]) : null;
}

export function pageContext(token, resetToken) {
  const config = {};
  applyAppConfig_(config);
  const session = resetToken ? null : requireSession_(token).session;
  return { ...config, resetToken, signedIn: Boolean(session), user: session?.email || "",
    role: session?.role || "", designation: session?.designation || "",
    isAdmin: isAdminRole_(session), hasFullAccess: hasFullModuleAccess_(session),
    hasSalaryAccess: hasSalaryAccess_(session), invoiceSignature: session ? invoiceSignatureForUser_(session.email) : null };
}

function resumeSession(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    return {
      success: true,
      role: auth.session.role,
      designation: auth.session.designation || "",
      user: auth.session.email,
      sessionToken: String(sessionToken || "").trim()
    };
  }
  catch (e) {
    console.error(e);
    return {
      success: false,
      message: "Unable to restore the session."
    };
  }
}

function getEmployees(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok || !hasFullModuleAccess_(auth.session)) {
      return [];
    }

    const sheet = ensureUserSheet_();

    const values = sheet
      .getDataRange()
      .getValues();

    if (!values.length) {
      return [];
    }

    const headers = values[0].map(function(header, index) {
      return String(header || "Column " + (index + 1));
    });
    const normalizedHeaders = headers.map(normalizeHeader_);
    const hasDesignation = normalizedHeaders.indexOf("designation") !== -1;
    const visibleIndexes = headers
      .map(function(header, index) {
        return {
          header: normalizeHeader_(header),
          index: index
        };
      })
      .filter(function(item) {
        return ["pass_hash", "password_hash", "password"].indexOf(item.header) === -1 &&
          !(hasDesignation && ["department", "dept"].indexOf(item.header) !== -1);
      })
      .map(function(item) {
        return item.index;
      });

    return values.map(function(row) {
      return visibleIndexes.map(function(index) {
        return toClientCellValue_(row[index]);
      });
    });
  }
  catch (e) {
    console.error(e);

    return [];
  }
}

function addEmployee(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasFullModuleAccess_(auth.session)) {
      return {
        success: false,
        message: "Full module access required."
      };
    }

    const email = normalizeEmail_(obj.email);

    if (
      !obj.name ||
      !email ||
      !obj.designation ||
      !obj.employeePhone ||
      !obj.aadhaarNumber ||
      !obj.dateOfJoin ||
      !obj.dateOfBirth ||
      !obj.role
    ) {
      throw "Mandatory fields missing";
    }

    const userSheet = ensureUserSheet_();
    const existingUser = getUserByEmail_(email, true);

    if (existingUser.found) {
      return {
        success: false,
        message: "A user already exists with this email."
      };
    }

    const headerInfo = getHeaderInfo_(userSheet);

    userSheet.appendRow(buildSrfRow_(headerInfo.displayHeaders, {
      name: String(obj.name || "").trim(),
      email: email,
      designation: String(obj.designation || "").trim(),
      employee_phone: String(obj.employeePhone || "").trim(),
      aadhaar_number: String(obj.aadhaarNumber || "").trim(),
      date_of_join: String(obj.dateOfJoin || "").trim(),
      date_of_birth: String(obj.dateOfBirth || "").trim(),
      role: String(obj.role || "").trim(),
      status: "Active",
      inactive_at: "",
      inactive_by: "",
      pass_hash: "",
      pass_set: ""
    }));

    return {
      success: true
    };
  }
  catch (e) {
    return {
      success: false,
      message: String(e)
    };
  }
}

function updateEmployee(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasFullModuleAccess_(auth.session)) {
      return {
        success: false,
        message: "Full module access required."
      };
    }

    const originalEmail = normalizeEmail_(obj.originalEmail || obj.email);
    const email = normalizeEmail_(obj.email);

    if (
      !obj.name ||
      !originalEmail ||
      !email ||
      !obj.designation ||
      !obj.employeePhone ||
      !obj.aadhaarNumber ||
      !obj.dateOfJoin ||
      !obj.dateOfBirth ||
      !obj.role
    ) {
      throw "Mandatory fields missing";
    }

    if (originalEmail === normalizeEmail_(auth.session.email) && String(obj.role || "").trim() !== "Admin") {
      return {
        success: false,
        message: "You cannot remove Admin access from your current account."
      };
    }

    const userSheet = ensureUserSheet_();
    const headerInfo = getHeaderInfo_(userSheet);
    const headers = headerInfo.normalizedHeaders;
    const emailIndex = findAnyHeader_(headers, ["email", "user_email", "email_id"]);

    if (emailIndex === -1) {
      return {
        success: false,
        message: "Users sheet must include an email column."
      };
    }

    const values = userSheet
      .getDataRange()
      .getValues();
    let targetRowNumber = -1;

    for (let i = 1; i < values.length; i++) {
      const rowEmail = normalizeEmail_(values[i][emailIndex]);

      if (rowEmail === originalEmail) {
        targetRowNumber = i + 1;
      }
      else if (rowEmail === email) {
        return {
          success: false,
          message: "Another user already exists with this email."
        };
      }
    }

    if (targetRowNumber === -1) {
      return {
        success: false,
        message: "Employee not found."
      };
    }

    const updates = {
      name: String(obj.name || "").trim(),
      email: email,
      designation: String(obj.designation || "").trim(),
      employee_phone: String(obj.employeePhone || "").trim(),
      aadhaar_number: String(obj.aadhaarNumber || "").trim(),
      date_of_join: String(obj.dateOfJoin || "").trim(),
      date_of_birth: String(obj.dateOfBirth || "").trim(),
      role: String(obj.role || "").trim()
    };

    Object.keys(updates).forEach(function(key) {
      const index = headers.indexOf(normalizeHeader_(key));

      if (index !== -1) {
        userSheet
          .getRange(targetRowNumber, index + 1)
          .setValue(updates[key]);
      }
    });

    return {
      success: true
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: String(e)
    };
  }
}

function setEmployeeActiveStatus(email, isActive, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasFullModuleAccess_(auth.session)) {
      return {
        success: false,
        message: "Full module access required."
      };
    }

    email = normalizeEmail_(email);

    if (!email) {
      return {
        success: false,
        message: "Employee email missing."
      };
    }

    if (!isActive && email === normalizeEmail_(auth.session.email)) {
      return {
        success: false,
        message: "You cannot deactivate your own current account."
      };
    }

    const userSheet = ensureUserSheet_();
    const headerInfo = getHeaderInfo_(userSheet);
    const headers = headerInfo.normalizedHeaders;
    const emailIndex = findAnyHeader_(headers, ["email", "user_email", "email_id"]);
    const statusIndex = findAnyHeader_(headers, ["status", "active_status", "user_status"]);
    const inactiveAtIndex = findAnyHeader_(headers, ["inactive_at", "inactive_date", "deactivated_at"]);
    const inactiveByIndex = findAnyHeader_(headers, ["inactive_by", "deactivated_by"]);

    if (emailIndex === -1 || statusIndex === -1) {
      return {
        success: false,
        message: "Users sheet must include email and status columns."
      };
    }

    const values = userSheet
      .getDataRange()
      .getValues();

    for (let i = 1; i < values.length; i++) {
      if (normalizeEmail_(values[i][emailIndex]) !== email) {
        continue;
      }

      userSheet
        .getRange(i + 1, statusIndex + 1)
        .setValue(isActive ? "Active" : "Inactive");

      if (inactiveAtIndex !== -1) {
        userSheet
          .getRange(i + 1, inactiveAtIndex + 1)
          .setValue(isActive ? "" : new Date());
      }

      if (inactiveByIndex !== -1) {
        userSheet
          .getRange(i + 1, inactiveByIndex + 1)
          .setValue(isActive ? "" : auth.session.email);
      }

      return {
        success: true,
        status: isActive ? "Active" : "Inactive"
      };
    }

    return {
      success: false,
      message: "Employee not found."
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to update employee status."
    };
  }
}

function getSalarySpreadsheet_() {
  return book("salary");
}

function getSalarySheet_() {
  const spreadsheet = getSalarySpreadsheet_();
  const sheets = spreadsheet.getSheets();
  const salarySheets = sheets.filter(function(sheet) {
    return sheet.getName() !== PAYSLIP_HISTORY_SHEET_NAME;
  });

  return salarySheets[0] || spreadsheet.insertSheet("Salary");
}

function getPayslipHistorySheet_() {
  const spreadsheet = getSalarySpreadsheet_();
  let sheet = spreadsheet.getSheetByName(PAYSLIP_HISTORY_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(PAYSLIP_HISTORY_SHEET_NAME);
  }

  syncHeaderColumns_(sheet, PAYSLIP_HISTORY_HEADERS);

  return sheet;
}

function salaryFieldValue_(row, headers, aliases) {
  const index = findSalaryHeaderIndex_(headers, aliases);

  if (index === -1) {
    return "";
  }

  return toClientCellValue_(row[index]);
}

function rawSalaryFieldValue_(row, headers, aliases) {
  const index = findSalaryHeaderIndex_(headers, aliases);

  if (index === -1) {
    return "";
  }

  return row[index];
}

function findSalaryHeaderIndex_(headers, aliases) {
  const normalizedAliases = aliases.map(normalizeHeader_);
  const exactIndex = findAnyHeader_(headers, normalizedAliases);

  if (exactIndex !== -1) {
    return exactIndex;
  }

  for (let h = 0; h < headers.length; h++) {
    const header = headers[h];

    for (let a = 0; a < normalizedAliases.length; a++) {
      const alias = normalizedAliases[a];

      if (header && alias && header.indexOf(alias) !== -1) {
        return h;
      }
    }
  }

  for (let h = 0; h < headers.length; h++) {
    const headerParts = headers[h].split("_").filter(Boolean);

    for (let a = 0; a < normalizedAliases.length; a++) {
      const aliasParts = normalizedAliases[a].split("_").filter(Boolean);

      if (
        aliasParts.length > 1 &&
        aliasParts.every(function(part) {
          return headerParts.indexOf(part) !== -1;
        })
      ) {
        return h;
      }
    }
  }

  return -1;
}

function mapSalaryEmployee_(headers, row, rowNumber) {
  return {
    rowNumber: rowNumber,
    employeeId: salaryFieldValue_(row, headers, ["employee_id", "emp_id", "employee_code", "emp_code", "id"]),
    name: salaryFieldValue_(row, headers, ["name", "employee_name", "emp_name", "staff_name"]),
    email: salaryFieldValue_(row, headers, ["email", "employee_email", "email_id", "mail"]),
    designation: salaryFieldValue_(row, headers, ["designation", "role", "position"]),
    gender: salaryFieldValue_(row, headers, ["gender", "sex"]),
    ctc: salaryFieldValue_(row, headers, ["ctc", "salary_ctc", "annual_ctc", "annual_salary"]),
    monthlyCtc: salaryFieldValue_(row, headers, ["monthly_ctc", "monthly_salary", "monthly_gross", "gross_salary", "gross"]),
    pf: salaryFieldValue_(row, headers, ["pf_staff_contribution_12", "pf_staff_contribution", "pf_staff_cont_12", "pf_staff_cont", "staff_pf_contribution", "staff_pf_cont", "staff_contribution_pf", "staff_cont_pf"]),
    esi: salaryFieldValue_(row, headers, ["esi_comp_con_3_25", "esi_comp_con", "esi_company_con_3_25", "esi_company_con", "esi_company_contribution", "esi_comp_contribution", "company_esi_contribution", "company_esi_cont"]),
    professionalTax: salaryFieldValue_(row, headers, ["professional_tax_25", "professional_tax", "profession_tax_25", "profession_tax", "prof_tax_25", "prof_tax", "professional_tax_amount", "profession_tax_amount", "prof_tax_amount"]),
    bankName: salaryFieldValue_(row, headers, ["bank_name", "bank"]),
    accountNo: salaryFieldValue_(row, headers, ["account_no", "account_number", "bank_account", "bank_account_number", "bank_account_no", "bank_ac_no", "bank_ac_number", "bank_a_c_no", "bank_a_c_number", "bank_acc_no", "bank_acc_number", "ac_no", "ac_number", "a_c_no", "a_c_number", "acc_no", "acc_number", "acct_no", "acct_number", "salary_account_no", "salary_account_number"])
  };
}

function payslipPayloadText_(payload, key) {
  return String(payload && payload[key] !== undefined && payload[key] !== null ? payload[key] : "")
    .trim();
}

function payslipPayloadNumber_(payload, key) {
  const rawValue = payload && payload[key] !== undefined && payload[key] !== null ? payload[key] : "";
  const number = Number(String(rawValue).replace(/[^0-9.-]+/g, ""));

  return Number.isFinite(number) ? number : 0;
}

function makePayslipKey_(monthValue, employeeId, employeeEmail, salaryRowNumber) {
  return normalizeHeader_(
    String(monthValue || "").trim() +
    "|" +
    String(employeeId || employeeEmail || salaryRowNumber || "").trim()
  );
}

function mapPayslipHistoryRow_(headers, row, rowNumber) {
  return {
    rowNumber: rowNumber,
    key: salaryFieldValue_(row, headers, ["Payslip Key"]),
    monthValue: salaryFieldValue_(row, headers, ["Payroll Month"]),
    monthLabel: salaryFieldValue_(row, headers, ["Payroll Month Label"]),
    employeeId: salaryFieldValue_(row, headers, ["Employee ID"]),
    employeeEmail: salaryFieldValue_(row, headers, ["Employee Email"]),
    salaryRowNumber: salaryFieldValue_(row, headers, ["Salary Row Number"]),
    employeeName: salaryFieldValue_(row, headers, ["Employee Name"]),
    designation: salaryFieldValue_(row, headers, ["Designation"]),
    gender: salaryFieldValue_(row, headers, ["Gender"]),
    bankName: salaryFieldValue_(row, headers, ["Bank Name"]),
    accountNo: salaryFieldValue_(row, headers, ["Account No"]),
    annualCtc: salaryFieldValue_(row, headers, ["Annual CTC"]),
    monthlyCtc: salaryFieldValue_(row, headers, ["Monthly CTC"]),
    pf: salaryFieldValue_(row, headers, ["PF Staff Contribution"]),
    esi: salaryFieldValue_(row, headers, ["ESI Contribution"]),
    professionalTax: salaryFieldValue_(row, headers, ["Professional Tax"]),
    eligibleLeaves: salaryFieldValue_(row, headers, ["Eligible Leaves"]),
    leavesTaken: salaryFieldValue_(row, headers, ["Leaves Taken"]),
    extraWorkingDays: salaryFieldValue_(row, headers, ["Extra Working Days"]),
    excessLeaveDays: salaryFieldValue_(row, headers, ["Excess Leave Days"]),
    lopDays: salaryFieldValue_(row, headers, ["LOP Days"]),
    daysInMonth: salaryFieldValue_(row, headers, ["Total Days"]),
    totalWorkingDays: salaryFieldValue_(row, headers, ["Total Working Days"]),
    attendanceAdjustment: salaryFieldValue_(row, headers, ["Attendance Adjustment"]),
    grossPayable: salaryFieldValue_(row, headers, ["Gross Pay"]),
    totalDeductions: salaryFieldValue_(row, headers, ["Total Deductions"]),
    netPay: salaryFieldValue_(row, headers, ["Net Pay"]),
    grossPayInWords: salaryFieldValue_(row, headers, ["Gross Pay In Words"]),
    netPayInWords: salaryFieldValue_(row, headers, ["Net Pay In Words"]),
    generatedAt: salaryFieldValue_(row, headers, ["Generated At"]),
    generatedBy: salaryFieldValue_(row, headers, ["Generated By"]),
    updatedAt: salaryFieldValue_(row, headers, ["Updated At"]),
    updatedBy: salaryFieldValue_(row, headers, ["Updated By"])
  };
}

function getPayslipHistoryRecords_() {
  const sheet = getPayslipHistorySheet_();
  const values = sheet
    .getDataRange()
    .getValues();

  if (values.length <= 1) {
    return [];
  }

  const headers = values[0].map(normalizeHeader_);

  return values
    .slice(1)
    .map(function(row, index) {
      return mapPayslipHistoryRow_(headers, row, index + 2);
    })
    .filter(function(record) {
      return String(record.key || record.monthValue || record.employeeId || record.employeeEmail || "").trim();
    });
}

function findPayslipHistoryRow_(sheet, key) {
  const headerInfo = getHeaderInfo_(sheet);
  const keyIndex = findAnyHeader_(headerInfo.normalizedHeaders, ["payslip_key"]);

  if (keyIndex === -1 || sheet.getLastRow() <= 1) {
    return -1;
  }

  const keys = sheet
    .getRange(2, keyIndex + 1, sheet.getLastRow() - 1, 1)
    .getDisplayValues();

  for (let i = 0; i < keys.length; i++) {
    if (normalizeHeader_(keys[i][0]) === key) {
      return i + 2;
    }
  }

  return -1;
}

function getSalaryEmployees(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasSalaryAccess_(auth.session)) {
      return {
        success: false,
        message: "Salary Slips access is restricted."
      };
    }

    const sheet = getSalarySheet_();
    const history = getPayslipHistoryRecords_();
    const values = sheet
      .getDataRange()
      .getDisplayValues();

    if (!values.length) {
      return {
        success: true,
        records: [],
        headers: [],
        history: history
      };
    }

    const displayHeaders = values[0].map(function(header, index) {
      return String(header || "Column " + (index + 1));
    });
    const headers = displayHeaders.map(normalizeHeader_);
    const records = values
      .slice(1)
      .map(function(row, index) {
        return mapSalaryEmployee_(headers, row, index + 2);
      })
      .filter(function(record) {
        return String(record.name || record.email || record.employeeId || "").trim();
      });

    return {
      success: true,
      records: records,
      headers: displayHeaders,
      history: history
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to load salary details. Check the payroll workbook import."
    };
  }
}

function savePayslipHistory(payload, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasSalaryAccess_(auth.session)) {
      return {
        success: false,
        message: "Salary Slips access is restricted."
      };
    }

    const monthValue = payslipPayloadText_(payload, "monthValue");
    const employeeId = payslipPayloadText_(payload, "employeeId");
    const employeeEmail = normalizeEmail_(payslipPayloadText_(payload, "employeeEmail"));
    const salaryRowNumber = payslipPayloadText_(payload, "salaryRowNumber");
    const employeeName = payslipPayloadText_(payload, "employeeName");

    if (!monthValue) {
      return {
        success: false,
        message: "Select payslip month before saving."
      };
    }

    if (!employeeId && !employeeEmail && !salaryRowNumber && !employeeName) {
      return {
        success: false,
        message: "Employee details are missing for this payslip."
      };
    }

    const key = makePayslipKey_(monthValue, employeeId, employeeEmail, salaryRowNumber || employeeName);
    const sheet = getPayslipHistorySheet_();
    const headerInfo = getHeaderInfo_(sheet);
    const existingRowNumber = findPayslipHistoryRow_(sheet, key);
    const now = new Date();
    let generatedAt = now;
    let generatedBy = auth.session.email;

    if (existingRowNumber !== -1) {
      const existingRow = sheet
        .getRange(existingRowNumber, 1, 1, headerInfo.displayHeaders.length)
        .getValues()[0];
      generatedAt = rawSalaryFieldValue_(existingRow, headerInfo.normalizedHeaders, ["Generated At"]) || generatedAt;
      generatedBy = rawSalaryFieldValue_(existingRow, headerInfo.normalizedHeaders, ["Generated By"]) || generatedBy;
    }

    const values = {
      payslip_key: key,
      payroll_month: monthValue,
      payroll_month_label: payslipPayloadText_(payload, "monthLabel"),
      employee_id: employeeId,
      employee_email: employeeEmail,
      salary_row_number: salaryRowNumber,
      employee_name: employeeName,
      designation: payslipPayloadText_(payload, "designation"),
      gender: payslipPayloadText_(payload, "gender"),
      bank_name: payslipPayloadText_(payload, "bankName"),
      account_no: payslipPayloadText_(payload, "accountNo"),
      annual_ctc: payslipPayloadNumber_(payload, "annualCtc"),
      monthly_ctc: payslipPayloadNumber_(payload, "monthlyCtc"),
      pf_staff_contribution: payslipPayloadNumber_(payload, "pf"),
      esi_contribution: payslipPayloadNumber_(payload, "esi"),
      professional_tax: payslipPayloadNumber_(payload, "professionalTax"),
      eligible_leaves: payslipPayloadNumber_(payload, "eligibleLeaves"),
      leaves_taken: payslipPayloadNumber_(payload, "leavesTaken"),
      extra_working_days: payslipPayloadNumber_(payload, "extraWorkingDays"),
      excess_leave_days: payslipPayloadNumber_(payload, "excessLeaveDays"),
      lop_days: payslipPayloadNumber_(payload, "lopDays"),
      total_days: payslipPayloadNumber_(payload, "daysInMonth"),
      total_working_days: payslipPayloadNumber_(payload, "totalWorkingDays"),
      attendance_adjustment: payslipPayloadNumber_(payload, "attendanceAdjustment"),
      gross_pay: payslipPayloadNumber_(payload, "grossPayable"),
      total_deductions: payslipPayloadNumber_(payload, "totalDeductions"),
      net_pay: payslipPayloadNumber_(payload, "netPay"),
      gross_pay_in_words: payslipPayloadText_(payload, "grossPayInWords"),
      net_pay_in_words: payslipPayloadText_(payload, "netPayInWords"),
      generated_at: generatedAt,
      generated_by: generatedBy,
      updated_at: now,
      updated_by: auth.session.email
    };
    const rowValues = buildSrfRow_(headerInfo.displayHeaders, values);
    const targetRow = existingRowNumber !== -1
      ? existingRowNumber
      : sheet.getLastRow() + 1;

    sheet
      .getRange(targetRow, 1, 1, rowValues.length)
      .setValues([rowValues]);

    return {
      success: true,
      message: existingRowNumber !== -1 ? "Payslip regenerated and saved." : "Payslip saved for this month.",
      record: mapPayslipHistoryRow_(headerInfo.normalizedHeaders, rowValues, targetRow)
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to save payslip history. Confirm the Apps Script owner can edit the salary spreadsheet."
    };
  }
}

function salaryAuditText_(value) {
  const text = String(value === undefined || value === null ? "" : value).trim();
  return /^[=+@]/.test(text) ? "'" + text : text;
}

function salaryAuditMonthLabel_(monthValue) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(monthValue || "").trim());
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (!match) {
    return salaryAuditText_(monthValue);
  }

  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex >= monthNames.length) {
    return salaryAuditText_(monthValue);
  }

  return monthNames[monthIndex] + " " + match[1];
}



function salaryAuditNumber_(value) {
  const number = Number(String(value === undefined || value === null ? "" : value).replace(/[^0-9.-]+/g, ""));
  return Number.isFinite(number) ? number : 0;
}

function salaryAuditSheetName_(record, index, usedNames) {
  const baseName = salaryAuditText_(record.employeeName || record.employeeId || "Employee " + (index + 1))
    .replace(/[\\/?*\[\]:]/g, " ")
    .replace(/\s+/g, " ")
    .trim() || "Employee " + (index + 1);
  let name = baseName.slice(0, 31);
  let suffix = 2;

  while (usedNames[name.toLowerCase()]) {
    const suffixText = " (" + suffix + ")";
    name = baseName.slice(0, 31 - suffixText.length) + suffixText;
    suffix++;
  }

  usedNames[name.toLowerCase()] = true;
  return name;
}

function styleSalaryAuditHeader_(range) {
  range
    .setBackground("#1e3a8a")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setWrap(true);
}

function buildSalaryAuditEmployeeSheet_(sheet, record) {
  const currencyFormat = '₹#,##0;[Red]-₹#,##0';
  const labelBackground = "#eff6ff";
  const borderColor = "#cbd5e1";
  const monthLabel = salaryAuditText_(record.monthLabel || record.monthValue);
  const adjustmentLabel = salaryAuditNumber_(record.attendanceAdjustment) > 0
    ? "Extra Working Credit"
    : salaryAuditNumber_(record.attendanceAdjustment) < 0
      ? "Attendance / LOP Adjustment"
      : "Attendance Adjustment";

  sheet.setHiddenGridlines(true);
  sheet.setFrozenRows(2);
  sheet.getRange("A1:D1").merge().setValue("EMPLOYEE SALARY PAYSLIP");
  sheet.getRange("A2:D2").merge().setValue("Pay period: " + monthLabel);
  sheet.getRange("A1:D1").setBackground("#1e3a8a").setFontColor("#ffffff").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center");
  sheet.getRange("A2:D2").setBackground("#dbeafe").setFontColor("#1e3a8a").setFontWeight("bold").setHorizontalAlignment("center");

  const employeeDetails = [
    ["Employee Name", salaryAuditText_(record.employeeName), "Employee ID", salaryAuditText_(record.employeeId)],
    ["Designation", salaryAuditText_(record.designation), "Gender", salaryAuditText_(record.gender)],
    ["Email", salaryAuditText_(record.employeeEmail), "Bank", salaryAuditText_(record.bankName)],
    ["Account No", salaryAuditText_(record.accountNo), "Generated At", salaryAuditText_(formatDisplayDate_(record.generatedAt || record.updatedAt))]
  ];
  sheet.getRange(4, 1, employeeDetails.length, 4).setValues(employeeDetails);
  sheet.getRange("B4:B7").setNumberFormat("@");
  sheet.getRange("D4:D7").setNumberFormat("@");
  sheet.getRange("A4:A7").setBackground(labelBackground).setFontWeight("bold");
  sheet.getRange("C4:C7").setBackground(labelBackground).setFontWeight("bold");
  sheet.getRange("A4:D7").setBorder(true, true, true, true, true, true, borderColor, "thin").setVerticalAlignment("middle").setWrap(true);

  sheet.getRange("A9:D9").setValues([["ATTENDANCE", "DAYS", "PAYROLL", "AMOUNT"]]);
  styleSalaryAuditHeader_(sheet.getRange("A9:D9"));
  const attendanceAndPayroll = [
    ["Total Days", salaryAuditNumber_(record.daysInMonth), "Annual CTC", salaryAuditNumber_(record.annualCtc)],
    ["Eligible Leaves", salaryAuditNumber_(record.eligibleLeaves), "Monthly CTC", salaryAuditNumber_(record.monthlyCtc)],
    ["Leaves Taken", salaryAuditNumber_(record.leavesTaken), adjustmentLabel, salaryAuditNumber_(record.attendanceAdjustment)],
    ["Extra Working Days", salaryAuditNumber_(record.extraWorkingDays), "Gross Pay", salaryAuditNumber_(record.grossPayable)],
    ["Excess Leave Days", salaryAuditNumber_(record.excessLeaveDays), "Total Deductions", salaryAuditNumber_(record.totalDeductions)],
    ["LOP Days", salaryAuditNumber_(record.lopDays), "Net Pay", salaryAuditNumber_(record.netPay)],
    ["Paid Days", salaryAuditNumber_(record.totalWorkingDays), "", ""]
  ];
  sheet.getRange(10, 1, attendanceAndPayroll.length, 4).setValues(attendanceAndPayroll);
  sheet.getRange("A10:A16").setBackground("#f8fafc").setFontWeight("bold");
  sheet.getRange("C10:C16").setBackground("#f8fafc").setFontWeight("bold");
  sheet.getRange("D10:D16").setNumberFormat(currencyFormat).setHorizontalAlignment("right");
  sheet.getRange("A9:D16").setBorder(true, true, true, true, true, true, borderColor, "thin");
  sheet.getRange("C15:D15").setBackground("#ecfdf5").setFontWeight("bold");

  sheet.getRange("A18:D18").setValues([["EARNINGS", "AMOUNT", "DEDUCTIONS", "AMOUNT"]]);
  styleSalaryAuditHeader_(sheet.getRange("A18:D18"));
  const salaryDetails = [
    ["Annual CTC", salaryAuditNumber_(record.annualCtc), "PF Staff Contribution", salaryAuditNumber_(record.pf)],
    ["Monthly CTC", salaryAuditNumber_(record.monthlyCtc), "ESI Staff Contribution", salaryAuditNumber_(record.esi)],
    [adjustmentLabel, salaryAuditNumber_(record.attendanceAdjustment), "Professional Tax", salaryAuditNumber_(record.professionalTax)],
    ["Gross Pay", salaryAuditNumber_(record.grossPayable), "Total Deductions", salaryAuditNumber_(record.totalDeductions)]
  ];
  sheet.getRange(19, 1, salaryDetails.length, 4).setValues(salaryDetails);
  sheet.getRange("B19:B22").setNumberFormat(currencyFormat).setHorizontalAlignment("right");
  sheet.getRange("D19:D22").setNumberFormat(currencyFormat).setHorizontalAlignment("right");
  sheet.getRange("A18:D22").setBorder(true, true, true, true, true, true, borderColor, "thin");
  sheet.getRange("A22:D22").setBackground("#f8fafc").setFontWeight("bold");

  sheet.getRange("A24:C24").merge().setValue("TOTAL NET PAYABLE").setBackground("#ecfdf5").setFontWeight("bold");
  sheet.getRange("D24").setValue(salaryAuditNumber_(record.netPay)).setNumberFormat(currencyFormat).setBackground("#dcfce7").setFontWeight("bold").setFontSize(14).setHorizontalAlignment("right");
  sheet.getRange("A24:D24").setBorder(true, true, true, true, true, true, "#86efac", "thin");

  sheet.getRange("A26:D26").merge().setValue("Gross Pay In Words: " + salaryAuditText_(record.grossPayInWords)).setWrap(true);
  sheet.getRange("A27:D27").merge().setValue("Net Pay In Words: " + salaryAuditText_(record.netPayInWords)).setWrap(true).setFontWeight("bold");
  sheet.getRange("A29:D29").merge().setValue("Generated by " + salaryAuditText_(record.generatedBy || record.updatedBy) + ". This is a system-generated payslip; signature is not required.").setFontColor("#64748b").setFontSize(9).setHorizontalAlignment("center").setWrap(true);

  sheet.setColumnWidth(1, 170);
  sheet.setColumnWidth(2, 150);
  sheet.setColumnWidth(3, 190);
  sheet.setColumnWidth(4, 150);
  sheet.setRowHeight(1, 34);
  sheet.setRowHeight(2, 26);
  sheet.setRowHeight(29, 34);
}

async function generateSalaryAuditWorkbook(monthValue, sessionToken) {
  let workbook;

  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return { success: false, message: auth.message };
    }

    if (!hasSalaryAccess_(auth.session)) {
      return { success: false, message: "Salary Slips access is restricted." };
    }

    const request = monthValue && typeof monthValue === "object"
      ? monthValue
      : { monthValue: monthValue };
    const selectedMonth = String(request.monthValue || "").trim();

    if (!/^\d{4}-\d{2}$/.test(selectedMonth)) {
      return { success: false, message: "Select a valid payroll month." };
    }

    const requestedPayslipKeys = {};
    const requestedKeys = Array.isArray(request.payslipKeys) ? request.payslipKeys : [];
    requestedKeys.forEach(function(key) {
      requestedPayslipKeys[normalizeHeader_(key)] = true;
    });

    const records = getPayslipHistoryRecords_()
      .filter(function(record) {
        const matchesMonth = String(record.monthValue || "").trim() === selectedMonth;
        const matchesRequestedPayslip = requestedPayslipKeys[normalizeHeader_(record.key)];
        return requestedKeys.length ? matchesRequestedPayslip : matchesMonth;
      })
      .sort(function(a, b) {
        return String(a.employeeName || a.employeeId).localeCompare(String(b.employeeName || b.employeeId));
      });

    if (!records.length) {
      return { success: false, message: "Generate and save at least one payslip for the selected month first." };
    }

    const monthLabel = salaryAuditMonthLabel_(selectedMonth);
    const fileName = "Salary_Audit_" + selectedMonth + ".xlsx";
    workbook = new AuditWorkbook();
    const summary = workbook.getSheets()[0];
    summary.setName("Payout Summary");
    summary.setHiddenGridlines(true);

    const headers = [
      "Employee ID", "Employee Name", "Designation", "Email", "Gender", "Bank Name", "Account No",
      "Annual CTC", "Monthly CTC", "Eligible Leaves", "Leaves Taken", "Extra Working Days", "Excess Leave Days",
      "LOP Days", "Total Days", "Paid Days", "Attendance Adjustment", "Gross Pay", "PF Staff Contribution",
      "ESI Staff Contribution", "Professional Tax", "Total Deductions", "Net Pay", "Generated At", "Generated By",
      "Updated At", "Updated By"
    ];
    const rows = records.map(function(record) {
      return [
        salaryAuditText_(record.employeeId), salaryAuditText_(record.employeeName), salaryAuditText_(record.designation),
        salaryAuditText_(record.employeeEmail), salaryAuditText_(record.gender), salaryAuditText_(record.bankName),
        salaryAuditText_(record.accountNo), salaryAuditNumber_(record.annualCtc), salaryAuditNumber_(record.monthlyCtc),
        salaryAuditNumber_(record.eligibleLeaves), salaryAuditNumber_(record.leavesTaken), salaryAuditNumber_(record.extraWorkingDays),
        salaryAuditNumber_(record.excessLeaveDays), salaryAuditNumber_(record.lopDays), salaryAuditNumber_(record.daysInMonth),
        salaryAuditNumber_(record.totalWorkingDays), salaryAuditNumber_(record.attendanceAdjustment), salaryAuditNumber_(record.grossPayable),
        salaryAuditNumber_(record.pf), salaryAuditNumber_(record.esi), salaryAuditNumber_(record.professionalTax),
        salaryAuditNumber_(record.totalDeductions), salaryAuditNumber_(record.netPay), salaryAuditText_(formatDisplayDate_(record.generatedAt)),
        salaryAuditText_(record.generatedBy), salaryAuditText_(formatDisplayDate_(record.updatedAt)), salaryAuditText_(record.updatedBy)
      ];
    });
    const lastDataRow = 6 + rows.length - 1;

    summary.getRange(1, 1, 1, headers.length).merge().setValue("SALARY PAYOUT & STATUTORY AUDIT REGISTER");
    summary.getRange(1, 1).setBackground("#1e3a8a").setFontColor("#ffffff").setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center");
    summary.getRange(2, 1, 1, headers.length).merge().setValue("Pay period: " + monthLabel + "  |  Generated: " + formatDisplayDate_(new Date()));
    summary.getRange(2, 1).setBackground("#dbeafe").setFontColor("#1e3a8a").setFontWeight("bold").setHorizontalAlignment("center");
    summary.getRange("A3:Q3").setValues([[
      "Employees", records.length, "", "Gross Pay", "", "", "PF", "", "", "ESI", "", "", "Professional Tax", "", "", "Net Pay", ""
    ]]);
    summary.getRange("E3").setFormula("=SUM(R6:R" + lastDataRow + ")");
    summary.getRange("H3").setFormula("=SUM(S6:S" + lastDataRow + ")");
    summary.getRange("K3").setFormula("=SUM(T6:T" + lastDataRow + ")");
    summary.getRange("N3").setFormula("=SUM(U6:U" + lastDataRow + ")");
    summary.getRange("Q3").setFormula("=SUM(W6:W" + lastDataRow + ")");
    summary.getRange("A3:Q3").setBackground("#f8fafc").setFontWeight("bold");
    summary.getRangeList(["E3", "H3", "K3", "N3", "Q3"]).setNumberFormat('₹#,##0;[Red]-₹#,##0');
    summary.getRange(4, 1, 1, headers.length).merge().setValue("Auditor view: payout, leave/LOP, PF, ESI, professional tax, deductions and net-pay details. Individual payslip worksheets follow this register.");
    summary.getRange(4, 1).setFontColor("#475569").setFontSize(10).setWrap(true);
    summary.getRange(5, 1, 1, headers.length).setValues([headers]);
    styleSalaryAuditHeader_(summary.getRange(5, 1, 1, headers.length));
    summary.getRange(6, 1, rows.length, headers.length).setValues(rows);
    summary.getRange(6, 1, rows.length, 7).setNumberFormat("@");
    summary.getRange(6, 8, rows.length, 2).setNumberFormat('₹#,##0;[Red]-₹#,##0');
    summary.getRange(6, 17, rows.length, 7).setNumberFormat('₹#,##0;[Red]-₹#,##0');
    summary.getRange(6, 24, rows.length, 4).setNumberFormat("@");
    summary.getRange(5, 1, rows.length + 1, headers.length).setBorder(true, true, true, true, true, true, "#cbd5e1", "thin");
    summary.getRange(6, 1, rows.length, headers.length).setVerticalAlignment("middle");
    summary.getRange(6, 2, rows.length, 5).setWrap(true);
    summary.getRange(5, 1, rows.length + 1, headers.length).createFilter();
    summary.setFrozenRows(5);

    const widths = [100, 180, 145, 190, 80, 130, 130, 110, 110, 90, 90, 105, 100, 75, 80, 80, 125, 105, 110, 110, 100, 110, 105, 145, 165, 145, 165];
    widths.forEach(function(width, index) { summary.setColumnWidth(index + 1, width); });
    summary.setRowHeight(1, 34);
    summary.setRowHeight(2, 26);
    summary.setRowHeight(4, 32);
    summary.setRowHeight(5, 42);

    const usedNames = { "payout summary": true };
    records.forEach(function(record, index) {
      const sheet = workbook.insertSheet(salaryAuditSheetName_(record, index, usedNames));
      const employeeRecord = Object.assign({}, record, {
        monthValue: selectedMonth,
        monthLabel: monthLabel
      });
      buildSalaryAuditEmployeeSheet_(sheet, employeeRecord);
    });

    const bytes = await workbook.file.xlsx.writeBuffer();
    return { success: true, fileName, mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", data: bytes.toString("base64") };
  }

  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to generate the salary audit workbook. " + (e && e.message ? e.message : "") };
  }
}

function getCustomerSheet_() {
  const sheet = getOrCreateSheet_("Customers", CUSTOMER_HEADERS);
  syncHeaderColumns_(sheet, CUSTOMER_HEADERS);
  migrateCustomerColumns_(sheet);
  return sheet;
}

function migrateCustomerColumns_(sheet) {
  if (sheet.getLastRow() <= 1) return;
  const values = sheet.getDataRange().getValues();
  const displayHeaders = values[0];
  const normalizedHeaders = displayHeaders.map(normalizeHeader_);
  const canonical = [
    ["Customer Name", "name"], ["Customer ID", "id"], ["Customer Address", "address"],
    ["SPOC Name", "spocName"], ["SPOC Email", "spocEmail"], ["SPOC Phone", "spocPhone"],
    ["Alternate SPOC Name", "alternateSpocName"], ["Alternate SPOC Email", "alternateSpocEmail"],
    ["Alternate SPOC Phone", "alternateSpocPhone"]
  ];
  canonical.forEach(function(field) {
    const columnIndex = normalizedHeaders.indexOf(normalizeHeader_(field[0]));
    if (columnIndex === -1) return;
    let changed = false;
    const columnValues = values.slice(1).map(function(row, index) {
      if (valueAt_(row, columnIndex) !== "") return [row[columnIndex]];
      const mapped = mapCustomerRow_(displayHeaders, row, index + 2);
      const migratedValue = mapped[field[1]] || "";
      if (migratedValue !== "") changed = true;
      return [migratedValue];
    });
    if (changed) sheet.getRange(2, columnIndex + 1, columnValues.length, 1).setValues(columnValues);
  });
  const recordIdIndex = normalizedHeaders.indexOf(normalizeHeader_("Customer Record ID"));
  if (recordIdIndex !== -1) {
    let recordIdsChanged = false;
    const recordIds = values.slice(1).map(function(row) {
      const existingId = valueAt_(row, recordIdIndex);
      if (existingId) return [existingId];
      recordIdsChanged = true;
      return [randomUUID()];
    });
    if (recordIdsChanged) sheet.getRange(2, recordIdIndex + 1, recordIds.length, 1).setValues(recordIds);
  }
}

function customerValue_(row, headers, aliases, fallbackIndex) {
  for (let i = 0; i < aliases.length; i++) {
    const index = headers.indexOf(normalizeHeader_(aliases[i]));
    const value = valueAt_(row, index);
    if (value !== "") return value;
  }
  return valueAt_(row, typeof fallbackIndex === "number" ? fallbackIndex : -1);
}

function mapCustomerRow_(displayHeaders, row, rowNumber) {
  const headers = displayHeaders.map(normalizeHeader_);
  const legacyEmailIndex = findLooseCustomerHeader_(headers, ["email", "mail"], false);
  const legacyAltPhoneIndex = findLooseCustomerHeader_(headers, ["phone", "mobile", "contact", "ph_no"], true);
  const legacyAltEmailIndex = findLooseCustomerHeader_(headers, ["email", "mail"], true);
  const spocEmail = customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.spocEmail) || customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.email, legacyEmailIndex);
  const spocPhone = customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.spocPhone) || customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.phone);
  const alternateSpocEmail = customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.alternateSpocEmail) || customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.altEmail, legacyAltEmailIndex);
  const alternateSpocPhone = customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.alternateSpocPhone) || customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.altPhone, legacyAltPhoneIndex);

  const contactPerson = customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.contactPerson);
  return {
    rowNumber: rowNumber,
    recordId: customerValue_(row, headers, ["customer_record_id"]),
    id: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.id),
    name: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.name),
    address: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.address),
    spocName: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.spocName) || contactPerson,
    spocEmail: spocEmail,
    spocPhone: spocPhone,
    alternateSpocName: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.alternateSpocName),
    alternateSpocEmail: alternateSpocEmail,
    alternateSpocPhone: alternateSpocPhone,
    phone: spocPhone,
    email: spocEmail,
    altPhone: alternateSpocPhone,
    altEmail: alternateSpocEmail,
    contactPerson: contactPerson,
    gstin: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.gstin),
    billingAddress: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.billingAddress),
    serviceAddress: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.serviceAddress),
    city: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.city),
    state: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.state),
    pincode: customerValue_(row, headers, CUSTOMER_HEADER_ALIASES.pincode),
    additionalFields: displayHeaders.map(function(header, columnIndex) {
      return { label: String(header || "").trim(), value: valueAt_(row, columnIndex) };
    }).filter(function(field) { return field.label && field.value !== ""; })
  };
}

function getCustomers(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message, customers: [] };

    const sheet = getCustomerSheet_();
    if (sheet.getLastRow() <= 1) return { success: true, customers: [] };

    const values = sheet.getDataRange().getValues();
    const customers = values.slice(1).map(function(row, index) {
      return mapCustomerRow_(values[0], row, index + 2);
    }).filter(function(customer) { return customer.name; });

    return { success: true, customers: customers };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load customers", customers: [] };
  }
}

function addCustomerAliasValues_(values, aliases, value) {
  aliases.forEach(function(alias) { values[normalizeHeader_(alias)] = value; });
}

function customerCombinationMatches_(customer, id, name) {
  return String(customer.id || "").trim().toLowerCase() === String(id || "").trim().toLowerCase() &&
    String(customer.name || "").trim().toLowerCase() === String(name || "").trim().toLowerCase();
}

function getCustomerAuditSheet_() {
  const sheet = getOrCreateSheet_(CUSTOMER_AUDIT_SHEET_NAME, CUSTOMER_AUDIT_HEADERS);
  syncHeaderColumns_(sheet, CUSTOMER_AUDIT_HEADERS);
  return sheet;
}

function appendCustomerAudit_(customer, action, user, details) {
  getCustomerAuditSheet_().appendRow([
    randomUUID(), customer.recordId, customer.id, customer.name,
    action, new Date(), user, JSON.stringify(details || {})
  ]);
}

function safeAppendCustomerAudit_(customer, action, user, details) {
  try { appendCustomerAudit_(customer, action, user, details); }
  catch (e) { console.error("Customer audit failed: " + e); }
}

function customerAuditChanges_(before, after) {
  const fields = [
    ["GSTIN", "gstin"],
    ["Customer Name", "name"], ["Customer ID", "id"], ["Customer Address", "address"],
    ["SPOC Name", "spocName"], ["SPOC Email", "spocEmail"], ["SPOC Phone", "spocPhone"],
    ["Alternate SPOC Name", "alternateSpocName"], ["Alternate SPOC Email", "alternateSpocEmail"],
    ["Alternate SPOC Phone", "alternateSpocPhone"]
  ];
  return { fields: fields.map(function(field) {
    return String(before[field[1]] || "") === String(after[field[1]] || "")
      ? null : { field: field[0], from: before[field[1]] || "", to: after[field[1]] || "" };
  }).filter(Boolean) };
}

function createCustomer(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!hasFullModuleAccess_(auth.session)) return { success: false, message: "Full module access required." };

    obj = obj || {};
    const customer = {
      id: String(obj.id || "").trim(),
      name: String(obj.name || "").trim(),
      address: String(obj.address || "").trim(),
      gstin: String(obj.gstin || "").trim().toUpperCase(),
      spocName: String(obj.spocName || "").trim(),
      spocEmail: String(obj.spocEmail || "").trim(),
      spocPhone: String(obj.spocPhone || "").trim(),
      alternateSpocName: String(obj.alternateSpocName || "").trim(),
      alternateSpocEmail: String(obj.alternateSpocEmail || "").trim(),
      alternateSpocPhone: String(obj.alternateSpocPhone || "").trim()
    };
    if (!customer.id || !customer.name || !customer.address || !customer.spocName || !customer.spocPhone) {
      return { success: false, message: "Customer ID, name, address, SPOC name and SPOC phone are required." };
    }
    if (customer.spocEmail && !isValidEmailAddress_(customer.spocEmail)) return { success: false, message: "Enter a valid SPOC email address." };
    if (customer.alternateSpocEmail && !isValidEmailAddress_(customer.alternateSpocEmail)) return { success: false, message: "Enter a valid alternate SPOC email address." };

    const sheet = getCustomerSheet_();
    const info = getHeaderInfo_(sheet);
    if (sheet.getLastRow() > 1) {
      const existing = sheet.getDataRange().getValues().slice(1).map(function(row, index) {
        return mapCustomerRow_(info.displayHeaders, row, index + 2);
      });
      if (existing.some(function(item) { return customerCombinationMatches_(item, customer.id, customer.name); })) {
        return { success: false, message: "The Customer Name and Customer ID combination already exists." };
      }
    }

    const values = {};
    values.customer_record_id = randomUUID();
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.id, customer.id);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.name, customer.name);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.address.filter(function(alias) { return normalizeHeader_(alias) !== "billing_address"; }), customer.address);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.spocName, customer.spocName);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.gstin, customer.gstin);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.spocEmail.concat(CUSTOMER_HEADER_ALIASES.email), customer.spocEmail);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.spocPhone.concat(CUSTOMER_HEADER_ALIASES.phone), customer.spocPhone);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.alternateSpocName, customer.alternateSpocName);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.alternateSpocEmail.concat(CUSTOMER_HEADER_ALIASES.altEmail), customer.alternateSpocEmail);
    addCustomerAliasValues_(values, CUSTOMER_HEADER_ALIASES.alternateSpocPhone.concat(CUSTOMER_HEADER_ALIASES.altPhone), customer.alternateSpocPhone);
    const now = new Date();
    values.created_at = now;
    values.created_by = auth.session.email;
    values.updated_at = now;
    values.updated_by = auth.session.email;
    const row = buildSrfRow_(info.displayHeaders, values);
    sheet.appendRow(row);
    const savedCustomer = mapCustomerRow_(info.displayHeaders, row, sheet.getLastRow());
    safeAppendCustomerAudit_(savedCustomer, "Created", auth.session.email, { customer: customer });
    return { success: true, message: "Customer onboarded successfully.", customer: savedCustomer };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to onboard customer." };
  }
}

function setCustomerAliasesInRow_(headers, row, aliases, value) {
  const keys = aliases.map(normalizeHeader_);
  headers.forEach(function(header, index) {
    if (keys.indexOf(normalizeHeader_(header)) !== -1) row[index] = value;
  });
}

function updateCustomer(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!hasFullModuleAccess_(auth.session)) return { success: false, message: "Full module access required." };

    obj = obj || {};
    const recordId = String(obj.recordId || "").trim();
    const customer = {
      id: String(obj.id || "").trim(), name: String(obj.name || "").trim(), address: String(obj.address || "").trim(),
      gstin: String(obj.gstin || "").trim().toUpperCase(),
      spocName: String(obj.spocName || "").trim(), spocEmail: String(obj.spocEmail || "").trim(), spocPhone: String(obj.spocPhone || "").trim(),
      alternateSpocName: String(obj.alternateSpocName || "").trim(), alternateSpocEmail: String(obj.alternateSpocEmail || "").trim(), alternateSpocPhone: String(obj.alternateSpocPhone || "").trim()
    };
    if (!recordId) return { success: false, message: "Customer record is missing." };
    if (!customer.id || !customer.name || !customer.address || !customer.spocName || !customer.spocPhone) {
      return { success: false, message: "Customer ID, name, address, SPOC name and SPOC phone are required." };
    }
    if (customer.spocEmail && !isValidEmailAddress_(customer.spocEmail)) return { success: false, message: "Enter a valid SPOC email address." };
    if (customer.alternateSpocEmail && !isValidEmailAddress_(customer.alternateSpocEmail)) return { success: false, message: "Enter a valid alternate SPOC email address." };

    const sheet = getCustomerSheet_();
    const values = sheet.getDataRange().getValues();
    const headers = values[0];
    let existing = null;
    for (let i = 1; i < values.length; i++) {
      const mapped = mapCustomerRow_(headers, values[i], i + 1);
      if (mapped.recordId === recordId) {
        existing = { record: mapped, row: values[i].slice(), rowNumber: i + 1 };
        break;
      }
    }
    if (!existing) return { success: false, message: "Customer not found." };
    const duplicate = values.slice(1).map(function(row, index) {
      return mapCustomerRow_(headers, row, index + 2);
    }).some(function(item) {
      return item.recordId !== recordId && customerCombinationMatches_(item, customer.id, customer.name);
    });
    if (duplicate) return { success: false, message: "The Customer Name and Customer ID combination already exists." };

    const row = existing.row;
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.id, customer.id);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.name, customer.name);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.address.filter(function(alias) { return normalizeHeader_(alias) !== "billing_address"; }), customer.address);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.spocName, customer.spocName);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.gstin, customer.gstin);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.spocEmail.concat(CUSTOMER_HEADER_ALIASES.email), customer.spocEmail);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.spocPhone.concat(CUSTOMER_HEADER_ALIASES.phone), customer.spocPhone);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.alternateSpocName, customer.alternateSpocName);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.alternateSpocEmail.concat(CUSTOMER_HEADER_ALIASES.altEmail), customer.alternateSpocEmail);
    setCustomerAliasesInRow_(headers, row, CUSTOMER_HEADER_ALIASES.alternateSpocPhone.concat(CUSTOMER_HEADER_ALIASES.altPhone), customer.alternateSpocPhone);
    setCustomerAliasesInRow_(headers, row, ["updated_at"], new Date());
    setCustomerAliasesInRow_(headers, row, ["updated_by"], auth.session.email);
    sheet.getRange(existing.rowNumber, 1, 1, row.length).setValues([row]);
    const savedCustomer = mapCustomerRow_(headers, row, existing.rowNumber);
    safeAppendCustomerAudit_(savedCustomer, "Updated", auth.session.email, customerAuditChanges_(existing.record, savedCustomer));
    return { success: true, message: "Customer updated successfully.", customer: savedCustomer };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to update customer." };
  }
}

function getCustomerAuditLog(recordId, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message, records: [] };
    if (!hasFullModuleAccess_(auth.session)) return { success: false, message: "Full module access required.", records: [] };
    recordId = String(recordId || "").trim();
    if (!recordId) return { success: false, message: "Customer record is missing.", records: [] };
    const sheet = getCustomerAuditSheet_();
    if (sheet.getLastRow() <= 1) return { success: true, records: [] };
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map(normalizeHeader_);
    function index(name) { return headers.indexOf(normalizeHeader_(name)); }
    const records = values.slice(1).filter(function(row) {
      return valueAt_(row, index("Customer Record ID")) === recordId;
    }).map(function(row) {
      let details = {};
      try { details = JSON.parse(valueAt_(row, index("Details JSON")) || "{}"); } catch (e) { details = {}; }
      return {
        auditId: valueAt_(row, index("Audit ID")), action: valueAt_(row, index("Action")),
        actionAt: toIsoString_(row[index("Action At")]), actionBy: valueAt_(row, index("Action By")),
        customerId: valueAt_(row, index("Customer ID")), customerName: valueAt_(row, index("Customer Name")), details: details
      };
    }).reverse();
    return { success: true, records: records };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load customer audit logs.", records: [] };
  }
}

function getSrfSheet_() {
  const sheet = getOrCreateSheet_(SRF_SHEET_NAME, SRF_HEADERS);
  syncHeaderColumns_(sheet, SRF_HEADERS);

  return sheet;
}

function getQuotationSheet_() {
  const sheet = getOrCreateSheet_(QUOTATION_SHEET_NAME, QUOTATION_HEADERS);
  syncHeaderColumns_(sheet, QUOTATION_HEADERS);

  return sheet;
}

function getInstrumentCatalogSheet_() {
  const sheet = getOrCreateSheet_(INSTRUMENT_CATALOG_SHEET_NAME, INSTRUMENT_CATALOG_HEADERS);
  syncHeaderColumns_(sheet, INSTRUMENT_CATALOG_HEADERS);
  return sheet;
}

function getQuotationInstrumentCatalog_() {
  const sheet = getInstrumentCatalogSheet_();

  if (sheet.getLastRow() <= 1) {
    return [];
  }

  const values = sheet.getDataRange().getDisplayValues();
  const headers = values[0].map(normalizeHeader_);
  const find = function(header) { return headers.indexOf(normalizeHeader_(header)); };

  return values.slice(1).map(function(row) {
    return {
      name: String(valueAt_(row, find("Instrument Name")) || "").trim(),
      quotationType: String(valueAt_(row, find("Quotation Type")) || "").trim(),
      scope: String(valueAt_(row, find("Scope")) || "").trim(),
      rangeModel: String(valueAt_(row, find("Range / Model")) || "").trim(),
      usageCount: Number(valueAt_(row, find("Usage Count")) || 0),
      lastUsedAt: toClientCellValue_(valueAt_(row, find("Last Used At"))),
      active: !isInactiveUserStatus_(valueAt_(row, find("Active")))
    };
  }).filter(function(record) {
    return record.name && record.active;
  }).sort(function(a, b) {
    return a.name.localeCompare(b.name);
  });
}

function syncQuotationInstrumentCatalog_(items, userEmail) {
  const sheet = getInstrumentCatalogSheet_();
  const headerInfo = getHeaderInfo_(sheet);
  const existingRows = sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, headerInfo.displayHeaders.length).getValues()
    : [];
  const nameIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("Instrument Name"));
  const usageIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("Usage Count"));
  const firstUsedAtIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("First Used At"));
  const firstUsedByIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("First Used By"));
  const rowByName = {};

  existingRows.forEach(function(row, index) {
    const name = normalizeHeader_(valueAt_(row, nameIndex));
    if (name) rowByName[name] = index;
  });

  (Array.isArray(items) ? items : []).forEach(function(item) {
    const instrumentName = String(item && item.description || "").trim().toUpperCase();
    if (!instrumentName) return;
    const key = normalizeHeader_(instrumentName);
    const existingIndex = rowByName[key];
    const existingRow = existingIndex === undefined ? null : existingRows[existingIndex];
    const now = new Date();
    const values = {
      instrument_name: instrumentName,
      quotation_type: String(item.quotationType || "").trim(),
      scope: String(item.scope || "").trim(),
      range_model: String(item.rangeModel || "").trim(),
      usage_count: (existingRow ? Number(valueAt_(existingRow, usageIndex)) || 0 : 0) + 1,
      first_used_at: existingRow ? valueAt_(existingRow, firstUsedAtIndex) || now : now,
      first_used_by: existingRow ? valueAt_(existingRow, firstUsedByIndex) || userEmail : userEmail,
      last_used_at: now,
      last_used_by: userEmail
    };
    const row = buildSrfRow_(headerInfo.displayHeaders, values);
    if (existingRow) {
      headerInfo.normalizedHeaders.forEach(function(header, index) {
        if (!Object.hasOwn(values, header)) row[index] = existingRow[index] ?? "";
      });
    }

    if (existingRow) {
      existingRows[existingIndex] = row;
    }
    else {
      rowByName[key] = existingRows.length;
      existingRows.push(row);
    }
  });

  if (existingRows.length) {
    sheet.getRange(2, 1, existingRows.length, headerInfo.displayHeaders.length).setValues(existingRows);
  }
}

function safeSyncQuotationInstrumentCatalog_(items, userEmail) {
  try {
    syncQuotationInstrumentCatalog_(items, userEmail);
  }
  catch (e) {
    console.error("Instrument catalog sync failed: " + e);
  }
}

function backfillQuotationInstrumentCatalog_(quotationSheet) {
  const catalogSheet = getInstrumentCatalogSheet_();
  const catalogHeaderInfo = getHeaderInfo_(catalogSheet);
  const catalogNameIndex = catalogHeaderInfo.normalizedHeaders.indexOf(normalizeHeader_("Instrument Name"));
  const existingCatalogRows = catalogSheet.getLastRow() > 1
    ? catalogSheet.getRange(2, 1, catalogSheet.getLastRow() - 1, catalogHeaderInfo.displayHeaders.length).getValues()
    : [];
  const knownNames = {};

  existingCatalogRows.forEach(function(row) {
    const key = normalizeHeader_(valueAt_(row, catalogNameIndex));
    if (key) knownNames[key] = true;
  });

  quotationSheet = quotationSheet || getQuotationSheet_();
  if (quotationSheet.getLastRow() <= 1) return 0;

  const quotationValues = quotationSheet.getDataRange().getValues();
  const quotationHeaders = quotationValues[0].map(normalizeHeader_);
  const historical = {};

  quotationValues.slice(1).forEach(function(row) {
    const record = mapQuotationRow_(quotationHeaders, row);
    if (!record.quotationNo) return;

    (record.items || []).forEach(function(item) {
      const instrumentName = String(item && item.description || "").trim().toUpperCase();
      const key = normalizeHeader_(instrumentName);
      if (!key || knownNames[key]) return;

      const usedAt = record.createdAt ? new Date(record.createdAt) : new Date();
      const validUsedAt = isNaN(usedAt.getTime()) ? new Date() : usedAt;
      if (!historical[key]) {
        historical[key] = {
          instrumentName: instrumentName,
          quotationType: String(item.quotationType || "").trim(),
          scope: String(item.scope || "").trim(),
          rangeModel: String(item.rangeModel || "").trim(),
          usageCount: 0,
          firstUsedAt: validUsedAt,
          firstUsedBy: record.createdBy || "",
          lastUsedAt: validUsedAt,
          lastUsedBy: record.createdBy || ""
        };
      }

      const entry = historical[key];
      entry.usageCount += 1;
      if (validUsedAt < entry.firstUsedAt) {
        entry.firstUsedAt = validUsedAt;
        entry.firstUsedBy = record.createdBy || "";
      }
      if (validUsedAt >= entry.lastUsedAt) {
        entry.lastUsedAt = validUsedAt;
        entry.lastUsedBy = record.createdBy || "";
        entry.quotationType = String(item.quotationType || entry.quotationType || "").trim();
        entry.scope = String(item.scope || entry.scope || "").trim();
        entry.rangeModel = String(item.rangeModel || entry.rangeModel || "").trim();
      }
    });
  });

  const rows = Object.keys(historical).sort().map(function(key) {
    const entry = historical[key];
    return buildSrfRow_(catalogHeaderInfo.displayHeaders, {
      instrument_name: entry.instrumentName,
      quotation_type: entry.quotationType,
      scope: entry.scope,
      range_model: entry.rangeModel,
      usage_count: entry.usageCount,
      first_used_at: entry.firstUsedAt,
      first_used_by: entry.firstUsedBy,
      last_used_at: entry.lastUsedAt,
      last_used_by: entry.lastUsedBy
    });
  });

  if (rows.length) {
    catalogSheet.getRange(catalogSheet.getLastRow() + 1, 1, rows.length, catalogHeaderInfo.displayHeaders.length).setValues(rows);
  }

  return rows.length;
}

function safeBackfillQuotationInstrumentCatalog_(sheet) {
  return backfillQuotationInstrumentCatalog_(sheet);
}

function generateSrfNumber_(sheet, serviceAt, scope) {
  const prefix = serviceAt === "Onsite" ? "O/" : "L/";
  const suffix = scope === "Non-NABL" ? "N" : "";
  let sequence = 0;
  const rows = sheet.getDataRange().getValues();
  const noIndex = rows.length ? rows[0].map(normalizeHeader_).indexOf("srf_no") : -1;
  rows.slice(1).forEach(function(row) {
    const number = String(row[noIndex] || "");
    const match = new RegExp("^" + prefix.replace("/", "\\/") + "(\\d+)N?$").exec(number);
    if (match) sequence = Math.max(sequence, Number(match[1]) || 0);
  });
  return prefix + String(sequence + 1).padStart(4, "0") + suffix;
}

function generateQuotationNumber_(sheet, quotationType) {
  const now = new Date();
  const year = formatDate(now, "yyyy");
  const isSales = String(quotationType || "").split(",").some(function(type) {
    return ["Sales", "Sales & Calibration"].indexOf(String(type).trim()) !== -1;
  });
  const series = isSales ? "SALE" : "CAL";
  let highestSequence = 0;

  if (sheet.getLastRow() > 1) {
    const headerInfo = getHeaderInfo_(sheet);
    const quotationNoIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("Quotation No"));
    const quotationTypeIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("Quotation Type"));

    if (quotationNoIndex !== -1) {
      const rows = sheet.getDataRange().getDisplayValues().slice(1);
      let matchingTypeCount = 0;
      rows.forEach(function(row) {
        const rowIsSales = quotationTypeIndex !== -1 && String(row[quotationTypeIndex] || "").split(",").some(function(type) {
          return ["Sales", "Sales & Calibration"].indexOf(String(type).trim()) !== -1;
        });
        const rowNumber = String(row[quotationNoIndex] || "").trim();
        if (rowIsSales === isSales && rowNumber.indexOf("/" + year + "-") !== -1) matchingTypeCount++;
        const match = new RegExp("^BLR/" + series + "/" + year + "-(\\d+)$", "i").exec(rowNumber);
        if (match) highestSequence = Math.max(highestSequence, Number(match[1]) || 0);
      });
      highestSequence = Math.max(highestSequence, matchingTypeCount);
    }
  }
  const sequence = highestSequence + 1;

  return "BLR/" + series + "/" + year + "-" + String(sequence).padStart(4, "0");
}

function normalizeSrfScope_(value) {
  value = String(value || "").trim();
  return value === "NABL" ? "NABL" : (value === "Non-NABL" || value === "Non-NABL/ISO" ? "Non-NABL" : "");
}

function normalizeSrfType_(type) {
  type = String(type || "").trim();

  if (type === "NABL" || type === "Non-NABL") {
    return type;
  }

  return "";
}

function normalizeQuotationType_(type) {
  const values = Array.isArray(type) ? type : String(type || "").split(",");
  const normalized = values.map(function(value) {
    value = String(value || "").trim();
    return value === "Lab" || value === "Onsite" || value === "SRF Lab" || value === "SRF OnSite"
      ? "Calibration"
      : value;
  }).filter(function(value, index, allValues) {
    return QUOTATION_TYPES.indexOf(value) !== -1 && allValues.indexOf(value) === index;
  });

  return normalized.join(", ");
}

function quotationTypeToSrfType_(type) {
  return String(type || "").toLowerCase().indexOf("onsite") !== -1 ? "SRF OnSite" : "SRF Lab";
}

function normalizeQuotationValidity_(value) {
  value = String(value || "").trim();
  return QUOTATION_VALIDITIES.indexOf(value) !== -1 ? value : "";
}

function normalizeQuotationPaymentTerms_(value) {
  value = String(value || "").trim();
  if (value === "Advance payment") value = "100% advance payment";
  return QUOTATION_PAYMENT_TERMS.indexOf(value) !== -1 ? value : "";
}

function normalizeQuotationCharges_(charges) {
  if (!Array.isArray(charges)) {
    return [];
  }

  return charges.map(function(charge) {
    let type = String(charge.type || charge.name || "").trim();
    if (type === "Onsite Transportation Charges") type = "Onsite Transportation Charges/Visit";
    const quantity = charge.quantity == null ? 1 : Number(charge.quantity);
    const unitPrice = roundCurrency_(charge.unitPrice == null ? charge.amount : charge.unitPrice);
    const amount = roundCurrency_(quantity * unitPrice);
    return { type: type, quantity: quantity, unitPrice: unitPrice, amount: amount };
  }).filter(function(charge) {
    return QUOTATION_CHARGE_TYPES.indexOf(charge.type) !== -1 && Number.isInteger(charge.quantity) && charge.quantity > 0 && isFinite(charge.amount) && charge.amount > 0;
  });
}

function roundCurrency_(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function normalizeDiscountPercent_(value) {
  const percent = Number(value || 0);

  if (!isFinite(percent) || percent < 0) {
    return 0;
  }

  return Math.min(roundCurrency_(percent), 100);
}

function normalizeSingleQuotationType_(value) {
  value = String(value || "").trim();
  return QUOTATION_TYPES.indexOf(value) !== -1 ? value : "";
}

function normalizeQuotationUnitType_(value) {
  value = String(value || "").trim();
  return QUOTATION_UNIT_TYPES.indexOf(value) !== -1 ? value : "";
}

function normalizeQuotationItems_(items, fallbackType) {
  if (!Array.isArray(items)) {
    return [];
  }

  const normalizedFallbackType = normalizeSingleQuotationType_(
    String(fallbackType || "").split(",")[0]
  );

  return items
    .map(function(item) {
      const quantity = Number(item.quantity || item.qty || 0);
      const unitPrice = Number(item.unitPrice || 0);
      const grossTotal = roundCurrency_(quantity * unitPrice);
      const discountType = item.discountType === 'amount' ? 'amount' : 'percent';
      const discountValue = Number(item.discountValue || 0);
      const discountPercent = discountType === 'amount' ? (grossTotal ? discountValue*100/grossTotal : 0) : item.discountPercent == null ? null : normalizeDiscountPercent_(item.discountPercent);
      const discountAmount = discountType === 'amount' ? roundCurrency_(discountValue) : roundCurrency_(grossTotal * Number(discountPercent || 0) / 100);
      const total = roundCurrency_(grossTotal - discountAmount);
      const rawUnitType = String(item.unitType || item.unit || "").trim();

      return {
        quotationType: normalizeSingleQuotationType_(item.quotationType || item.type) || normalizedFallbackType,
        description: String(item.description || item.itemDescription || "").trim().toUpperCase(),
        instrumentRemarks: String(item.instrumentRemarks || "").trim(),
        scope: String(item.scope || "").trim(),
        serviceAt: String(item.serviceAt || "").trim(),
        rangeModel: String(item.rangeModel || item.range || "").trim(),
        quantity: quantity,
        unitType: rawUnitType ? normalizeQuotationUnitType_(rawUnitType) : "Nos",
        unitPrice: roundCurrency_(unitPrice),
        discountType: discountType, discountValue: discountValue,
        discountPercent: discountPercent,
        grossTotal: grossTotal,
        discountAmount: discountAmount,
        total: total,
        remarks: String(item.remarks || "").trim()
      };
    })
    .filter(function(item) {
      return item.description ||
        item.quotationType ||
        item.scope ||
        item.rangeModel ||
        item.quantity ||
        item.unitPrice ||
        item.remarks;
    });
}

function calculateQuotationTotals_(items, discountPercent, charges, roundOffEnabled) {
  const subTotal = roundCurrency_(items.reduce(function(sum, item) {
    return sum + (Number(item.grossTotal == null ? Number(item.quantity || 0) * Number(item.unitPrice || 0) : item.grossTotal) || 0);
  }, 0));
  const hasIndividualDiscounts = items.some(function(item) { return Number(item.discountAmount || 0) > 0; });
  const discountAmount = hasIndividualDiscounts
    ? roundCurrency_(items.reduce(function(sum, item) { return sum + Number(item.discountAmount || 0); }, 0))
    : roundCurrency_(subTotal * normalizeDiscountPercent_(discountPercent) / 100);
  const normalizedDiscountPercent = subTotal ? roundCurrency_(discountAmount * 100 / subTotal) : 0;
  const standardCharges = normalizeQuotationCharges_(charges);
  const standardChargesTotal = roundCurrency_(standardCharges.reduce(function(sum, charge) {
    return sum + charge.amount;
  }, 0));
  const itemsAfterDiscount = roundCurrency_(Math.max(subTotal - discountAmount, 0));
  const taxableTotal = roundCurrency_(itemsAfterDiscount + standardChargesTotal);
  const gstAmount = roundCurrency_(taxableTotal * GST_PERCENT / 100);

  return {
    subTotal: subTotal,
    discountPercent: normalizedDiscountPercent,
    discountAmount: discountAmount,
    itemsAfterDiscount: itemsAfterDiscount,
    standardCharges: standardCharges,
    standardChargesTotal: standardChargesTotal,
    taxableTotal: taxableTotal,
    gstPercent: GST_PERCENT,
    gstAmount: gstAmount,
    roundOffEnabled: !!roundOffEnabled,
    roundOff: roundOffEnabled ? roundCurrency_(Math.round(taxableTotal + gstAmount) - roundCurrency_(taxableTotal + gstAmount)) : 0,
    grandTotal: roundOffEnabled ? Math.round(taxableTotal + gstAmount) : roundCurrency_(taxableTotal + gstAmount)
  };
}

function parseJsonArray_(value) {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  }
  catch (e) {
    console.error("JSON array parse failed: " + e);
    return [];
  }
}

function mapSrfRow_(headers, row) {
  function find(name) {
    return headers.indexOf(normalizeHeader_(name));
  }

  const devicesJson = valueAt_(row, find("Devices JSON"));
  let devices = [];

  if (devicesJson) {
    try {
      devices = JSON.parse(devicesJson);
    }
    catch (e) {
      console.error("Device JSON parse failed: " + e);
      devices = [];
    }
  }

  if (!Array.isArray(devices)) {
    devices = [];
  }

  if (!devices.length) {
    const legacyDevice = {
      nomenclature: valueAt_(row, find("Nomenclature")),
      make: valueAt_(row, find("Make")),
      model: valueAt_(row, find("Model")),
      serialNo: valueAt_(row, find("Serial No")),
      idNo: valueAt_(row, find("ID No")),
      range: valueAt_(row, find("Range"))
    };

    if (
      legacyDevice.nomenclature ||
      legacyDevice.make ||
      legacyDevice.model ||
      legacyDevice.serialNo ||
      legacyDevice.idNo ||
      legacyDevice.range
    ) {
      devices.push(legacyDevice);
    }
  }

  return {
    srfNo: valueAt_(row, find("SRF No")),
    quotationNo: valueAt_(row, find("Quotation No")),
    type: valueAt_(row, find("SRF Type")),
    createdAt: toIsoString_(row[find("Created At")]),
    createdBy: valueAt_(row, find("Created By")),
    customerName: valueAt_(row, find("Customer Name")),
    customerId: valueAt_(row, find("Customer ID")),
    customerPhone: valueAt_(row, find("Customer Phone")),
    customerEmail: valueAt_(row, find("Customer Email")),
    customerAltPhone: valueAt_(row, find("Customer Alt Phone")),
    customerAltEmail: valueAt_(row, find("Customer Alt Email")),
    customerAddress: valueAt_(row, find("Customer Address")),
    dcReferenceNo: valueAt_(row, find("DC Reference No")),
    customerSpocName: valueAt_(row, find("Customer SPOC Name")),
    customerSpocEmail: valueAt_(row, find("Customer SPOC Email")) || valueAt_(row, find("Customer Email")),
    customerSpocPhone: valueAt_(row, find("Customer SPOC Phone")) || valueAt_(row, find("Customer Phone")),
    customerAlternateSpocName: valueAt_(row, find("Customer Alternate SPOC Name")),
    customerAlternateSpocEmail: valueAt_(row, find("Customer Alternate SPOC Email")) || valueAt_(row, find("Customer Alt Email")),
    customerAlternateSpocPhone: valueAt_(row, find("Customer Alternate SPOC Phone")) || valueAt_(row, find("Customer Alt Phone")),
    reportingAddress: valueAt_(row, find("Reporting Address")) || valueAt_(row, find("Customer Address")),
    reportingSameAsCustomer: valueAt_(row, find("Reporting Same As Customer")) !== "No",
    updatedAt: toIsoString_(row[find("Updated At")]),
    updatedBy: valueAt_(row, find("Updated By")),
    deviceCount: Number(valueAt_(row, find("Device Count")) || devices.length || 0),
    devices: devices,
    nomenclature: devices[0] ? String(devices[0].nomenclature || "") : "",
    make: devices[0] ? String(devices[0].make || "") : "",
    model: devices[0] ? String(devices[0].model || "") : "",
    serialNo: devices[0] ? String(devices[0].serialNo || "") : "",
    idNo: devices[0] ? String(devices[0].idNo || "") : "",
    range: devices[0] ? String(devices[0].range || "") : "",
    accessories: valueAt_(row, find("Accessories")),
    specificInstructions: valueAt_(row, find("Specific Instructions")),
    calibrationAdjustments: valueAt_(row, find("Calibration Adjustments")),
    calibrationDueFrequency: valueAt_(row, find("Calibration Due Frequency")),
    calibrationDueFrequencyCustom: valueAt_(row, find("Calibration Due Frequency Custom")),
    conformityRequired: valueAt_(row, find("Conformity Required")),
    validateBeforeRemoteGeneration: valueAt_(row, find("Validate Before Remote Generation")) === "Yes",
    conformityAcceptanceCriteria: valueAt_(row, find("Conformity Acceptance Criteria")) || valueAt_(row, find("Conformity No Specify")),
    decisionRuleManual: valueAt_(row, find("Decision Rule Manual")) === "Yes",
    decisionRuleUncertainty: valueAt_(row, find("Decision Rule Uncertainty")) === "Yes",
    decisionRuleCustomerRequirement: valueAt_(row, find("Decision Rule Customer Requirement")) === "Yes",
    decisionRuleOther: valueAt_(row, find("Decision Rule Other")),
    decisionRulePassText: valueAt_(row, find("Decision Rule Pass Text")),
    decisionRuleMode: valueAt_(row, find("Decision Rule Mode")),
    decisionRuleFailText: valueAt_(row, find("Decision Rule Fail Text")),
    capacityNablScope: valueAt_(row, find("Capacity NABL Scope")),
    capacityNoSpecify: valueAt_(row, find("Capacity No Specify")),
    reviewedAcceptedBy: valueAt_(row, find("Reviewed Accepted By")),
    reviewedAcceptedByRole: valueAt_(row, find("Reviewed Accepted By Role")),
    receiptCondition: valueAt_(row, find("Receipt Condition")),
    probableCompletionDate: toIsoString_(row[find("Probable Completion Date")]),
    footerCode: devices.some(function(device) { return device.serviceAt === "Onsite"; }) ? ONSITE_FOOTER_CODE : LAB_FOOTER_CODE,
    status: valueAt_(row, find("Status"))
  };
}

function mapQuotationRow_(headers, row) {
  function find(name) {
    return headers.indexOf(normalizeHeader_(name));
  }

  const quotationType = valueAt_(row, find("Quotation Type"));
  const items = normalizeQuotationItems_(
    parseJsonArray_(valueAt_(row, find("Items JSON"))),
    quotationType
  );
  const charges = normalizeQuotationCharges_(
    parseJsonArray_(valueAt_(row, find("Charges JSON")))
  );
  const storedDiscountPercent = Number(valueAt_(row, find("Discount Percent")));
  const totals = calculateQuotationTotals_(items, storedDiscountPercent, charges, String(valueAt_(row, find("Round Off Enabled"))).toLowerCase() === "true");
  const storedSubTotal = Number(valueAt_(row, find("Sub Total")));
  const storedDiscountAmount = Number(valueAt_(row, find("Discount Amount")));
  const storedGstPercent = Number(valueAt_(row, find("GST Percent")));
  const storedGstAmount = Number(valueAt_(row, find("GST Amount")));
  const storedGrandTotal = Number(valueAt_(row, find("Grand Total")));

  return {
    quotationNo: valueAt_(row, find("Quotation No")),
    createdAt: toIsoString_(row[find("Created At")]),
    createdBy: valueAt_(row, find("Created By")),
    type: quotationType,
    validity: valueAt_(row, find("Quotation Validity")) || "30 Days",
    paymentTerms: normalizeQuotationPaymentTerms_(valueAt_(row, find("Payment Terms"))) || "30 days from invoice date",
    customerName: valueAt_(row, find("Customer Name")),
    customerId: valueAt_(row, find("Customer ID")),
    customerPhone: valueAt_(row, find("Customer Phone")),
    customerEmail: valueAt_(row, find("Customer Email")),
    customerAltPhone: valueAt_(row, find("Customer Alt Phone")),
    customerAltEmail: valueAt_(row, find("Customer Alt Email")),
    customerAddress: valueAt_(row, find("Customer Address")),
    customerContactPerson: valueAt_(row, find("Customer Contact Person")),
    customerGstin: valueAt_(row, find("Customer GSTIN")),
    customerBillingAddress: valueAt_(row, find("Customer Billing Address")),
    customerServiceAddress: valueAt_(row, find("Customer Service Address")),
    customerSpocName: valueAt_(row, find("Customer SPOC Name")),
    customerSpocEmail: valueAt_(row, find("Customer SPOC Email")) || valueAt_(row, find("Customer Email")),
    customerSpocPhone: valueAt_(row, find("Customer SPOC Phone")) || valueAt_(row, find("Customer Phone")),
    customerAlternateSpocName: valueAt_(row, find("Customer Alternate SPOC Name")),
    customerAlternateSpocEmail: valueAt_(row, find("Customer Alternate SPOC Email")) || valueAt_(row, find("Customer Alt Email")),
    customerAlternateSpocPhone: valueAt_(row, find("Customer Alternate SPOC Phone")) || valueAt_(row, find("Customer Alt Phone")),
    itemCount: Number(valueAt_(row, find("Item Count")) || items.length || 0),
    items: items,
    charges: charges,
    subTotal: storedSubTotal || totals.subTotal,
    standardChargesTotal: Number(valueAt_(row, find("Standard Charges Total"))) || totals.standardChargesTotal,
    discountPercent: storedDiscountPercent || totals.discountPercent,
    discountAmount: storedDiscountAmount || totals.discountAmount,
    taxableTotal: totals.taxableTotal,
    gstPercent: storedGstPercent || GST_PERCENT,
    gstAmount: storedGstAmount || totals.gstAmount,
    roundOffEnabled: totals.roundOffEnabled, roundOff: totals.roundOff,
    grandTotal: storedGrandTotal || totals.grandTotal,
    notes: valueAt_(row, find("Notes")),
    status: valueAt_(row, find("Status")) || "Generated",
    srfNo: valueAt_(row, find("SRF No")),
    srfCreatedAt: toIsoString_(row[find("SRF Created At")]),
    footerCode: QUOTATION_FOOTER_CODE
  };
}

function buildSrfRow_(headers, values) {
  return headers.map(function(header) {
    const key = normalizeHeader_(header);
    return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : "";
  });
}

function normalizeDevices_(devices) {
  if (!Array.isArray(devices)) {
    return [];
  }

  return devices
    .map(function(device) {
      return {
        reportDeviceId: String(device.reportDeviceId || '').trim(),
        nomenclature: String(device.nomenclature || "").trim(),
        make: String(device.make || "").trim(),
        model: String(device.model || "").trim(),
        serialNo: String(device.serialNo || "").trim(),
        idNo: String(device.idNo || "").trim(),
        range: String(device.range || "").trim(),
        scope: normalizeSrfScope_(device.scope),
        serviceAt: String(device.serviceAt || "").trim(),
        quantity: Math.max(1, Math.round(Number(device.quantity || 1)) || 1),
        remarks: String(device.remarks || "").trim(),
        accessories: String(device.accessories || "").trim()
      };
    })
    .filter(function(device) {
      return device.nomenclature ||
        device.make ||
        device.model ||
        device.serialNo ||
        device.idNo ||
        device.range ||
        device.remarks;
    });
}

function getSRFs(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message,
        records: []
      };
    }

    const sheet = getSrfSheet_();

    if (sheet.getLastRow() <= 1) {
      return {
        success: true,
        records: [],
        instruments: getQuotationInstrumentCatalog_()
      };
    }

    const values = sheet
      .getDataRange()
      .getValues();
    const headers = values[0].map(normalizeHeader_);
    const records = values
      .slice(1)
      .map(function(row) {
        return mapSrfRow_(headers, row);
      })
      .filter(function(record) {
        return record.srfNo;
      })
      .reverse();

    const invoices = invoiceRecords_();
    const candidates = indexInvoicesBySrf_(invoices);
    records.forEach(function(record) {
      const billing = invoiceSrfBilling_(record, candidates(record));
      record.invoiceStatus = billing.needsReview ? 'Needs review' :
        billing.totalQuantity > 0 && billing.remainingQuantity === 0 ? 'Invoiced' :
        billing.remainingQuantity < billing.totalQuantity ? 'Partially invoiced' : 'Not invoiced';
    });

    return {
      success: true,
      records: records,
      instruments: getQuotationInstrumentCatalog_()
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to load SRF records",
      records: []
    };
  }
}

function getQuotations(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message,
        records: []
      };
    }

    const sheet = getQuotationSheet_();
    safeBackfillQuotationInstrumentCatalog_(sheet);

    if (sheet.getLastRow() <= 1) {
      return {
        success: true,
        records: [],
        instruments: getQuotationInstrumentCatalog_()
      };
    }

    const values = sheet
      .getDataRange()
      .getValues();
    const headers = values[0].map(normalizeHeader_);
    const records = values
      .slice(1)
      .map(function(row) {
        return mapQuotationRow_(headers, row);
      })
      .filter(function(record) {
        return record.quotationNo;
      })
      .reverse();

    return {
      success: true,
      records: records,
      instruments: getQuotationInstrumentCatalog_()
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to load quotations",
      records: [],
      instruments: []
    };
  }
}

function currentQuarterBounds_() {
  const now = new Date();
  const quarterIndex = Math.floor(now.getMonth() / 3);
  return {
    start: new Date(now.getFullYear(), quarterIndex * 3, 1),
    end: new Date(now.getFullYear(), quarterIndex * 3 + 3, 1),
    label: "Q" + (quarterIndex + 1) + " " + now.getFullYear()
  };
}

function metricDate_(value) {
  if (value instanceof Date && !isNaN(value.getTime())) {
    return value;
  }

  const parsed = new Date(value);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function metricAmount_(value) {
  if (typeof value === "number") {
    return isFinite(value) ? value : 0;
  }

  const parsed = Number(String(value || "").replace(/[^0-9.-]+/g, ""));
  return isFinite(parsed) ? parsed : 0;
}

function quarterlySheetMetrics_(sheet, dateAliases, amountAliases, bounds) {
  if (!sheet || sheet.getLastRow() <= 1) {
    return { count: 0, value: 0, available: Boolean(sheet) };
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(normalizeHeader_);
  const dateIndex = findHeaderIndex_(headers, dateAliases);
  const amountIndex = findHeaderIndex_(headers, amountAliases);
  const archivedIndex = headers.indexOf(normalizeHeader_('Archived At'));

  if (dateIndex === -1 || amountIndex === -1) {
    return { count: 0, value: 0, available: true };
  }

  return values.slice(1).reduce(function(summary, row) {
    if (archivedIndex !== -1 && row[archivedIndex]) return summary;
    const date = metricDate_(row[dateIndex]);

    if (!date || date < bounds.start || date >= bounds.end) {
      return summary;
    }

    summary.count += 1;
    summary.value = roundCurrency_(summary.value + metricAmount_(row[amountIndex]));
    return summary;
  }, { count: 0, value: 0, available: true });
}

function findInvoiceSheet_() {
  const sheets = book("main").getSheets();
  return sheets.find(function(sheet) {
    const name = normalizeHeader_(sheet.getName());
    return name === "invoice" || name === "invoices";
  }) || null;
}

function quotationTrendMetrics_(sheet) {
  const emptyTrend = {
    available: Boolean(sheet),
    quarters: [],
    months: [],
    highestValueMonth: null,
    highestCountMonth: null
  };

  if (!sheet || sheet.getLastRow() <= 1) {
    return emptyTrend;
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(normalizeHeader_);
  const dateIndex = findHeaderIndex_(headers, ["Created At", "Quotation Date", "Date"]);
  const amountIndex = findHeaderIndex_(headers, ["Grand Total", "Total Amount", "Quotation Value"]);

  if (dateIndex === -1 || amountIndex === -1) {
    return emptyTrend;
  }

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const now = new Date();
  const currentQuarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
  const firstQuarterStart = new Date(currentQuarterStart.getFullYear(), currentQuarterStart.getMonth() - 21, 1);
  const firstMonthStart = new Date(now.getFullYear(), now.getMonth() - 11, 1);
  const quarterLookup = {};
  const monthLookup = {};
  const quarters = [];
  const months = [];

  for (let index = 0; index < 8; index++) {
    const start = new Date(firstQuarterStart.getFullYear(), firstQuarterStart.getMonth() + (index * 3), 1);
    const endMonth = start.getMonth() + 2;
    const key = start.getFullYear() + "-Q" + (Math.floor(start.getMonth() / 3) + 1);
    const item = {
      key: key,
      label: "(" + monthNames[start.getMonth()] + "-" + monthNames[endMonth] + ")-" + start.getFullYear(),
      count: 0,
      value: 0
    };
    quarterLookup[key] = item;
    quarters.push(item);
  }

  for (let index = 0; index < 12; index++) {
    const start = new Date(firstMonthStart.getFullYear(), firstMonthStart.getMonth() + index, 1);
    const key = start.getFullYear() + "-" + String(start.getMonth() + 1).padStart(2, "0");
    const item = {
      key: key,
      label: monthNames[start.getMonth()] + " " + start.getFullYear(),
      count: 0,
      value: 0
    };
    monthLookup[key] = item;
    months.push(item);
  }

  values.slice(1).forEach(function(row) {
    const date = metricDate_(row[dateIndex]);
    if (!date) return;
    const amount = metricAmount_(row[amountIndex]);
    const quarterKey = date.getFullYear() + "-Q" + (Math.floor(date.getMonth() / 3) + 1);
    const monthKey = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");

    if (quarterLookup[quarterKey]) {
      quarterLookup[quarterKey].count += 1;
      quarterLookup[quarterKey].value = roundCurrency_(quarterLookup[quarterKey].value + amount);
    }

    if (monthLookup[monthKey]) {
      monthLookup[monthKey].count += 1;
      monthLookup[monthKey].value = roundCurrency_(monthLookup[monthKey].value + amount);
    }
  });

  const activeMonths = months.filter(function(item) { return item.count > 0 || item.value > 0; });
  const highestValueMonth = activeMonths.reduce(function(best, item) {
    return !best || item.value > best.value ? item : best;
  }, null);
  const highestCountMonth = activeMonths.reduce(function(best, item) {
    return !best || item.count > best.count || (item.count === best.count && item.value > best.value) ? item : best;
  }, null);

  return {
    available: true,
    quarters: quarters,
    months: months,
    highestValueMonth: highestValueMonth,
    highestCountMonth: highestCountMonth
  };
}

function getDashboardMetrics(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return { success: false, message: auth.message };
    }

    const bounds = currentQuarterBounds_();
    const quotationSheet = getQuotationSheet_();
    const quotations = quarterlySheetMetrics_(
      quotationSheet,
      ["Created At", "Quotation Date", "Date"],
      ["Grand Total", "Total Amount", "Quotation Value"],
      bounds
    );
    const invoices = quarterlySheetMetrics_(
      findInvoiceSheet_(),
      ["Invoice Date", "Created At", "Date"],
      ["Grand Total", "Total Amount", "Invoice Value", "Invoice Amount", "Total"],
      bounds
    );

    return {
      success: true,
      quarterLabel: bounds.label,
      quotations: quotations,
      invoices: invoices,
      quotationTrend: quotationTrendMetrics_(quotationSheet)
    };
  }
  catch (e) {
    console.error(e);
    return {
      success: false,
      message: "Unable to load dashboard metrics."
    };
  }
}

function prepareQuotationData_(obj) {
  obj = obj || {};
  const validity = normalizeQuotationValidity_(obj.validity);
  const paymentTerms = normalizeQuotationPaymentTerms_(obj.paymentTerms);
  const customerName = String(obj.customerName || "").trim();
  const rawItems = Array.isArray(obj.items) ? obj.items : [];
  for (let rawIndex = 0; rawIndex < rawItems.length; rawIndex++) {
    const rawItem = rawItems[rawIndex];
    const rawItemDiscount = Number(rawItem.discountType === 'amount' ? rawItem.discountValue || 0 : rawItem.discountPercent || 0);
    if (!isFinite(rawItemDiscount) || rawItemDiscount < 0 || rawItemDiscount > (rawItem.discountType === "amount" ? roundCurrency_(Number(rawItem.quantity)*Number(rawItem.unitPrice)) : 100)) {
      return { success: false, message: "Item " + (rawIndex + 1) + ": Discount must be between zero and the line amount (Rs) or 100 (%)." };
    }
  }
  const items = normalizeQuotationItems_(obj.items, obj.type);
  const overallDiscount = normalizeDiscountPercent_(obj.discountPercent);
  const hasIndividualDiscounts = items.some(function(item) { return Number(item.discountAmount || 0) > 0; });

  if (overallDiscount > 0 && hasIndividualDiscounts) {
    return { success: false, message: "Use either the overall discount or individual item discounts, not both." };
  }

  if (!validity) return { success: false, message: "Select quotation validity: 7, 15 or 30 Days." };
  if (!paymentTerms) return { success: false, message: "Select one of the available payment terms." };
  if (!customerName) return { success: false, message: "Customer Name is required." };
  if (!items.length) return { success: false, message: "At least one quotation item is required." };

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item.quotationType) return { success: false, message: "Item " + (i + 1) + ": Quotation type is required." };
    if (!item.description) return { success: false, message: "Item " + (i + 1) + ": Description is required." };
    if (!item.scope) return { success: false, message: "Item " + (i + 1) + ": Scope is required." };
    if (!item.quantity || item.quantity <= 0) return { success: false, message: "Item " + (i + 1) + ": Quantity must be greater than zero." };
    if (!item.unitType) return { success: false, message: "Item " + (i + 1) + ": Select unit type Nos, Pcs or Set." };
    if (!item.unitPrice || item.unitPrice <= 0) return { success: false, message: "Item " + (i + 1) + ": Unit price must be greater than zero." };
  }

  const itemTypes = items.map(function(item) { return item.quotationType; });
  const type = normalizeQuotationType_(itemTypes);
  if (!type) return { success: false, message: "Select a valid quotation type for each item." };

  const charges = normalizeQuotationCharges_(obj.charges);
  return {
    success: true,
    type: type,
    validity: validity,
    paymentTerms: paymentTerms,
    customerName: customerName,
    items: items,
    charges: charges,
    totals: calculateQuotationTotals_(items, overallDiscount, charges, obj.roundOffEnabled === true),
    notes: String(obj.notes || "").trim()
  };
}

function quotationRowValues_(obj, prepared, metadata) {
  metadata = metadata || {};
  return {
    quotation_no: metadata.quotationNo,
    created_at: metadata.createdAt,
    created_by: metadata.createdBy,
    quotation_type: prepared.type,
    quotation_validity: prepared.validity,
    payment_terms: prepared.paymentTerms,
    customer_name: prepared.customerName,
    customer_id: String(obj.customerId || "").trim(),
    customer_phone: String(obj.customerPhone || "").trim(),
    customer_email: String(obj.customerEmail || "").trim(),
    customer_alt_phone: String(obj.customerAltPhone || "").trim(),
    customer_alt_email: String(obj.customerAltEmail || "").trim(),
    customer_address: String(obj.customerAddress || "").trim(),
    customer_contact_person: String(obj.customerContactPerson || "").trim(),
    customer_gstin: String(obj.customerGstin || "").trim(),
    customer_billing_address: String(obj.customerBillingAddress || "").trim(),
    customer_service_address: String(obj.customerServiceAddress || "").trim(),
    customer_spoc_name: String(obj.customerSpocName || "").trim(),
    customer_spoc_email: String(obj.customerSpocEmail || obj.customerEmail || "").trim(),
    customer_spoc_phone: String(obj.customerSpocPhone || "").trim(),
    customer_alternate_spoc_name: String(obj.customerAlternateSpocName || "").trim(),
    customer_alternate_spoc_email: String(obj.customerAlternateSpocEmail || "").trim(),
    customer_alternate_spoc_phone: String(obj.customerAlternateSpocPhone || obj.customerAltPhone || "").trim(),
    item_count: prepared.items.length,
    items_json: JSON.stringify(prepared.items),
    charges_json: JSON.stringify(prepared.charges),
    sub_total: prepared.totals.subTotal,
    standard_charges_total: prepared.totals.standardChargesTotal,
    discount_percent: prepared.totals.discountPercent,
    discount_amount: prepared.totals.discountAmount,
    gst_percent: prepared.totals.gstPercent,
    gst_amount: prepared.totals.gstAmount,
    round_off_enabled: prepared.totals.roundOffEnabled, round_off: prepared.totals.roundOff,
    grand_total: prepared.totals.grandTotal,
    notes: prepared.notes,
    status: metadata.status || "Generated",
    srf_no: metadata.srfNo || "",
    srf_created_at: metadata.srfCreatedAt || ""
  };
}

function getQuotationAuditSheet_() {
  const sheet = getOrCreateSheet_(QUOTATION_AUDIT_SHEET_NAME, QUOTATION_AUDIT_HEADERS);
  syncHeaderColumns_(sheet, QUOTATION_AUDIT_HEADERS);
  return sheet;
}

function appendQuotationAudit_(quotationNo, action, user, details) {
  getQuotationAuditSheet_().appendRow([
    randomUUID(),
    quotationNo,
    action,
    new Date(),
    user,
    JSON.stringify(details || {})
  ]);
}

function safeAppendQuotationAudit_(quotationNo, action, user, details) {
  try {
    appendQuotationAudit_(quotationNo, action, user, details);
  }
  catch (e) {
    console.error("Quotation audit failed: " + e);
  }
}

function quotationAuditChanges_(before, after) {
  const fields = [
    ["Quotation Type", "type"], ["Validity", "validity"], ["Payment Terms", "paymentTerms"],
    ["Customer", "customerName"], ["Customer Phone", "customerPhone"], ["Customer Email", "customerEmail"],
    ["Customer Address", "customerAddress"], ["Discount Percent", "discountPercent"],
    ["Round Off", "roundOffEnabled"], ["Charges", "charges"], ["Notes", "notes"], ["Grand Total", "grandTotal"]
  ];
  const fieldChanges = fields.map(function(field) {
    const fromValue = before[field[1]];
    const toValue = after[field[1]];
    return JSON.stringify(fromValue || "") === JSON.stringify(toValue || "")
      ? null
      : { field: field[0], from: fromValue || "", to: toValue || "" };
  }).filter(Boolean);
  const beforeItems = before.items || [];
  const afterItems = after.items || [];
  const itemChanges = [];
  const itemFields = ["quotationType", "description", "instrumentRemarks", "scope", "rangeModel", "quantity", "unitPrice", "discountPercent", "discountType", "discountValue", "remarks"];

  for (let i = 0; i < Math.max(beforeItems.length, afterItems.length); i++) {
    if (!beforeItems[i]) {
      itemChanges.push({ item: i + 1, action: "Added", after: afterItems[i] });
      continue;
    }
    if (!afterItems[i]) {
      itemChanges.push({ item: i + 1, action: "Removed", before: beforeItems[i] });
      continue;
    }
    const changes = itemFields.map(function(field) {
      return String(beforeItems[i][field] || "") === String(afterItems[i][field] || "")
        ? null
        : { field: field, from: beforeItems[i][field] || "", to: afterItems[i][field] || "" };
    }).filter(Boolean);
    if (changes.length) itemChanges.push({ item: i + 1, action: "Modified", changes: changes });
  }

  return { fields: fieldChanges, items: itemChanges };
}

function findQuotationRow_(quotationNo) {
  const sheet = getQuotationSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return null;
  const headers = values[0].map(normalizeHeader_);
  const quotationNoIndex = headers.indexOf(normalizeHeader_("Quotation No"));
  for (let i = 1; i < values.length; i++) {
    if (valueAt_(values[i], quotationNoIndex) === quotationNo) {
      return { sheet: sheet, headers: headers, displayHeaders: values[0], row: values[i], rowNumber: i + 1, record: mapQuotationRow_(headers, values[i]) };
    }
  }
  return null;
}

function createQuotation(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!hasFullModuleAccess_(auth.session)) return { success: false, message: "Full module access required." };

    const prepared = prepareQuotationData_(obj);
    if (!prepared.success) return prepared;
    const srfNumbers = String(obj && obj.srfNo || "").split(",").map(function(no) { return no.trim(); }).filter(Boolean);
    if (new Set(srfNumbers).size !== srfNumbers.length) return { success: false, message: "Select each SRF only once." };
    const sourceSrfs = [];
    if (srfNumbers.length) {
      const srfSheet = getSrfSheet_();
      const values = srfSheet.getDataRange().getValues();
      const headers = values[0].map(normalizeHeader_);
      const quotationValues = getQuotationSheet_().getDataRange().getValues();
      const quotationHeaders = quotationValues[0].map(normalizeHeader_);
      for (const srfNo of srfNumbers) {
        const matches = values.map(function(row, index) { return index > 0 && String(valueAt_(row, headers.indexOf("srf_no"))).trim() === srfNo ? index : -1; }).filter(function(index) { return index > 0; });
        if (matches.length !== 1) return { success: false, message: "SRF " + srfNo + " was not found uniquely. Please refresh the selection." };
        const record = mapSrfRow_(headers, values[matches[0]]);
        const alreadyLinked = quotationValues.slice(1).some(function(row) {
          return String(valueAt_(row, quotationHeaders.indexOf("srf_no")) || "").split(",").some(function(no) { return no.trim() === srfNo; });
        });
        if (record.quotationNo || alreadyLinked) return { success: false, message: "SRF " + srfNo + " is already linked to a quotation. Please select another SRF." };
        sourceSrfs.push({ record: record, row: matches[0] + 1 });
      }
      if (!invoiceSameCustomer_(sourceSrfs.map(function(source) { return source.record; }).concat([{customerId: obj.customerId, customerName: prepared.customerName}]))) return { success: false, message: "All selected SRFs and the quotation must belong to the same customer." };
    }
    let quotationNo;
    let headerInfo;
    let row;

    {
      const sheet = getQuotationSheet_();
      quotationNo = generateQuotationNumber_(sheet, prepared.type);
      headerInfo = getHeaderInfo_(sheet);
      row = buildSrfRow_(headerInfo.displayHeaders, quotationRowValues_(obj, prepared, {
        quotationNo: quotationNo,
        createdAt: new Date(),
        createdBy: auth.session.email,
        status: sourceSrfs.length ? "SRF Generated" : "Generated",
        srfNo: srfNumbers.join(", "),
        srfCreatedAt: sourceSrfs.length ? sourceSrfs[0].record.createdAt : ""
      }));
      sheet.appendRow(row);
      if (sourceSrfs.length) {
        const srfSheet = getSrfSheet_();
        const srfHeaders = getHeaderInfo_(srfSheet).normalizedHeaders;
        sourceSrfs.forEach(function(source) { srfSheet.getRange(source.row, srfHeaders.indexOf("quotation_no") + 1).setValue(quotationNo); });
      }
    }

    const record = mapQuotationRow_(headerInfo.normalizedHeaders, row);
    safeSyncQuotationInstrumentCatalog_(prepared.items, auth.session.email);
    safeAppendQuotationAudit_(quotationNo, "Created", auth.session.email, { quotation: record });
    return { success: true, record: record, instruments: getQuotationInstrumentCatalog_() };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to create quotation" };
  }
}

function updateQuotation(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!hasFullModuleAccess_(auth.session)) return { success: false, message: "Full module access required." };
    const quotationNo = String(obj && obj.quotationNo || "").trim();
    const existing = findQuotationRow_(quotationNo);
    if (!existing) return { success: false, message: "Quotation not found." };
    const prepared = prepareQuotationData_(obj);
    if (!prepared.success) return prepared;
    const row = buildSrfRow_(existing.displayHeaders, quotationRowValues_(obj, prepared, {
      quotationNo: quotationNo,
      createdAt: existing.row[existing.headers.indexOf(normalizeHeader_("Created At"))],
      createdBy: existing.record.createdBy,
      status: existing.record.status,
      srfNo: existing.record.srfNo,
      srfCreatedAt: existing.row[existing.headers.indexOf(normalizeHeader_("SRF Created At"))]
    }));
    existing.sheet.getRange(existing.rowNumber, 1, 1, row.length).setValues([row]);
    const record = mapQuotationRow_(existing.headers, row);
    safeSyncQuotationInstrumentCatalog_(prepared.items, auth.session.email);
    safeAppendQuotationAudit_(quotationNo, "Updated", auth.session.email, quotationAuditChanges_(existing.record, record));
    return { success: true, record: record, instruments: getQuotationInstrumentCatalog_() };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to update quotation." };
  }
}

function logQuotationAction(quotationNo, action, details, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    quotationNo = String(quotationNo || "").trim();
    if (!quotationNo || !findQuotationRow_(quotationNo)) return { success: false, message: "Quotation not found." };
    const allowedActions = ["Edit Opened"];
    if (allowedActions.indexOf(action) === -1) return { success: false, message: "Invalid audit action." };
    appendQuotationAudit_(quotationNo, action, auth.session.email, details || {});
    return { success: true };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to save audit action." };
  }
}

function getQuotationAuditLog(quotationNo, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message, records: [] };
    quotationNo = String(quotationNo || "").trim();
    const sheet = getQuotationAuditSheet_();
    if (sheet.getLastRow() <= 1) return { success: true, records: [] };
    const values = sheet.getDataRange().getValues();
    const headers = values[0].map(normalizeHeader_);
    function index(name) { return headers.indexOf(normalizeHeader_(name)); }
    const records = values.slice(1).filter(function(row) {
      return valueAt_(row, index("Quotation No")) === quotationNo;
    }).map(function(row) {
      let details = {};
      try { details = JSON.parse(valueAt_(row, index("Details JSON")) || "{}"); } catch (e) { details = {}; }
      return {
        auditId: valueAt_(row, index("Audit ID")),
        quotationNo: quotationNo,
        action: valueAt_(row, index("Action")),
        actionAt: toIsoString_(row[index("Action At")]),
        actionBy: valueAt_(row, index("Action By")),
        details: details
      };
    }).reverse();
    return { success: true, records: records };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load quotation audit logs.", records: [] };
  }
}

function isValidEmailAddress_(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function quotationEmailSettings_() {
  const settings = process.env;
  return {
    from: normalizeEmail_(settings.QUOTATION_EMAIL_FROM || "blrcalibration@gmail.com"),
    senderName: String(settings.QUOTATION_EMAIL_SENDER_NAME || COMPANY_NAME || APP_NAME).trim(),
    replyTo: normalizeEmail_(settings.QUOTATION_EMAIL_REPLY_TO || ""),
    defaultCc: "",
    oauthClientId: String(settings.GMAIL_OAUTH_CLIENT_ID || "").trim(),
    oauthClientSecret: String(settings.GMAIL_OAUTH_CLIENT_SECRET || "").trim(),
    oauthRefreshToken: String(settings.GMAIL_OAUTH_REFRESH_TOKEN || "").trim()
  };
}

function quotationEmailList_(value) {
  return String(value || "")
    .split(/[;,]/)
    .map(normalizeEmail_)
    .filter(function(email, index, list) { return email && list.indexOf(email) === index; });
}

function escapeEmailHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function quotationEmailHtmlBody_(message) {
  const boldSignatureLines = [
    "Vinay BC",
    "9739040484 / 8904522123 / 080 4989 2288"
  ];
  const content = String(message || "")
    .split(/\r?\n/)
    .map(function(line) {
      const escapedLine = escapeEmailHtml_(line).replace(
        /https:\/\/www\.blrts\.live\//g,
        '<a href="https://www.blrts.live/">https://www.blrts.live/</a>'
      );
      return boldSignatureLines.indexOf(line.trim()) === -1 ? escapedLine : "<strong>" + escapedLine + "</strong>";
    })
    .join("<br>");
  return '<div style="font-family:Arial,sans-serif;line-height:1.55;color:#20244a">' + content + "</div>";
}

function quotationGmailOAuthReadiness_(settings) {
  const missing = [];
  if (!settings.from) missing.push("QUOTATION_EMAIL_FROM");
  if (!settings.oauthClientId) missing.push("GMAIL_OAUTH_CLIENT_ID");
  if (!settings.oauthClientSecret) missing.push("GMAIL_OAUTH_CLIENT_SECRET");
  if (!settings.oauthRefreshToken) missing.push("GMAIL_OAUTH_REFRESH_TOKEN");
  return {
    canSend: missing.length === 0,
    senderEmail: settings.from,
    message: missing.length ? "Missing email configuration: " + missing.join(", ") + "." : ""
  };
}



function quotationEmailHistory_(quotationNo) {
  const sheet = getQuotationAuditSheet_();
  if (sheet.getLastRow() <= 1) return [];
  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(normalizeHeader_);
  function index(name) { return headers.indexOf(normalizeHeader_(name)); }
  return values.slice(1).filter(function(row) {
    return valueAt_(row, index("Quotation No")) === quotationNo && valueAt_(row, index("Action")) === "Approved & Emailed";
  }).map(function(row) {
    let details = {};
    try { details = JSON.parse(valueAt_(row, index("Details JSON")) || "{}"); } catch (e) { details = {}; }
    return {
      sentAt: toIsoString_(row[index("Action At")]),
      sentBy: valueAt_(row, index("Action By")),
      from: String(details.from || details.senderEmail || "").trim(),
      to: String(details.to || "").trim(),
      cc: String(details.cc || "").trim(),
      subject: String(details.subject || "").trim(),
      attachmentName: String(details.attachmentName || "").trim()
    };
  }).reverse();
}

function getQuotationEmailConfiguration(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!isAdminRole_(auth.session)) return { success: false, message: "Only Admin role users can approve and send email to customers." };
    const settings = quotationEmailSettings_();
    const sender = quotationGmailOAuthReadiness_(settings);
    return {
      success: true,
      canSend: sender.canSend,
      loggedInEmail: auth.session.email,
      senderEmail: sender.senderEmail,
      senderMethod: "gmail_oauth",
      senderMessage: sender.message || "",
      senderName: settings.senderName,
      replyTo: settings.replyTo,
      defaultCc: settings.defaultCc
    };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load email configuration." };
  }
}

function getQuotationEmailHistory(quotationNo, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message, count: 0, records: [] };
    if (!isAdminRole_(auth.session)) return { success: false, message: "Only Admin role users can review quotation email history.", count: 0, records: [] };
    quotationNo = String(quotationNo || "").trim();
    if (!quotationNo || !findQuotationRow_(quotationNo)) return { success: false, message: "Quotation not found.", count: 0, records: [] };
    const records = quotationEmailHistory_(quotationNo);
    return { success: true, count: records.length, records: records };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load quotation email history.", count: 0, records: [] };
  }
}

async function approveAndEmailQuotation(payload, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);
    if (!auth.ok) return { success: false, message: auth.message };
    if (!isAdminRole_(auth.session)) return { success: false, message: "Only Admin role users can approve and send email to customers." };

    payload = payload || {};
    const settings = quotationEmailSettings_();
    const sender = quotationGmailOAuthReadiness_(settings);
    if (!sender.canSend) return { success: false, message: sender.message || "The quotation sender is unavailable." };
    if (normalizeEmail_(payload.confirmedSenderEmail) !== sender.senderEmail) {
      return { success: false, message: "Confirm the displayed sender email before sending." };
    }
    const quotationNo = String(payload.quotationNo || "").trim();
    const existing = findQuotationRow_(quotationNo);
    if (!existing) return { success: false, message: "Quotation not found." };

    const to = normalizeEmail_(payload.to);
    const ccList = quotationEmailList_(payload.cc);
    const subject = String(payload.subject || "").trim();
    const message = String(payload.message || "").trim();
    let pdfBase64 = String(payload.pdfBase64 || "").replace(/^data:application\/pdf;base64,/, "");

    if (!isValidEmailAddress_(to)) return { success: false, message: "Enter a valid customer email address." };
    if (ccList.some(function(email) { return !isValidEmailAddress_(email); })) return { success: false, message: "One or more CC email addresses are invalid." };
    if (!subject) return { success: false, message: "Email subject is required." };
    if (!message) return { success: false, message: "Email message is required." };
    if (!pdfBase64) return { success: false, message: "Quotation PDF is required." };
    if (pdfBase64.length > 20000000) return { success: false, message: "Quotation PDF is too large to email." };

    let pdfBytes;
    try {
      pdfBytes = Buffer.from(pdfBase64, "base64");
    }
    catch (decodeError) {
      return { success: false, message: "Quotation PDF data is invalid." };
    }
    if (!pdfBytes.length || pdfBytes.length > 15000000) return { success: false, message: "Quotation PDF is too large to email." };

    const safeQuotationNo = quotationNo.replace(/[^A-Za-z0-9_-]+/g, "-");
    const attachmentName = "Quotation-" + safeQuotationNo + ".pdf";
    const emailResult = await sendQuotation(settings, {
      from: sender.senderEmail,
      to: to,
      cc: ccList.join(","),
      subject: subject,
      body: message,
      htmlBody: quotationEmailHtmlBody_(message),
      pdfBase64: pdfBase64,
      attachmentName: attachmentName,
      senderName: settings.senderName,
      replyTo: settings.replyTo || sender.senderEmail
    });
    if (!emailResult.success) return emailResult;

    const statusIndex = existing.headers.indexOf(normalizeHeader_("Status"));
    if (statusIndex !== -1) existing.sheet.getRange(existing.rowNumber, statusIndex + 1).setValue("Approved & Emailed");
    const record = findQuotationRow_(quotationNo).record;
    safeAppendQuotationAudit_(quotationNo, "Approved & Emailed", auth.session.email, {
      from: sender.senderEmail,
      to: to,
      cc: ccList.join(", "),
      subject: subject,
      attachmentName: attachmentName,
      gmailMessageId: emailResult.messageId,
      gmailThreadId: emailResult.threadId,
      previousStatus: existing.record.status,
      status: "Approved & Emailed"
    });
    const emailCount = quotationEmailHistory_(quotationNo).length;
    return { success: true, message: "Quotation emailed from " + sender.senderEmail + " to " + to + ".", record: record, emailCount: emailCount };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to approve and email the quotation." };
  }
}

function findSrfRecordByNo_(srfNo) {
  const sheet = getSrfSheet_();

  if (sheet.getLastRow() <= 1) {
    return null;
  }

  const values = sheet
    .getDataRange()
    .getValues();
  const headers = values[0].map(normalizeHeader_);
  const srfNoIndex = headers.indexOf(normalizeHeader_("SRF No"));

  for (let i = 1; i < values.length; i++) {
    if (valueAt_(values[i], srfNoIndex) === srfNo) {
      return mapSrfRow_(headers, values[i]);
    }
  }

  return null;
}

function getSRFByNo(srfNo, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    const record = findSrfRecordByNo_(String(srfNo || "").trim());

    if (!record) {
      return {
        success: false,
        message: "SRF not found."
      };
    }

    return {
      success: true,
      record: record
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to load SRF."
    };
  }
}

function buildSrfPayloadFromQuotation_(quotation, email) {
  const devices = [];
  const items = normalizeQuotationItems_(quotation.items);
  const groupedService = items.some(function(item) { return item.serviceAt === 'Onsite'; }) && items.every(function(item) { return ['Lab', 'Onsite'].indexOf(item.serviceAt) !== -1; });

  items.forEach(function(item, index) {
    const requestedQuantity = Math.round(Number(item.quantity || 1));
    const quantity = isNaN(requestedQuantity) ? 1 : Math.max(requestedQuantity, 1);

    for (let i = 0; i < (groupedService ? 1 : quantity); i++) {
      devices.push({
        quotationItemIndex: index,
        quotationGrouped: groupedService && quantity > 1,
        nomenclature: [item.description, item.instrumentRemarks].filter(Boolean).join(" ") || "Quotation item " + (index + 1),
        make: "",
        model: item.rangeModel || "",
        serialNo: "",
        idNo: "",
        range: item.rangeModel || "",
        scope: normalizeSrfScope_(item.scope),
        serviceAt: item.serviceAt || "",
        quantity: groupedService ? quantity : 1,
        remarks: item.remarks || "",
        accessories: ""
      });
    }
  });

  if (!devices.length) {
    devices.push({
      nomenclature: "",
      make: "",
      model: "",
      serialNo: "",
      idNo: "",
      range: ""
    });
  }

  return {
    quotationNo: quotation.quotationNo,
    type: "Service Request Form",
    customerName: quotation.customerName,
    customerId: quotation.customerId,
    customerPhone: quotation.customerPhone,
    customerEmail: quotation.customerEmail,
    customerAltPhone: quotation.customerAltPhone,
    customerAltEmail: quotation.customerAltEmail,
    customerAddress: quotation.customerAddress,
    dcReferenceNo: "",
    customerSpocName: quotation.customerSpocName,
    customerSpocEmail: quotation.customerSpocEmail,
    customerSpocPhone: quotation.customerSpocPhone,
    customerAlternateSpocName: quotation.customerAlternateSpocName,
    customerAlternateSpocEmail: quotation.customerAlternateSpocEmail,
    customerAlternateSpocPhone: quotation.customerAlternateSpocPhone,
    devices: devices,
    accessories: "",
    specificInstructions: quotation.notes || "",
    calibrationAdjustments: "",
    calibrationDueFrequency: "",
    conformityRequired: "",
    conformityAcceptanceCriteria: "",
    decisionRuleManual: false,
    decisionRuleUncertainty: false,
    decisionRuleCustomerRequirement: false,
    decisionRuleOther: "",
    decisionRulePassText: "",
    decisionRuleFailText: "",
    capacityNablScope: "",
    capacityNoSpecify: "",
    reviewedAcceptedBy: "",
    receiptCondition: "",
    probableCompletionDate: ""
  };
}

function generateSRFFromQuotation(quotationNo, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!hasFullModuleAccess_(auth.session)) {
      return {
        success: false,
        message: "Full module access required."
      };
    }

    quotationNo = String(quotationNo || "").trim();

    if (!quotationNo) {
      return {
        success: false,
        message: "Quotation number missing."
      };
    }

    const quotationSheet = getQuotationSheet_();
    const quoteValues = quotationSheet
      .getDataRange()
      .getValues();
    const quoteHeaders = quoteValues[0].map(normalizeHeader_);
    const quoteNoIndex = quoteHeaders.indexOf(normalizeHeader_("Quotation No"));
    let quotation = null;

    if (quoteNoIndex === -1) {
      return {
        success: false,
        message: "Quotation number column missing."
      };
    }

    for (let i = 1; i < quoteValues.length; i++) {
      if (valueAt_(quoteValues[i], quoteNoIndex) === quotationNo) {
        quotation = mapQuotationRow_(quoteHeaders, quoteValues[i]);
        break;
      }
    }

    if (!quotation) {
      return {
        success: false,
        message: "Quotation not found."
      };
    }

    if (quotation.srfNo) {
      const existingSrfs = String(quotation.srfNo).split(",").map(function(no) {
        return findSrfRecordByNo_(no.trim());
      }).filter(Boolean);

      if (existingSrfs.length) {
        return {
          success: true,
          record: existingSrfs[0],
          records: existingSrfs,
          quotation: quotation,
          alreadyGenerated: true
        };
      }
    }

    const srfPayload = buildSrfPayloadFromQuotation_(quotation, auth.session.email);

    return {
      success: true,
      record: srfPayload,
      quotation: quotation,
      alreadyGenerated: false,
      draftOnly: true
    };
  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to generate SRF from quotation."
    };
  }
}

function updateQuotationSrfLink_(quotationNo, srfNo) {
  quotationNo = String(quotationNo || "").trim();
  srfNo = String(srfNo || "").trim();

  if (!quotationNo || !srfNo) {
    return;
  }

  const quotationSheet = getQuotationSheet_();
  const quoteValues = quotationSheet
    .getDataRange()
    .getValues();

  if (!quoteValues.length) {
    return;
  }

  const quoteHeaders = quoteValues[0].map(normalizeHeader_);
  const quoteNoIndex = quoteHeaders.indexOf(normalizeHeader_("Quotation No"));
  const quoteSrfNoIndex = quoteHeaders.indexOf(normalizeHeader_("SRF No"));
  const quoteSrfCreatedAtIndex = quoteHeaders.indexOf(normalizeHeader_("SRF Created At"));
  const quoteStatusIndex = quoteHeaders.indexOf(normalizeHeader_("Status"));

  if (quoteNoIndex === -1) {
    return;
  }

  for (let i = 1; i < quoteValues.length; i++) {
    if (String(valueAt_(quoteValues[i], quoteNoIndex) || "").trim() !== quotationNo) {
      continue;
    }

    const rowNumber = i + 1;

    if (quoteSrfNoIndex !== -1) {
      const linkedNumbers = String(valueAt_(quoteValues[i], quoteSrfNoIndex) || "").split(",")
        .concat(srfNo.split(",")).map(function(no) { return no.trim(); }).filter(Boolean);
      quotationSheet.getRange(rowNumber, quoteSrfNoIndex + 1)
        .setValue(Array.from(new Set(linkedNumbers)).join(", "));
    }

    if (quoteSrfCreatedAtIndex !== -1) {
      quotationSheet
        .getRange(rowNumber, quoteSrfCreatedAtIndex + 1)
        .setValue(new Date());
    }

    if (quoteStatusIndex !== -1) {
      quotationSheet
        .getRange(rowNumber, quoteStatusIndex + 1)
        .setValue("SRF Generated");
    }

    return;
  }
}

function createSRF(obj, sessionToken) {
  return saveSrf_(obj, sessionToken);
}

function saveSrf_(obj, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {
        success: false,
        message: auth.message
      };
    }

    if (!["TM", "QM", "Custom"].includes(obj.reviewedAcceptedByRole)) {
      return { success: false, message: "Select TM, QM or Custom for the reviewer." };
    }
    if (obj.reviewedAcceptedByRole === "TM") obj.reviewedAcceptedBy = "Vinay BC";
    if (obj.reviewedAcceptedByRole === "QM") obj.reviewedAcceptedBy = "Chitra P";
    if (obj.calibrationDueFrequency === "Custom" && !String(obj.calibrationDueFrequencyCustom || "").trim()) {
      return { success: false, message: "Enter the custom calibration frequency." };
    }
    const devices = normalizeDevices_(obj.devices);
    const requiredFields = [
      ["customerName", "Customer Name"]
    ];

    for (let i = 0; i < requiredFields.length; i++) {
      const key = requiredFields[i][0];
      const label = requiredFields[i][1];

      if (!String(obj[key] || "").trim()) {
        return {
          success: false,
          message: label + " is required."
        };
      }
    }

    if (obj.conformityRequired !== "Yes") {
      obj.decisionRuleMode = obj.decisionRulePassText = obj.decisionRuleFailText = "";
    }
    if (obj.decisionRuleMode === "Standard" &&
        (["Pass/Fail", "Within-acceptance-limt/Out-of-acceptance-limit"].indexOf(obj.decisionRulePassText) === -1 || obj.decisionRuleFailText)) {
      return { success: false, message: "Select only one decision rule." };
    }
    if (obj.decisionRuleMode === "Custom") obj.decisionRuleFailText = "";
    const checklistRequiredFields = [
      ["accessories", "Accessories and others"],
      ["specificInstructions", "Specific Instruction"],
      ["calibrationAdjustments", "Calibration adjustments"],
      ["calibrationDueFrequency", "Calibration due date/frequency"],
      ["conformityRequired", "Statement of Conformity Requirements"],
      ["capacityNablScope", "Capacity of calibration as per NABL scope"],
      ["reviewedAcceptedBy", "Reviewed & accepted by"],
      ["receiptCondition", "Condition of the Item on receipt"],
      ["probableCompletionDate", "Probable date of completion"]
    ];

    if (obj.conformityRequired === "Yes" && !String(obj.decisionRulePassText || "").trim()) {
      return { success: false, message: "5.5.1 Decision Rule to be mentioned in Coc is required." };
    }
    for (let i = 0; i < checklistRequiredFields.length; i++) {
      const key = checklistRequiredFields[i][0];
      const label = checklistRequiredFields[i][1];

      if (!String(obj[key] || "").trim()) {
        return {
          success: false,
          message: label + " is required."
        };
      }
    }

    if (["Yes", "No"].indexOf(obj.conformityRequired) === -1) {
      return { success: false, message: "Select Yes or No for Statement of Conformity Requirements." };
    }
    obj.conformityAcceptanceCriteria = obj.conformityRequired;
    if (obj.conformityRequired !== "Yes") {
      obj.decisionRuleManual = obj.decisionRuleUncertainty = obj.decisionRuleCustomerRequirement = false;
      obj.decisionRuleOther = "";
    }

    if (
      obj.conformityAcceptanceCriteria === "Yes" &&
      [obj.decisionRuleManual, obj.decisionRuleUncertainty, obj.decisionRuleCustomerRequirement, String(obj.decisionRuleOther || "").trim()].filter(Boolean).length !== 1
    ) {
      return {
        success: false,
        message: "Select exactly one acceptance criterion, including text when Custom is selected."
      };
    }

    if (["Yes", "No"].indexOf(obj.capacityNablScope) === -1) {
      return { success: false, message: "Select Yes or No for capacity as per NABL scope." };
    }
    if (obj.capacityNablScope === "Yes") obj.capacityNoSpecify = "";
    if (String(obj.capacityNablScope || "").trim() === "No" && !String(obj.capacityNoSpecify || "").trim()) {
      return {
        success: false,
        message: "Specify details when NABL scope capacity is No."
      };
    }

    if (obj.reportingSameAsCustomer === false && !String(obj.reportingAddress || "").trim()) {
      return { success: false, message: "Reporting address is required." };
    }
    if (!devices.length) {
      return {
        success: false,
        message: "At least one device is required."
      };
    }

    for (let d = 0; d < devices.length; d++) {
      const device = devices[d];
      if (!device.scope || ["Lab", "Onsite"].indexOf(device.serviceAt) === -1) {
        return { success: false, message: "Device " + (d + 1) + ": select Scope and Service at." };
      }
      const deviceFields = device.serviceAt === "Onsite"
        ? [["nomenclature", "Instrument name"]]
        : [
          ["nomenclature", "Nomenclature"],
          ["make", "Make"],
          ["model", "Model"],
          ["serialNo", "Serial No"],
          ["idNo", "ID No"],
          ["range", "Range"]
        ];

      for (let i = 0; i < deviceFields.length; i++) {
        const key = deviceFields[i][0];
        const label = deviceFields[i][1];

        if (!String(device[key] || "").trim()) {
          return {
            success: false,
            message: "Device " + (d + 1) + ": " + label + " is required."
          };
        }
      }
    }

    const sheet = getSrfSheet_();
    const headerInfo = getHeaderInfo_(sheet);
    const values = sheet.getDataRange().getValues();
    const noIndex = headerInfo.normalizedHeaders.indexOf(normalizeHeader_("SRF No"));
    const existingIndex = obj.srfNo ? values.findIndex(function(row, index) { return index > 0 && String(row[noIndex]) === obj.srfNo; }) : -1;
    if (obj.srfNo && existingIndex < 1) return { success: false, message: "SRF not found. Refresh the list." };
    const existing = existingIndex > 0 ? mapSrfRow_(headerInfo.normalizedHeaders, values[existingIndex]) : null;
    // Preserve report links through SRF edits and reject removing a device with saved raw data.
    devices.forEach((device)=>{
      if(!device.reportDeviceId) device.reportDeviceId=randomUUID();
    });
    if(new Set(devices.map(device=>device.reportDeviceId)).size!==devices.length) return {success:false,message:'Duplicate device identity. Refresh the SRF and try again.'};
    if(existing) {
      const saved=reportRawRows_().filter(record=>record.srfRow===existingIndex+1);
      if(saved.some(record=>!devices.some(device=>device.reportDeviceId===record.deviceId && Number(device.quantity || 1)>=record.unit))) return {success:false,message:'A device or quantity has saved report raw data and cannot be removed from this SRF.'};
    }
    if (existing && String(obj.quotationNo || "") !== existing.quotationNo) return { success: false, message: "The linked quotation cannot be changed." };
    const groups = [];
    ["Lab", "Onsite"].forEach(function(serviceAt) {
      ["NABL", "Non-NABL"].forEach(function(scope) {
        const groupedDevices = devices.filter(function(device) { return device.serviceAt === serviceAt && device.scope === scope; });
        if (groupedDevices.length) groups.push({ serviceAt: serviceAt, scope: scope, devices: groupedDevices });
      });
    });
    if (existing && groups.length !== 1) return { success: false, message: "An existing SRF must contain one service and scope combination." };
    if (existing) {
      const existingDevice = normalizeDevices_(existing.devices)[0] || {};
      if (groups[0].serviceAt !== existingDevice.serviceAt || groups[0].scope !== existing.type) {
        return { success: false, message: "Service at and scope cannot be changed after the SRF number is assigned." };
      }
    }
    if (!existing && obj.quotationNo) {
      const linked = values.slice(1).map(function(row) { return mapSrfRow_(headerInfo.normalizedHeaders, row); }).filter(function(record) { return record.quotationNo === obj.quotationNo; });
      if (linked.length) return { success: false, message: "SRFs already exist for this quotation. Refresh the SRF list and edit the existing records." };
    }
    const records = [];
    const rows = groups.map(function(group, index) {
      const scopedDevices = group.devices;
      const srfNo = existing ? existing.srfNo : generateSrfNumber_(sheet, group.serviceAt, group.scope);
      const row = buildSrfRow_(headerInfo.displayHeaders, {
        srf_no: srfNo,
        quotation_no: String(obj.quotationNo || "").trim(),
        srf_type: group.scope,
        created_at: existing ? values[existingIndex][headerInfo.normalizedHeaders.indexOf("created_at")] : new Date(),
        created_by: existing ? existing.createdBy : auth.session.email,
        updated_at: new Date(),
        updated_by: auth.session.email,
        customer_name: String(obj.customerName || "").trim(),
        customer_id: String(obj.customerId || "").trim(),
        customer_phone: String(obj.customerPhone || "").trim(),
        customer_email: String(obj.customerEmail || "").trim(),
        customer_alt_phone: String(obj.customerAltPhone || "").trim(),
        customer_alt_email: String(obj.customerAltEmail || "").trim(),
        customer_address: String(obj.customerAddress || "").trim(),
        dc_reference_no: group.serviceAt === "Lab" ? String(obj.dcReferenceNo || "").trim() : "",
        customer_spoc_name: String(obj.customerSpocName || "").trim(),
        customer_spoc_email: String(obj.customerSpocEmail || obj.customerEmail || "").trim(),
        customer_spoc_phone: String(obj.customerSpocPhone || obj.customerPhone || "").trim(),
        customer_alternate_spoc_name: String(obj.customerAlternateSpocName || "").trim(),
        customer_alternate_spoc_email: String(obj.customerAlternateSpocEmail || obj.customerAltEmail || "").trim(),
        customer_alternate_spoc_phone: String(obj.customerAlternateSpocPhone || obj.customerAltPhone || "").trim(),
        reporting_address: obj.reportingSameAsCustomer === false ? String(obj.reportingAddress || "").trim() : String(obj.customerAddress || "").trim(),
        reporting_same_as_customer: obj.reportingSameAsCustomer === false ? "No" : "Yes",
        device_count: scopedDevices.length,
        devices_json: JSON.stringify(scopedDevices),
        nomenclature: scopedDevices[0].nomenclature,
        make: scopedDevices[0].make,
        model: scopedDevices[0].model,
        serial_no: scopedDevices[0].serialNo,
        id_no: scopedDevices[0].idNo,
        range: scopedDevices[0].range,
        accessories: String(obj.accessories || "").trim(),
        specific_instructions: String(obj.specificInstructions || "").trim(),
        calibration_adjustments: String(obj.calibrationAdjustments || "").trim(),
        calibration_due_frequency: String(obj.calibrationDueFrequency || "").trim(),
        calibration_due_frequency_custom: obj.calibrationDueFrequency === "Custom" ? String(obj.calibrationDueFrequencyCustom || "").trim() : "",
        conformity_required: String(obj.conformityRequired || "").trim(),
        validate_before_remote_generation: obj.validateBeforeRemoteGeneration === true ? "Yes" : "No",
        conformity_acceptance_criteria: String(obj.conformityAcceptanceCriteria || "").trim(),
        decision_rule_manual: obj.decisionRuleManual ? "Yes" : "No",
        decision_rule_uncertainty: obj.decisionRuleUncertainty ? "Yes" : "No",
        decision_rule_customer_requirement: obj.decisionRuleCustomerRequirement ? "Yes" : "No",
        decision_rule_other: String(obj.decisionRuleOther || "").trim(),
        decision_rule_pass_text: String(obj.decisionRulePassText || "").trim(),
        decision_rule_mode: obj.conformityRequired === "Yes" ? (obj.decisionRuleMode === "Standard" ? "Standard" : "Custom") : "",
        decision_rule_fail_text: String(obj.decisionRuleFailText || "").trim(),
        capacity_nabl_scope: String(obj.capacityNablScope || "").trim(),
        capacity_no_specify: String(obj.capacityNoSpecify || "").trim(),
        reviewed_accepted_by: String(obj.reviewedAcceptedBy || "").trim(),
        reviewed_accepted_by_role: obj.reviewedAcceptedByRole,
        receipt_condition: String(obj.receiptCondition || "").trim(),
        probable_completion_date: String(obj.probableCompletionDate || "").trim(),
        status: "Submitted"
      });

      if (existing) {
        headerInfo.displayHeaders.forEach(function(header, column) {
          if (SRF_HEADERS.map(normalizeHeader_).indexOf(normalizeHeader_(header)) === -1) row[column] = values[existingIndex][column];
        });
      }
      records.push(mapSrfRow_(headerInfo.normalizedHeaders, row));
      return row;
    });
    sheet.getRange(existing ? existingIndex + 1 : sheet.getLastRow() + 1, 1, rows.length, headerInfo.displayHeaders.length).setValues(rows);
    updateQuotationSrfLink_(obj.quotationNo, records.map(function(record) { return record.srfNo; }).join(", "));
    records.forEach(function(record) {
      if (record.quotationNo) safeAppendQuotationAudit_(record.quotationNo, existing ? "SRF Updated" : "SRF Generated", auth.session.email, { srfNo: record.srfNo, deviceCount: record.deviceCount });
    });
    return { success: true, record: records[0], records: records };

  }
  catch (e) {
    console.error(e);

    return {
      success: false,
      message: "Unable to submit SRF"
    };
  }
}

function getLetterheadHistory(sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {success:false,message:auth.message};
    }

    const sheet = getOrCreateSheet_(LETTERHEAD_HISTORY_SHEET_NAME, LETTERHEAD_HISTORY_HEADERS);
    syncHeaderColumns_(sheet, LETTERHEAD_HISTORY_HEADERS);

    if (sheet.getLastRow() < 2) {
      return { success: true, records: [] };
    }

    const values = sheet.getDataRange().getDisplayValues();
    const headers = values.shift().map(normalizeHeader_);
    const records = values.map(function(row) {
      const record = {};

      headers.forEach(function(header, index) {
        record[header] = row[index] || "";
      });

      return {
        historyId: record.history_id,
        letterheadType: record.letterhead_type,
        sourceFile: record.source_file,
        generatedPdf: record.generated_pdf,
        certificateNo: record.certificate_no,
        customerName: record.customer_name,
        instrument: record.instrument,
        serialNo: record.serial_no,
        calibrationDate: record.calibration_date,
        generatedAt: record.generated_at,
        generatedBy: record.generated_by
      };
    });

    records.reverse();
    return { success: true, records: records.slice(0, 250) };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: "Unable to load letter head history." };
  }
}

function saveLetterheadReports(payload, sessionToken) {
  try {
    const auth = requireSession_(sessionToken);

    if (!auth.ok) {
      return {success:false,message:auth.message};
    }

    const reports = payload && Array.isArray(payload.reports) ? payload.reports : [];

    if (!reports.length) {
      return { success: false, message: "No generated reports were supplied." };
    }

    if (reports.length > 50) {
      return { success: false, message: "Upload up to 50 reports at a time." };
    }

    const sheet = getOrCreateSheet_(LETTERHEAD_HISTORY_SHEET_NAME, LETTERHEAD_HISTORY_HEADERS);
    syncHeaderColumns_(sheet, LETTERHEAD_HISTORY_HEADERS);
    const generatedAt = new Date();
    const rows = reports.map(function(report, index) {
      const reportJson = JSON.stringify(report.report || {});

      if (reportJson.length > 45000) {
        throw new Error("Report data is too large for history storage: " + String(report.sourceFile || index + 1));
      }

      return [
        randomUUID(),
        String(report.letterheadType || "").trim(),
        String(report.sourceFile || "").trim(),
        String(report.generatedPdf || "").trim(),
        String(report.certificateNo || "").trim(),
        String(report.customerName || "").trim(),
        String(report.instrument || "").trim(),
        String(report.serialNo || "").trim(),
        String(report.calibrationDate || "").trim(),
        generatedAt,
        auth.session.email,
        reportJson
      ];
    });

    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, LETTERHEAD_HISTORY_HEADERS.length).setValues(rows);

    return {
      success: true,
      message: rows.length + (rows.length === 1 ? " report saved." : " reports saved."),
      savedCount: rows.length
    };
  }
  catch (e) {
    console.error(e);
    return { success: false, message: e && e.message ? e.message : "Unable to save letter head history." };
  }
}

// Invoice records retain the reviewed quotation and SRF snapshots.
const INVOICE_HEADERS = ["Invoice No", "Invoice Date", "Created By", "Customer Name", "Quotation No", "SRF Nos", "Grand Total", "Request ID", "Archived At"].concat(Array.from({length: 10}, function(_, i) { return "Record JSON " + (i + 1); }));
function invoiceAuth_(token) {
  const auth = requireSession_(token);
  if (!auth.ok) throw new Error(auth.message);
  if (!hasFullModuleAccess_(auth.session)) throw new Error("Full module access required.");
  return auth.session;
}
function invoiceSheet_() {
  const sheet = findInvoiceSheet_() || getOrCreateSheet_("Invoices", INVOICE_HEADERS);
  syncHeaderColumns_(sheet, INVOICE_HEADERS);
  return sheet;
}
function invoiceRecords_() {
  const data = invoiceSheet_().getDataRange().getValues();
  const h = data.shift().map(normalizeHeader_);
  return data.filter(function(r) { return valueAt_(r, h.indexOf(normalizeHeader_("Invoice No"))); }).map(function(r) {
    const json = Array.from({length: 10}, function(_, i) { return valueAt_(r, h.indexOf(normalizeHeader_("Record JSON " + (i + 1)))); }).join("");
    if (json) return JSON.parse(json);
    return {invoiceNo: valueAt_(r, h.indexOf(normalizeHeader_("Invoice No"))), invoiceDate: toIsoString_(r[h.indexOf(normalizeHeader_("Invoice Date"))]), customerName: valueAt_(r, h.indexOf(normalizeHeader_("Customer Name"))), quotationNo: valueAt_(r, h.indexOf(normalizeHeader_("Quotation No"))), grandTotal: Number(valueAt_(r, h.indexOf(normalizeHeader_("Grand Total")))) || 0, legacy: true};
  });
}
function invoiceSources_(quotationNo) {
  const qdata = getQuotationSheet_().getDataRange().getValues();
  const qh = qdata.shift().map(normalizeHeader_);
  const q = qdata.map(function(r) { return mapQuotationRow_(qh, r); }).find(function(r) { return r.quotationNo === quotationNo; });
  if (!q) throw new Error("Quotation no longer exists. Reload the invoice module.");
  const sdata = getSrfSheet_().getDataRange().getValues();
  const sh = sdata.shift().map(normalizeHeader_);
  const srfs = sdata.map(function(r) { return mapSrfRow_(sh, r); }).filter(function(r) { return r.srfNo && (r.quotationNo === quotationNo || (!r.quotationNo && r.srfNo === q.srfNo)); }).sort(function(a,b) { return a.srfNo.localeCompare(b.srfNo); });
  return {quotation: q, srfs: srfs};
}
function invoiceSourceVersion_(sources) {
  return Buffer.from(digestHex_(JSON.stringify(sources)), "hex").toString("base64url");
}
function invoiceSrfRecords_() {
  const data = getSrfSheet_().getDataRange().getValues();
  const headers = data.shift().map(normalizeHeader_);
  return data.map(function(row) { return mapSrfRow_(headers, row); }).filter(function(record) { return record.srfNo; });
}
function invoiceSrfUsed_(record, srf) {
  if (record.archivedAt) return false;
  const snapshots = record.sources && record.sources.srfs;
  if (snapshots && snapshots.length) return snapshots.some(function(source) { return source.srfNo === srf.srfNo && invoiceSameCustomer_([source, srf]); });
  const numbers = record.srfNos || (record.sources && record.sources.srfs || []).map(function(source) { return source.srfNo; });
  return numbers.indexOf(srf.srfNo) !== -1 || (record.legacy && !numbers.length && srf.quotationNo && record.quotationNo === srf.quotationNo);
}
function invoiceDeviceRows_(srf) {
  const occurrences = {};
  return (srf.devices || []).map(function(device) {
    const identity = JSON.stringify(['nomenclature','make','model','serialNo','idNo','range'].map(function(key) { return String(device[key] || '').trim().toLowerCase(); }));
    occurrences[identity] = (occurrences[identity] || 0) + 1;
    return Object.assign({}, device, {deviceKey: srf.srfNo + ':' + identity + ':' + occurrences[identity], srfNo: srf.srfNo, quantity: Number(device.quantity || 1)});
  });
}
// Index candidates once when calculating balances for many SRFs.
function indexInvoicesBySrf_(records) {
  const byNumber=new Map(), byQuotation=new Map();
  const add=(map,key,record)=>{if(!key)return;const group=map.get(key)||[];group.push(record);map.set(key,group);};
  records.forEach(record=>{
    if(record.archivedAt)return;
    const snapshots=record.sources && record.sources.srfs;
    const numbers=snapshots && snapshots.length ? snapshots.map(s=>s.srfNo) : (record.srfNos || []);
    [...new Set(numbers)].forEach(number=>add(byNumber,number,record));
    if(record.legacy && !numbers.length) add(byQuotation,record.quotationNo,record);
  });
  return srf=>(byNumber.get(srf.srfNo)||[]).concat(byQuotation.get(srf.quotationNo)||[]);
}
function invoiceSrfBilling_(srf, records) {
  const devices = invoiceDeviceRows_(srf).map(function(device) { return Object.assign({}, device, {billedQuantity: 0}); });
  let needsReview = false;
  const invoices = [];
  records.filter(function(record) { return invoiceSrfUsed_(record, srf); }).forEach(function(record) {
    invoices.push(record.invoiceNo);
    if (!Array.isArray(record.items)) { needsReview = true; return; }
    invoiceBillingLines_(record.items).forEach(function(item) {
      if (item.deviceKey) {
        if (item.srfNo !== srf.srfNo) return;
        const device = devices.find(function(entry) { return entry.deviceKey === item.deviceKey; });
        if (device) device.billedQuantity += Number(item.quantity || 0); else needsReview = true;
        return;
      }
      if (record.deviceBillingVersion === 1 || /charge/i.test(item.source || '')) return;
      const text = String(item.details || '');
      const reference = text.match(/^Srf No: (.+)$/m);
      if (reference && reference[1].trim() !== srf.srfNo) return;
      const sourceSrfs = record.sources && record.sources.srfs || [];
      const candidates = sourceSrfs.reduce(function(rows, source) { return rows.concat(invoiceDeviceRows_(source)); }, []).filter(function(device) {
        if (reference && device.srfNo !== reference[1].trim()) return false;
        if (String(device.nomenclature || '').trim().toLowerCase() !== String(item.description || '').trim().toLowerCase()) return false;
        return ['serialNo','idNo'].every(function(key) {
          const label = key === 'serialNo' ? 'Serial No' : 'Id No';
          const match = text.match(new RegExp('^\\s*' + label + ': (.+)$', 'm'));
          return !match || String(device[key] || '').trim() === match[1].trim();
        });
      });
      if (candidates.length === 1) {
        if (candidates[0].srfNo !== srf.srfNo) return;
        const device = devices.find(function(entry) { return entry.deviceKey === candidates[0].deviceKey; });
        if (device) device.billedQuantity += Number(item.quantity || 0); else needsReview = true;
      } else if (!candidates.length || candidates.some(function(device) { return device.srfNo === srf.srfNo; })) needsReview = true;
    });
  });
  devices.forEach(function(device) { device.remainingQuantity = Math.max(0, device.quantity - device.billedQuantity); });
  return {devices: devices, totalQuantity: devices.reduce(function(total, device) { return total + device.quantity; }, 0), remainingQuantity: devices.reduce(function(total, device) { return total + device.remainingQuantity; }, 0), needsReview: needsReview, invoices: invoices};
}
function validateInvoiceDeviceBilling_(items, sources, records, existing) {
  if (!sources) return;
  const available = {};
  const otherRecords = records.filter(function(record) { return !existing || record.invoiceNo !== existing.invoiceNo; });
  const liveSrfs = invoiceSrfRecords_();
  sources.srfs.forEach(function(source) {
    const candidates = liveSrfs.filter(function(srf) { return srf.srfNo === source.srfNo && invoiceSameCustomer_([srf, source]); });
    if (candidates.length > 1) throw new Error('Duplicate SRF records for this customer: ' + source.srfNo + '. Correct the duplicate records first.');
    const live = candidates[0];
    if (!live) throw new Error('An SRF was removed. Reload the invoice.');
    const billing = invoiceSrfBilling_(live, otherRecords);
    if (billing.needsReview) throw new Error('Previous billing for ' + source.srfNo + ' needs review before more devices can be invoiced.');
    if (existing && existing.deviceBillingVersion !== 1) {
      const proposed = invoiceSrfBilling_(live, [Object.assign({}, existing, {items: items})]);
      if (proposed.needsReview) throw new Error('This older invoice needs its device references reviewed before it can be edited.');
      proposed.devices.forEach(function(device) {
        const balance = billing.devices.find(function(entry) { return entry.deviceKey === device.deviceKey; });
        if (device.billedQuantity > 0 && balance.remainingQuantity <= 0) throw new Error('This device is already invoiced elsewhere: ' + device.nomenclature + ' in ' + source.srfNo + '.');
      });
    }
    billing.devices.forEach(function(device) { available[device.deviceKey] = device; });
  });
  const requested = {};
  invoiceBillingLines_(items).forEach(function(item) {
    if (!item.deviceKey) return;
    const device = available[item.deviceKey];
    if (!device || device.srfNo !== item.srfNo) throw new Error('A selected device no longer matches its SRF. Reload the sources.');
    if (requested[item.deviceKey]) throw new Error('The same SRF device cannot appear on multiple invoice lines. Update its quantity on one line.');
    requested[item.deviceKey] = true;
    if (device.remainingQuantity <= 0) throw new Error('This device is already invoiced elsewhere: ' + device.nomenclature + ' in ' + device.srfNo + '. Reload the sources.');
    item.srfQuantity = device.quantity;
  });
}
// Prefer explicit IDs; older sources without an ID may match by customer name.
// Check the whole group so a name-only source cannot bridge conflicting IDs.
function invoiceSameCustomer_(records) {
  const normalize = function(value) { return String(value == null ? '' : value).trim().replace(/\s+/g, ' ').toLowerCase(); };
  const ids = records.map(function(record) { return normalize(record.customerId); });
  const explicitIds = ids.filter(Boolean);
  if (new Set(explicitIds).size > 1) return false;
  if (explicitIds.length === records.length) return true;
  const names = records.map(function(record) { return normalize(record.customerName); });
  return names.every(Boolean) && new Set(names).size === 1;
}
function invoiceCustomerDetails_(records) {
  return records.map(function(record) {
    return (record.srfNo || record.quotationNo || 'Source') + ': ' + (record.customerName || 'name missing') + ' (Customer ID: ' + (record.customerId || 'missing') + ')';
  }).join('; ');
}
function invoiceSrfSources_(numbers, records, customer) {
  if (!Array.isArray(numbers) || !numbers.length || new Set(numbers).size !== numbers.length) throw new Error("Select one or more distinct SRFs.");
  const all = invoiceSrfRecords_();
  const srfs = numbers.map(function(number) {
    const candidates = all.filter(function(record) { return record.srfNo === number && (!customer || invoiceSameCustomer_([record, customer])); });
    if (candidates.length > 1) throw new Error('Multiple records use SRF ' + number + '. Select its customer, or correct duplicate SRFs for that customer.');
    const srf = candidates[0];
    if (!srf || (srf.status && srf.status !== 'Submitted')) throw new Error("SRF is not ready for invoicing: " + number);
    const billing = invoiceSrfBilling_(srf, records);
    if (billing.needsReview) throw new Error('Previous device billing for ' + number + ' needs review.');
    if (!billing.remainingQuantity) throw new Error('All devices have already been invoiced for SRF ' + number + '.');
    return Object.assign({}, srf, {billing: billing});
  }).sort(function(first, second) { return first.srfNo.localeCompare(second.srfNo); });
  if (!invoiceSameCustomer_(srfs)) throw new Error("Select SRFs belonging to the same customer. " + invoiceCustomerDetails_(srfs));
  const data = getQuotationSheet_().getDataRange().getValues();
  const headers = data.shift().map(normalizeHeader_);
  const quotations = data.map(function(row) { return mapQuotationRow_(headers, row); }).filter(function(quote) {
    return quote.quotationNo && srfs.some(function(srf) { return srf.quotationNo ? srf.quotationNo === quote.quotationNo : quote.srfNo === srf.srfNo; });
  });
  if (!invoiceSameCustomer_(srfs.concat(quotations))) throw new Error("A mapped quotation belongs to a different customer. Correct the source mapping first. " + invoiceCustomerDetails_(srfs.concat(quotations)));
  const quotation = Object.assign({}, quotations[0] || srfs[0], {
    quotationNo: quotations.map(function(quote) { return quote.quotationNo; }).join(', '),
    items: quotations.reduce(function(items, quote) { return items.concat(quote.items || []); }, []),
    charges: [], grandTotal: quotations.length ? quotations.reduce(function(total, quote) { return total + Number(quote.grandTotal || 0); }, 0) : null
  });
  return {quotation: quotation, quotations: quotations, srfs: srfs};
}
function invoiceStateCodes_() {
  const sheet = book("main").getSheets().find(function(s) {
    return ['state_code','state_codes','statecode'].indexOf(normalizeHeader_(s.getName())) !== -1;
  });
  if (!sheet) return {};
  const rows = sheet.getDataRange().getDisplayValues();
  const headerIndex = rows.findIndex(function(row) { return row.some(function(v) { return normalizeHeader_(v) === 'code'; }); });
  if (headerIndex < 0) return {};
  const headers = rows[headerIndex].map(normalizeHeader_);
  const codeIndex = headers.indexOf('code');
  const nameIndex = headers.findIndex(function(h) { return h.indexOf('state') !== -1 && h.indexOf('code') === -1; });
  if (nameIndex < 0) return {};
  return rows.slice(headerIndex+1).reduce(function(map,row) {
    const code=String(row[codeIndex] || '').trim();
    const activeIndex=headers.indexOf('active');
    if (/^\d{1,2}$/.test(code) && row[nameIndex] && (activeIndex < 0 || !isInactiveUserStatus_(row[activeIndex]))) map[code.padStart(2,'0')]=String(row[nameIndex]).trim();
    return map;
  },{});
}
function getInvoiceList(token) {
  try { invoiceAuth_(token); return {success:true,records:invoiceRecords_().reverse()}; }
  catch(e) { return {success:false,message:e.message}; }
}
function getInvoiceWorkspace(token) {
  try {
    invoiceAuth_(token);
    const records = invoiceRecords_();
    const data = getQuotationSheet_().getDataRange().getValues();
    const h = data.shift().map(normalizeHeader_);
    const candidates = indexInvoicesBySrf_(records);
    const srfs = invoiceSrfRecords_().map(function(srf) {
      const billing = invoiceSrfBilling_(srf, candidates(srf));
      return Object.assign({}, srf, {billing: billing, invoiceReady: (!srf.status || srf.status === 'Submitted') && !billing.needsReview && billing.remainingQuantity > 0});
    });
    const customerResult = getCustomers(token);
    if (!customerResult.success) throw new Error(customerResult.message);
    return {success: true, stateCodes: invoiceStateCodes_(), srfs: srfs, customers: customerResult.customers, instruments: getQuotationInstrumentCatalog_(), records: records.reverse(), quotations: data.map(function(r) { return mapQuotationRow_(h,r); }).filter(function(q) { return q.quotationNo; }).reverse()};
  } catch(e) { return {success: false, message: e.message}; }
}
function getInvoiceSources(srfNos, token, customer) {
  try {
    invoiceAuth_(token);
    const sources = invoiceSrfSources_(srfNos, invoiceRecords_(), customer);
    return {success: true, sources: sources, sourceVersion: invoiceSourceVersion_(sources)};
  } catch(e) { return {success: false, message: e.message}; }
}
function createInvoice(payload, token) {

  try {
    const user = invoiceAuth_(token);
    if (!payload || !payload.requestId) throw new Error("Missing invoice request identifier.");


    const records = invoiceRecords_();
    const retry = records.find(function(r) { return r.requestId === payload.requestId || r.lastRequestId === payload.requestId; });
    if (retry) {
      if (retry.archivedAt) throw new Error('This invoice has been archived and cannot be changed.');
      return {success: true, record: retry};
    }
    const existing = payload.invoiceNo ? records.find(function(r) { return r.invoiceNo === payload.invoiceNo; }) : null;
    if (existing && existing.archivedAt) throw new Error('Archived invoices are read-only.');
    if (payload.invoiceNo && (!existing || existing.legacy)) throw new Error("Invoice cannot be edited because its saved details are unavailable.");
    if (existing && Number(payload.revision) !== Number(existing.revision || 1)) throw new Error("This invoice was updated by another user. Reload it before editing.");
    if (existing && (payload.mode !== existing.mode || String(payload.quotationNo || '') !== String(existing.quotationNo || ''))) throw new Error("The invoice source cannot be changed during editing.");
    let sources = existing ? existing.sources : null;
    if (payload.mode !== "linked" && payload.mode !== "manual") throw new Error("Select an invoice generation mode.");
    if (payload.mode === "linked" && !existing) {
      sources = invoiceSrfSources_(payload.srfNos, records, payload.sourceCustomer);
      if (invoiceSourceVersion_(sources) !== payload.sourceVersion) throw new Error("Quotation or SRF details changed. Reload the sources and review again.");
      if (payload.reviewed !== true) throw new Error("Review the source differences before generating the invoice.");
    }
    if (sources && payload.reviewed !== true) throw new Error("Review the invoice details before saving.");
    const fields = {};
    const allowedFields = ['copyType','invoiceDate','supplierState','supplierStateCode','transportationMode','vehicleNumber','placeOfSupply','msme','lutArn','lutDate','customerName','customerBillingAddress','customerGstin','poReferenceNo','receiverState','receiverStateCode','consigneeName','consigneeAddress','consigneeContact','consigneeEmail','consigneeState','consigneeStateCode','dcReferenceNo','srfReferenceNo','quotationReferenceNo','taxType','terms'];
    allowedFields.forEach(function(k) { fields[k] = String((payload.fields || {})[k] || '').trim(); });
    const defaults = {transportationMode:'By-hand',vehicleNumber:'By-hand',msme:'UDYAM-KR-02-0009152',lutArn:'AD2904260061953',lutDate:'2026-04-03'};
    Object.keys(defaults).forEach(function(key) { if (!fields[key]) fields[key] = defaults[key]; });
    fields.sameAsBilledTo = (payload.fields || {}).sameAsBilledTo === true;
    fields.stateCodeManual = (payload.fields || {}).stateCodeManual === true;
    if (!fields.stateCodeManual && fields.customerGstin) fields.receiverStateCode = fields.customerGstin.slice(0,2);
    const stateCodes = invoiceStateCodes_();
    ['supplier','receiver','consignee'].forEach(function(party) {
      fields[party+'StateManual'] = (payload.fields || {})[party+'StateManual'] === true;
      const code=String(fields[party+'StateCode'] || '').padStart(2,'0');
      if (!fields[party+'StateManual'] && stateCodes[code]) fields[party+'State']=stateCodes[code];
    });
    if (!fields.terms) fields.terms = "1. within 30 days Payment against material delivery.\n2. Interest at 15% is payable if the bill is not cleared on due date.\n3. Our responsibility ceases on delivery of goods/Certificates to the common carrier or the customer's representative.";
    if (!fields.customerName || !fields.customerBillingAddress) throw new Error("Customer name and billing address are required.");
    if (!fields.invoiceDate) fields.invoiceDate = formatDate(new Date(), "yyyy-MM-dd");
    [fields.invoiceDate, fields.lutDate].filter(Boolean).forEach(function(value) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || isNaN(Date.parse(value)) || new Date(value).toISOString().slice(0,10) !== value) throw new Error("Enter a valid invoice / LUT date.");
    });
    const copyTypes = ['Original for the Recipient','Duplicate for Supplier/ Transporter','Triplicate for Supplier'];
    if (!fields.copyType) fields.copyType = copyTypes[0];
    if (copyTypes.indexOf(fields.copyType) === -1) throw new Error("Select a valid invoice copy.");
    if (!fields.taxType) fields.taxType = 'CGST + SGST';
    if (['CGST + SGST','IGST'].indexOf(fields.taxType) === -1) throw new Error("Select a valid tax type.");
    if (sources) {
      fields.quotationReferenceNo = sources.quotation.quotationNo;
      fields.srfReferenceNo = sources.srfs.map(function(s) { return s.srfNo; }).join(', ');
    }
    if (!Array.isArray(payload.items) || !payload.items.length) throw new Error("Add at least one invoice item.");
    const items = payload.items.map(function(item) {
      const quotationType = String(item.quotationType || '').trim();
      if (quotationType && quotationType.split(',').some(function(type) { return QUOTATION_TYPES.indexOf(type.trim()) === -1; })) throw new Error("Select a valid quotation type.");
      const quantity = Number(item.quantity), unitPrice = Number(item.unitPrice), discount = Number(item.discountPercent || 0);
      if (!String(item.hsnSac || '').trim() && quotationType.toLowerCase() === 'calibration') item.hsnSac = '998346';
      if (!String(item.description || "").trim() || item.unitPrice === "" || item.quantity === "" || !isFinite(quantity) || quantity <= 0 || !isFinite(unitPrice) || unitPrice < 0 || !isFinite(discount) || discount < 0 || discount > 100) throw new Error("Every included item needs a description, positive quantity, non-negative rate and discount between 0 and 100.");
      const gross = roundCurrency_(quantity * unitPrice);
      const discountType = item.discountType === 'amount' ? 'amount' : 'percent';
      const discountValue = Number(discountType === 'amount' ? item.discountValue || 0 : discount);
      if (!isFinite(discountValue) || discountValue < 0 || (discountType === 'amount' && discountValue > gross)) throw new Error('Discount cannot exceed the line amount.');
      const discountAmount = discountType === 'amount' ? roundCurrency_(discountValue) : roundCurrency_(gross * discount / 100);
      return {billingLines: Array.isArray(item.billingLines) ? invoiceBillingLines_([item]) : undefined, description: String(item.description).trim(), instrumentId: String(item.instrumentId || '').trim(), deviceKey: String(item.deviceKey || ''), srfNo: String(item.srfNo || ''), quotationType: quotationType, quantity: quantity, unitType: String(item.unitType || "Nos"), hsnSac: String(item.hsnSac || "").trim(), unitPrice: roundCurrency_(unitPrice), discountType: discountType, discountValue: discountValue, discountPercent: discountType === 'amount' ? (gross ? discountValue*100/gross : 0) : discount, discountAmount: discountAmount, total: roundCurrency_(gross - discountAmount), details: String(item.details || ""), source: String(item.source || "Manual"), quotationQuantity: item.quotationQuantity == null ? null : Number(item.quotationQuantity), srfQuantity: item.srfQuantity == null ? null : Number(item.srfQuantity)};
    });
    if (sources) validateInvoiceDeviceBilling_(items, sources, records, existing);
    const taxableTotal = roundCurrency_(items.reduce(function(sum, item) { return sum + item.total; },0));
    const gstPercent = Number(payload.gstPercent);
    if (payload.gstPercent === "" || !isFinite(gstPercent) || gstPercent < 0 || gstPercent > 100) throw new Error("Enter a GST percentage between 0 and 100.");
    const gstAmount = roundCurrency_(taxableTotal * gstPercent / 100);
    if (!isFinite(taxableTotal) || !isFinite(gstAmount)) throw new Error("Invoice totals exceed the supported range.");
    const roundOffEnabled = payload.roundOffEnabled === true;
    const beforeRoundOff = roundCurrency_(taxableTotal + gstAmount);
    const roundOff = roundOffEnabled ? roundCurrency_(Math.round(beforeRoundOff)-beforeRoundOff) : 0;
    const now = new Date();
    const record = {addSignature: !!invoiceSignatureForUser_(user.email) && payload.addSignature === true, roundOffEnabled: roundOffEnabled, roundOff: roundOff, invoiceNo: nextInvoiceNumber_(records, fields.invoiceDate), invoiceDate: fields.invoiceDate, createdAt: now.toISOString(), createdBy: user.email, requestId: String(payload.requestId), mode: payload.mode, quotationNo: sources ? sources.quotation.quotationNo : "", srfNos: sources ? sources.srfs.map(function(s) { return s.srfNo; }) : [], customerName: fields.customerName, fields: fields, items: items, taxableTotal: taxableTotal, gstPercent: gstPercent, gstAmount: gstAmount, grandTotal: roundCurrency_(beforeRoundOff + roundOff), sources: sources, reviewed: payload.reviewed === true};
    if (existing) {
      record.invoiceNo = existing.invoiceNo;
      record.createdAt = existing.createdAt || existing.invoiceDate;
      record.createdBy = existing.createdBy;
      record.requestId = existing.requestId;
    }
    record.deviceBillingVersion = existing ? existing.deviceBillingVersion || 0 : 1;
    record.revision = existing ? Number(existing.revision || 1) + 1 : 1;
    record.lastRequestId = String(payload.requestId);
    record.updatedAt = now.toISOString();
    record.updatedBy = user.email;
    const json = JSON.stringify(record);
    if (json.length > 400000) throw new Error("Source data is too large for one invoice.");
    const values = {"Invoice No": record.invoiceNo, "Invoice Date": new Date(fields.invoiceDate + "T12:00:00"), "Created By": record.createdBy, "Customer Name": record.customerName, "Quotation No": record.quotationNo, "SRF Nos": record.srfNos.join(", "), "Grand Total": record.grandTotal, "Request ID": record.requestId};
    for (let i=0;i<10;i++) values["Record JSON " + (i+1)] = json.slice(i*40000,(i+1)*40000);
    const sheet = invoiceSheet_();
    const headers = sheet.getDataRange().getValues()[0];
    const row = headers.map(function(h) { const key = Object.keys(values).find(function(k) { return normalizeHeader_(k) === normalizeHeader_(h); }); const v = key == null ? "" : values[key]; return typeof v === "string" && /^[=+@-]/.test(v) ? "'" + v : v; });
    if (existing) {
      const data = sheet.getDataRange().getValues();
      const numberColumn = headers.map(normalizeHeader_).indexOf(normalizeHeader_("Invoice No"));
      const rowIndex = data.findIndex(function(r,i) { return i > 0 && String(r[numberColumn]) === existing.invoiceNo; });
      if (rowIndex < 1) throw new Error("Invoice row no longer exists. Reload the list.");
      headers.forEach(function(h,i) { if (!Object.keys(values).some(function(k) { return normalizeHeader_(k) === normalizeHeader_(h); })) row[i] = data[rowIndex][i]; });
      sheet.getRange(rowIndex + 1,1,1,headers.length).setValues([row]);
    } else sheet.appendRow(row);
    return {success: true, record: record};
  } catch(e) { return {success: false, message: e.message}; }

}
function invoiceBillingLines_(items) {
  return items.reduce(function(result, item) {
    if (!Array.isArray(item.billingLines) || !item.billingLines.length) return result.concat(item);
    let remaining = Number(item.quantity);
    const lines = item.billingLines.map(function(line, index) {
      const quantity = index === item.billingLines.length-1 ? remaining : Math.min(remaining, Math.max(0, Number(line.quantity) || 0));
      remaining -= quantity;
      return {description: String(line.description || item.description), quantity: quantity, deviceKey: String(line.deviceKey || ''), srfNo: String(line.srfNo || ''), details: String(line.details || ''), source: String(line.source || item.source || '')};
    });
    return result.concat(lines.filter(function(line) { return line.quantity > 0; }));
  }, []);
}
function nextInvoiceNumber_(records, invoiceDate) {
  const parts = String(invoiceDate).split('-').map(Number);
  const startYear = parts[0] - (parts[1] < 4 ? 1 : 0);
  const financialYear = String(startYear).slice(-2) + '-' + String(startYear + 1).slice(-2);
  const prefix = 'BLRTS/' + financialYear + '/';
  const maximum = records.reduce(function(latest, record) {
    const number = String(record.invoiceNo || '').trim();
    const suffix = number.slice(prefix.length);
    return number.indexOf(prefix) === 0 && /^\d+$/.test(suffix) ? Math.max(latest, Number(suffix)) : latest;
  }, financialYear === '26-27' ? 557 : 0);
  return prefix + (maximum + 1);
}
function archiveInvoice(invoiceNo, revision, reason, token) {

  try {
    const user = invoiceAuth_(token);
    if (!isAdminRole_(user)) throw new Error('Only Admin role users can delete invoices.');


    const record = invoiceRecords_().find(function(entry) { return entry.invoiceNo === invoiceNo; });
    if (!record) throw new Error('Invoice not found. Refresh the list.');
    if (record.archivedAt) return {success: true, record: record};
    if (Number(revision) !== Number(record.revision || 1)) throw new Error('This invoice changed. Refresh before deleting it.');
    record.archivedAt = new Date().toISOString();
    record.archivedBy = user.email;
    record.archiveReason = String(reason || '').trim().slice(0,1000);
    record.revision = Number(record.revision || 1) + 1;
    const json = JSON.stringify(record);
    if (json.length > 400000) throw new Error('Invoice data is too large to archive.');
    const sheet = invoiceSheet_();
    const data = sheet.getDataRange().getValues();
    const headers = data[0].map(normalizeHeader_);
    const numberColumn = headers.indexOf(normalizeHeader_('Invoice No'));
    const rowIndex = data.findIndex(function(row, index) { return index > 0 && String(row[numberColumn]) === invoiceNo; });
    if (rowIndex < 1) throw new Error('Invoice row not found.');
    const row = data[rowIndex].slice();
    for (let index=0;index<10;index++) {
      const column = headers.indexOf(normalizeHeader_('Record JSON ' + (index+1)));
      if (column !== -1) row[column] = json.slice(index*40000,(index+1)*40000);
    }
    const archivedColumn = headers.indexOf(normalizeHeader_('Archived At'));
    if (archivedColumn !== -1) row[archivedColumn] = record.archivedAt;
    sheet.getRange(rowIndex+1,1,1,row.length).setValues([row]);
    return {success: true, record: record};
  } catch(error) { return {success: false, message: error.message}; }

}

function reportValidityIso_(value) {
  const text=String(value ?? '').trim(), iso=text.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/), local=text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if(!iso && !local)return '';
  const year=Number(iso?iso[1]:local[3]), month=Number(iso?iso[2]:local[2]), day=Number(iso?iso[3]:local[1]);
  if(year<1000)return '';
  const date=new Date(Date.UTC(year,month-1,day)), canonical=[String(year).padStart(4,'0'),String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0,10)===canonical?canonical:'';
}

const REPORT_MASTER_LISTS = {
  standard: {table:'Report Standard Instruments', fields:['Nomenclature','Make / Model','Serial No','Range','Traceable No.','Validity','Code ID','Dev-Cat','Expanded standard uncertainty (k=2)','Standard accuracy (absolute)','Accreditation scope (absolute)','Uncertainty unit']},
  duc: {table:'Report Devices Under Calibration', fields:['Nomenclature','Calibration WI no','Code','Method Used','Standard Temp','Standard Humidity']},
  resolution: {table:'Report Resolution Units', fields:['UNIT','Decimal point']}
};
function reportMasterSheet_(kind) {
  const definition=REPORT_MASTER_LISTS[kind];
  if(!definition) throw new Error('Unknown report master list.');
  const sheet=getOrCreateSheet_(definition.table,definition.fields);
  if(kind==='standard')syncHeaderColumns_(sheet,definition.fields);
  return sheet;
}
function reportMasterRows_(kind) {
  const rows=reportMasterSheet_(kind).getDataRange().getValues();
  return rows.slice(1).map((row,index)=>({id:index+2,revision:digestHex_(JSON.stringify(row)),values:row.map(value=>String(value ?? ''))}));
}
function getReportMasterData(kind,token) {
  try { const auth=requireSession_(token); if(!auth.ok) throw new Error(auth.message); return {success:true,records:reportMasterRows_(kind),units:kind==='standard'?reportMasterRows_('resolution').map(row=>row.values[0]):[]}; }
  catch(e) {return {success:false,message:e.message};}
}
function saveReportMasterData(kind,payload,token) {
  try {
    const auth=requireSession_(token); if(!auth.ok) throw new Error(auth.message);
    const definition=REPORT_MASTER_LISTS[kind]; if(!definition) throw new Error('Unknown report master list.');
    const sheet=reportMasterSheet_(kind), existing=reportMasterRows_(kind), id=Number(payload?.id || 0);
    if(!Number.isInteger(id) || id<0) throw new Error('Invalid record.');
    const current=id ? existing.find(record=>record.id===id) : null;
    if(id && (!current || current.revision!==payload.revision)) throw new Error('This record changed. Refresh and try again.');
    if(!Array.isArray(payload?.values) || payload.values.length!==definition.fields.length) throw new Error('Invalid record fields.');
    const values=payload.values.map(value=>String(value ?? '').trim());
    if(!values[0]) throw new Error('Enter '+definition.fields[0]+'.');
    if(values.some(value=>value.length>1000)) throw new Error('Each field must be at most 1000 characters.');
    if(kind==='standard') {
      const validity=values[5], previous=current?.values[5] || '';
      if(validity!==previous && validity && validity!=='--'){
        const iso=reportValidityIso_(validity);
        if(!iso)throw new Error('Validity must be a valid date in DD/MM/YYYY format or --.');
        values[5]=iso;
      }
      if(values.slice(8,11).some(value=>value!=='' && (!Number.isFinite(Number(value)) || Number(value)<0)))throw new Error('Uncertainty, accuracy and accreditation scope must be non-negative numbers.');
      if(values.slice(8,11).some(value=>value!=='') && !values[11])throw new Error('Select the unit for uncertainty, accuracy and accreditation scope.');
      if(values[11] && !reportMasterRows_('resolution').some(row=>row.values[0]===values[11]))throw new Error('Select a unit from Resolution Units.');
    }
    if(id) sheet.getRange(id,1,1,values.length).setValues([values]); else sheet.appendRow(values);
    return {success:true,records:reportMasterRows_(kind)};
  } catch(e) {return {success:false,message:e.message};}
}

const REPORT_UNCERTAINTY_MASTER_FIELDS=['Device Nomenclature','Unit','Standard Code ID','Rows JSON'];
const REPORT_UNCERTAINTY_POINT_FIELDS=['pi','m1','m2','m3','resolution','standardUncertainty','standardCoverage','standardAccuracy','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage','scope','repeatOverride','hysteresisOverride'];
function reportUncertaintyMasterSheet_(){return getOrCreateSheet_('Report Uncertainty Master',REPORT_UNCERTAINTY_MASTER_FIELDS);}
function reportUncertaintyMasterRows_(){
  return reportUncertaintyMasterSheet_().getDataRange().getValues().slice(1).map((row,index)=>({id:index+2,revision:digestHex_(JSON.stringify(row)),device:String(row[0] || ''),unit:String(row[1] || ''),standardCode:String(row[2] || ''),points:JSON.parse(row[3] || '[]')}));
}
function getReportUncertaintyMasters(token){
  try{const auth=requireSession_(token);if(!auth.ok)throw new Error(auth.message);const resolutions=reportMasterRows_('resolution');return {success:true,records:reportUncertaintyMasterRows_(),units:resolutions.map(row=>row.values[0]),resolutions,devices:reportMasterRows_('duc').map(row=>row.values[0])};}
  catch(e){return {success:false,message:e.message};}
}
function saveReportUncertaintyMaster(payload,token){
  try{
    const auth=requireSession_(token);if(!auth.ok)throw new Error(auth.message);
    const sheet=reportUncertaintyMasterSheet_(),existing=reportUncertaintyMasterRows_(),id=Number(payload?.id || 0),current=id?existing.find(row=>row.id===id):null;
    if(!Number.isInteger(id) || id<0 || (id && (!current || current.revision!==payload.revision)))throw new Error('This master changed. Refresh before saving.');
    const device=String(payload?.device || '').trim(),unit=String(payload?.unit || '').trim(),standardCode=String(payload?.standardCode || '').trim();
    if(!device || device.length>200 || standardCode.length>200)throw new Error('Enter a device name and a valid standard code.');
    if(!reportMasterRows_('resolution').some(row=>row.values[0]===unit))throw new Error('Select a unit from Resolution Units.');
    const norm=value=>String(value).trim().replace(/\s+/g,' ').toLowerCase();
    if(existing.some(row=>row.id!==id && norm(row.device)===norm(device) && norm(row.unit)===norm(unit) && norm(row.standardCode)===norm(standardCode)))throw new Error('An uncertainty master already exists for this device, unit and standard.');
    if(!Array.isArray(payload?.points) || !payload.points.length || payload.points.length>100)throw new Error('Add between 1 and 100 reference readings.');
    const signed=['pi','m1','m2','m3'],positive=['standardCoverage','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage'],seen=new Set();
    const points=payload.points.map((point,index)=>{
      const item={};for(const key of REPORT_UNCERTAINTY_POINT_FIELDS){const value=String(point?.[key] ?? '').trim();if(value && (!Number.isFinite(Number(value)) || (!signed.includes(key) && Number(value)<0) || (positive.includes(key) && Number(value)<=0) || value.length>50))throw new Error('Reading '+(index+1)+': enter valid numeric values and positive factors.');item[key]=value;}
      if(item.pi==='')throw new Error('Reading '+(index+1)+': enter a DUC reading.');
      if(item.standardUncertainty!=='' && item.standardCoverage==='')throw new Error('Reading '+(index+1)+': enter the standard coverage factor.');
      const pi=Number(item.pi);if(seen.has(pi))throw new Error('DUC readings must be unique within this master.');seen.add(pi);
      return item;
    });
    const row=[device,unit,standardCode,JSON.stringify(points)];
    if(id)sheet.getRange(id,1,1,row.length).setValues([row]);else sheet.appendRow(row);
    return {success:true,records:reportUncertaintyMasterRows_()};
  }catch(e){return {success:false,message:e.message};}
}

const REPORT_RAW_HEADERS=['SRF Row','Device ID','Unit','Record JSON','Revision'];
function reportRawSheet_() { return getOrCreateSheet_('Report Raw Data',REPORT_RAW_HEADERS); }
function reportRawRows_() {
  return reportRawSheet_().getDataRange().getValues().slice(1).map((row,index)=>({id:index+2,srfRow:Number(row[0]),deviceId:String(row[1]),unit:Number(row[2]),data:JSON.parse(row[3] || '{}'),revision:Number(row[4] || 1)}));
}
function reportSources_() {
  const sheet=getSrfSheet_(), rows=sheet.getDataRange().getValues(), headers=rows[0].map(normalizeHeader_), deviceColumn=headers.indexOf('devices_json');
  return rows.slice(1).map((row,index)=>{
    const srf=mapSrfRow_(headers,row); if(!srf.srfNo) return null;
    let changed=false;
    srf.devices.forEach(device=>{if(!device.reportDeviceId){device.reportDeviceId=randomUUID();changed=true;}});
    if(changed){const updated=row.slice();updated[deviceColumn]=JSON.stringify(srf.devices);sheet.getRange(index+2,1,1,updated.length).setValues([updated]);}
    return {row:index+2,srfNo:srf.srfNo,customerName:srf.customerName,customerAddress:srf.reportingAddress || srf.customerAddress,createdAt:srf.createdAt,devices:srf.devices};
  }).filter(Boolean).reverse();
}
function getReportRawWorkspace(token) {
  try {
    const auth=requireSession_(token);if(!auth.ok) throw new Error(auth.message);
    return {success:true,srfs:reportSources_(),records:reportRawRows_(),calculations:reportCalculationRows_(),masters:{standard:reportMasterRows_('standard'),duc:reportMasterRows_('duc'),resolution:reportMasterRows_('resolution'),uncertainty:reportUncertaintyMasterRows_()}};
  } catch(e){return {success:false,message:e.message};}
}
function reportCalculationSheet_(){return getOrCreateSheet_('Report Certificate and Uncertainty',['SRF Row','Device ID','Unit','Record JSON','Revision']);}
function reportCalculationRows_(){return reportCalculationSheet_().getDataRange().getValues().slice(1).map((row,index)=>({id:index+2,srfRow:Number(row[0]),deviceId:String(row[1]),unit:Number(row[2]),data:JSON.parse(row[3] || '{}'),revision:Number(row[4] || 1)}));}
function reportReadingComplete_(reading){return ['pi','m1','m2','m3'].every(key=>String(reading?.[key] ?? '').trim()!=='' && Number.isFinite(Number(reading[key])));}
function saveReportCalculations(payload,token){
  try {
    const auth=requireSession_(token);if(!auth.ok)throw new Error(auth.message);
    const srfRow=Number(payload?.srfRow),deviceId=String(payload?.deviceId || ''),unit=Number(payload?.unit);
    const srf=reportSources_().find(item=>item.row===srfRow),device=srf?.devices.find(item=>item.reportDeviceId===deviceId);
    if(!device || !Number.isInteger(unit) || unit<1 || unit>Number(device.quantity || 1))throw new Error('The SRF device changed. Refresh and try again.');
    const raw=reportRawRows_().find(row=>row.srfRow===srfRow && row.deviceId===deviceId && row.unit===unit);
    if(!raw || !Array.isArray(raw.data.readings) || !raw.data.readings.some(reportReadingComplete_))throw new Error('Save complete raw readings before creating a certificate or uncertainty calculation.');
    if(!/pressure\s+gauge/i.test(String(raw.data.nomenclature || device.nomenclature || '')))throw new Error('This calculation is available for pressure gauges only.');
    if(Number(payload.rawRevision)!==raw.revision)throw new Error('Raw data changed. Refresh before saving.');
    const existing=reportCalculationRows_().find(row=>row.srfRow===srfRow && row.deviceId===deviceId && row.unit===unit);
    if((existing && Number(payload.revision)!==existing.revision) || (!existing && Number(payload.revision || 0)!==0))throw new Error('Certificate or uncertainty data changed. Refresh before saving.');
    const source=payload.data || {}, fields=['ulr','issueDate','conversionFactor','reviewedBy','reviewerRole'];
    const data={rawRevision:raw.revision};for(const field of fields){data[field]=String(source[field] ?? '').trim();if(data[field].length>1000)throw new Error('A field is too long.');}
    if(source.certificateNotes!==undefined){data.certificateNotes=String(source.certificateNotes ?? '').trim();if(data.certificateNotes.length>5000)throw new Error('Certificate notes are too long.');}
    if(data.issueDate)reportDueDate_(data.issueDate);
    if(!Array.isArray(source.points) || source.points.length!==raw.data.readings.length || source.points.length>100)throw new Error('Measurement rows changed. Refresh before saving.');
    const keys=['standardUncertainty','standardCoverage','standardAccuracy','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage','scope','repeatOverride','hysteresisOverride','uncertaintyOverride','piOverride','m1Override','m2Override','m3Override','resolutionOverride'];
    const positive=['standardCoverage','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage'];
    const signed=['piOverride','m1Override','m2Override','m3Override'];
    const masterFields=['standardUncertainty','standardCoverage','standardAccuracy','accuracyDivisor','resolutionDivisor','repeatDivisor','hysteresisDivisor','coverage','scope'];
    data.points=source.points.map(point=>{const result={};for(const key of keys){const value=String(point?.[key] ?? '').trim();if(value && (!Number.isFinite(Number(value)) || (!signed.includes(key) && Number(value)<0) || value.length>50 || (positive.includes(key) && Number(value)===0)))throw new Error('Enter valid values and positive coverage factors.');result[key]=value;}const manual=point?.manualFields;if(manual!==undefined && (!Array.isArray(manual) || manual.some(key=>!masterFields.includes(key))))throw new Error('Invalid uncertainty source.');result.manualFields=[...new Set(manual || [])];return result;});
    const revision=existing?existing.revision+1:1,row=[srfRow,deviceId,unit,JSON.stringify(data),revision],sheet=reportCalculationSheet_();
    if(existing)sheet.getRange(existing.id,1,1,row.length).setValues([row]);else sheet.appendRow(row);
    return {success:true,record:{srfRow,deviceId,unit,data,revision}};
  }catch(e){return {success:false,message:e.message};}
}
function reportDueDate_(date) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Enter a valid calibration date.');
  const [year,month,day]=date.split('-').map(Number), actual=new Date(Date.UTC(year,month-1,day));
  if(actual.toISOString().slice(0,10)!==date) throw new Error('Enter a valid calibration date.');
  const anniversary=new Date(Date.UTC(year+1,month-1,Math.min(day,new Date(Date.UTC(year+1,month,0)).getUTCDate())));
  anniversary.setUTCDate(anniversary.getUTCDate()-1);return anniversary.toISOString().slice(0,10);
}
function saveReportRawData(payload,token) {
  try {
    const auth=requireSession_(token);if(!auth.ok) throw new Error(auth.message);
    const srfRow=Number(payload?.srfRow), unit=Number(payload?.unit), deviceId=String(payload?.deviceId || '');
    const srf=reportSources_().find(item=>item.row===srfRow), device=srf?.devices.find(item=>item.reportDeviceId===deviceId);
    if(!device || !Number.isInteger(unit) || unit<1 || unit>Number(device.quantity || 1)) throw new Error('The SRF device changed. Refresh the list and try again.');
    const existing=reportRawRows_().find(item=>item.srfRow===srfRow && item.deviceId===deviceId && item.unit===unit);
    if((existing && Number(payload.revision)!==existing.revision) || (!existing && Number(payload.revision || 0)!==0)) throw new Error('This raw data changed. Refresh before saving.');
    const fields=['certificateSuffix','dateReceipt','dateCalibration','condition','wiNo','methodCode','method','nomenclature','make','serialNo','codeId','rangeStart','rangeEnd','unitName','resolution','location','accuracy','temperature','humidity','temperatureStart','temperatureEnd','humidityStart','humidityEnd','parameter','remarks','calibratedBy','checkedBy'];
    const input=payload.data || {}, data={};
    for(const key of fields){data[key]=String(input[key] ?? '').trim();if(data[key].length>2000) throw new Error('A field is too long.');}
    if(data.dateCalibration) data.dueDate=reportDueDate_(data.dateCalibration); else data.dueDate='';
    if(data.dateReceipt) reportDueDate_(data.dateReceipt);
    data.standard=Array.isArray(input.standard) ? input.standard.map(value=>String(value ?? '').trim()) : [];
    if(data.standard.length>5){const iso=reportValidityIso_(data.standard[5]);if(iso)data.standard[5]=iso;}
    if(data.standard.length>8 || data.standard.some(value=>value.length>1000)) throw new Error('Invalid standard instrument.');
    if(!Array.isArray(input.readings) || input.readings.length<1 || input.readings.length>100) throw new Error('Enter between 1 and 100 measurement rows.');
    data.readings=input.readings.map(row=>{
      const result={};for(const key of ['pi','m1','m2','m3']){const value=String(row?.[key] ?? '').trim();if(value && (!Number.isFinite(Number(value)) || value.length>50)) throw new Error('Measurements must be numbers.');result[key]=value;}return result;
    });
    const json=JSON.stringify(data);if(json.length>200000) throw new Error('Raw data is too large.');
    const revision=existing ? existing.revision+1 : 1, row=[srfRow,deviceId,unit,json,revision], sheet=reportRawSheet_();
    if(existing) sheet.getRange(existing.id,1,1,row.length).setValues([row]);else sheet.appendRow(row);
    return {success:true,record:{srfRow,deviceId,unit,data,revision}};
  } catch(e){return {success:false,message:e.message};}
}

// Reference records remain in their original rows so historical documents and
// catalog backfills do not revive entries an administrator has removed.
function referenceAdmin_(token) {
  const auth = requireSession_(token);
  if (!auth.ok) throw new Error(auth.message);
  if (!isAdminRole_(auth.session)) throw new Error('Only administrators can manage reference data.');
}
function referenceSheet_(kind) {
  if (kind === 'instrument') return getInstrumentCatalogSheet_();
  if (kind !== 'state') throw new Error('Unknown reference list.');
  const sheet = book('main').getSheets().find(s => ['state_code','state_codes','statecode'].includes(normalizeHeader_(s.getName()))) || getOrCreateSheet_('State code', ['Code','State / Union Territory']);
  syncHeaderColumns_(sheet, ['Code','State / Union Territory','Active']);
  return sheet;
}
function referenceRows_(kind) {
  const sheet=referenceSheet_(kind), rows=sheet.getDataRange().getValues();
  const headers=rows[0].map(normalizeHeader_);
  const index=kind==='instrument' ? headers.indexOf('instrument_name') : headers.indexOf('code');
  const nameIndex=kind==='instrument' ? index : headers.findIndex(h=>h.includes('state') && !h.includes('code'));
  if (index<0 || nameIndex<0) throw new Error('Reference table has missing columns.');
  return rows.slice(1).map((row,i)=>({
    id:i+2, revision:digestHex_(JSON.stringify(row)),
    name:String(row[nameIndex] ?? '').trim(),
    code:kind==='state' && String(row[index] ?? '').trim() ? String(row[index]).trim().padStart(2,'0') : '',
    quotationType:String(valueAt_(row,headers.indexOf('quotation_type')) || ''),
    scope:String(valueAt_(row,headers.indexOf('scope')) || ''),
    rangeModel:String(valueAt_(row,headers.indexOf('range_model')) || ''),
    active:!isInactiveUserStatus_(valueAt_(row,headers.indexOf('active')))
  })).filter(r=>r.name && (kind!=='state' || r.code));
}
function getReferenceData(kind,token) {
  try { referenceAdmin_(token); return {success:true,records:referenceRows_(kind)}; }
  catch(e) {return {success:false,message:e.message};}
}
function saveReferenceData(kind,payload,token) {
  try {
    referenceAdmin_(token);
    const sheet=referenceSheet_(kind), rows=sheet.getDataRange().getValues(), headers=rows[0].map(normalizeHeader_);
    const existing=referenceRows_(kind), id=Number(payload?.id || 0);
    const current=id ? existing.find(r=>r.id===id) : null;
    if(id && (!current || current.revision!==payload.revision)) throw new Error('This record changed. Refresh and try again.');
    const name=String(payload?.name || '').trim();
    if(!name || name.length>200) throw new Error('Enter a name of up to 200 characters.');
    const code=String(payload?.code || '').trim();
    if(kind==='state' && !/^\d{1,2}$/.test(code)) throw new Error('State code must be one or two digits.');
    const key=kind==='state' ? code.padStart(2,'0') : normalizeHeader_(name);
    if(existing.some(r=>r.id!==id && (kind==='state' ? r.code===key : normalizeHeader_(r.name)===key))) throw new Error('A record with this '+(kind==='state'?'code':'name')+' already exists, including removed records.');
    const record=id ? rows[id-1].slice() : Array(headers.length).fill('');
    while(record.length<headers.length) record.push('');
    function put(header,value){const i=headers.indexOf(header);if(i>=0)record[i]=value;}
    if(kind==='instrument') {
      const type=String(payload?.quotationType || '').trim(), scope=String(payload?.scope || '').trim();
      if(type && type!==current?.quotationType && !['Calibration','Mapping','Service','Service & Calibration','Sales','Sales & Calibration'].includes(type)) throw new Error('Select a valid quotation type.');
      if(scope && scope!==current?.scope && !['NABL','Non-NABL/ISO'].includes(scope)) throw new Error('Select a valid scope.');
      const range=String(payload?.rangeModel || '').trim(); if(range.length>200) throw new Error('Range / model is too long.');
      put('instrument_name',name);put('quotation_type',type);put('scope',scope);put('range_model',range);
    } else {
      put('code',key);const ni=headers.findIndex(h=>h.includes('state') && !h.includes('code'));record[ni]=name;
    }
    put('active',payload?.active===false?'No':'Yes');
    if(id) {
      if(kind==='instrument' && normalizeHeader_(current.name)!==normalizeHeader_(name)) {
        const previous=rows[id-1].slice();
        while(previous.length<headers.length) previous.push('');
        previous[headers.indexOf('active')]='No';
        sheet.appendRow(previous);
      }
      sheet.getRange(id,1,1,headers.length).setValues([record]);
    } else sheet.appendRow(record);
    return {success:true,records:referenceRows_(kind)};
  } catch(e) {return {success:false,message:e.message};}
}

// Renumbering runs within the same serialized transaction as invoices and quotations.
function srfNumberInvoiceRecords_() {
  const rows=invoiceSheet_().getDataRange().getValues(), headers=rows.shift().map(normalizeHeader_);
  return rows.map(row=>{
    const json=Array.from({length:10},(_,i)=>String(valueAt_(row,headers.indexOf('record_json_'+(i+1))) || '')).join('');
    if(json) return JSON.parse(json);
    return {legacy:true,invoiceNo:valueAt_(row,headers.indexOf('invoice_no')),customerName:valueAt_(row,headers.indexOf('customer_name')),quotationNo:valueAt_(row,headers.indexOf('quotation_no')),srfNos:String(valueAt_(row,headers.indexOf('srf_nos')) || '').split(',').map(n=>n.trim()).filter(Boolean)};
  }).filter(invoice=>invoice.invoiceNo);
}
function srfNumberInvoiceMatches_(invoice,record) {
  if(invoice.legacy && invoice.srfNos?.includes(record.srfNo)) return invoiceSameCustomer_([invoice,record]);
  return invoiceSrfUsed_(Object.assign({},invoice,{archivedAt:''}),record);
}
function srfNumberRecords_() {
  const sheet=getSrfSheet_(), rows=sheet.getDataRange().getValues(), headers=rows[0].map(normalizeHeader_);
  const invoices=srfNumberInvoiceRecords_();
  const qrows=getQuotationSheet_().getDataRange().getValues(), qh=qrows.shift().map(normalizeHeader_);
  const quotes=qrows.map(row=>mapQuotationRow_(qh,row));
  return rows.slice(1).map((row,i)=> {
    const record=mapSrfRow_(headers,row);
    const invoiceNos=invoices.filter(invoice=>srfNumberInvoiceMatches_(invoice,record)).map(invoice=>invoice.invoiceNo);
    const quotationNos=quotes.filter(quote=>String(quote.srfNo || '').split(',').map(n=>n.trim()).includes(record.srfNo) && invoiceSameCustomer_([quote,record])).map(quote=>quote.quotationNo);
    if(record.quotationNo && !quotationNos.includes(record.quotationNo)) quotationNos.unshift(record.quotationNo);
    return {id:i+2,revision:digestHex_(JSON.stringify(row)),srfNo:record.srfNo,customerName:record.customerName,customerId:record.customerId,quotationNo:quotationNos.join(', '),invoiceNos};
  }).filter(record=>record.srfNo);
}
function getSrfNumberRecords(token) {
  try { referenceAdmin_(token); return {success:true,records:srfNumberRecords_()}; }
  catch(e) { return {success:false,message:e.message}; }
}
function replaceSrfReferences_(value,oldNo,newNo) {
  if(Array.isArray(value)) return value.map(item=>replaceSrfReferences_(item,oldNo,newNo));
  if(value && typeof value==='object') return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,replaceSrfReferences_(item,oldNo,newNo)]));
  if(typeof value!=='string') return value;
  const escaped=oldNo.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return value.replace(new RegExp('(^|[^A-Za-z0-9])'+escaped+'(?![A-Za-z0-9])','g'),(match,prefix)=>prefix+newNo);
}
function updateSrfNumber(payload,token) {
  try {
    referenceAdmin_(token);
    const sheet=getSrfSheet_(), rows=sheet.getDataRange().getValues(), headers=rows[0].map(normalizeHeader_), index=headers.indexOf('srf_no');
    const id=Number(payload?.id), row=rows[id-1], oldNo=String(payload?.oldNo || '').trim(), newNo=String(payload?.newNo || '').trim().toUpperCase();
    if(!row || id<2 || digestHex_(JSON.stringify(row))!==payload?.revision || String(row[index]).trim()!==oldNo) throw new Error('This SRF changed. Refresh the list and try again.');
    if(newNo.length>40 || !/^[LO]\/\d+[A-Z]*$/.test(newNo)) throw new Error('Enter a valid SRF number, such as L/2269 or O/2256N.');
    if(rows.slice(1).some(r=>String(r[index] || '').trim().toUpperCase()===newNo)) throw new Error('This new SRF number already exists and the action cannot be completed.');
    const source=mapSrfRow_(headers,row);
    const same=rows.slice(1).filter(r=>String(r[index] || '').trim().toUpperCase()===oldNo.toUpperCase()).map(r=>mapSrfRow_(headers,r));
    if(same.filter(r=>invoiceSameCustomer_([r,source])).length!==1) throw new Error('This customer has multiple records with the same SRF number. Resolve the duplicates before updating.');
    const quotes=getQuotationSheet_(), qrows=quotes.getDataRange().getValues(), qh=qrows[0].map(normalizeHeader_), qi=qh.indexOf('srf_no');
    qrows.slice(1).forEach((qrow,i)=> {
      const quote=mapQuotationRow_(qh,qrow), numbers=String(qrow[qi] || '').split(',').map(n=>n.trim());
      if(qi>=0 && numbers.includes(oldNo) && invoiceSameCustomer_([quote,source])) {
        const updated=qrow.slice(); updated[qi]=numbers.map(n=>n===oldNo?newNo:n).join(', '); quotes.getRange(i+2,1,1,updated.length).setValues([updated]);
      }
    });
    const invoices=invoiceSheet_(), irows=invoices.getDataRange().getValues(), ih=irows[0].map(normalizeHeader_);
    const jsonCols=Array.from({length:10},(_,i)=>ih.indexOf('record_json_'+(i+1)));
    irows.slice(1).forEach((irow,i)=> {
      const json=jsonCols.map(col=>String(valueAt_(irow,col) || '')).join('');
      if(!json) {
        const nos=ih.indexOf('srf_nos'), customer=ih.indexOf('customer_name');
        if(nos>=0 && String(irow[nos] || '').split(',').map(n=>n.trim()).includes(oldNo) && invoiceSameCustomer_([{customerName:valueAt_(irow,customer)},source])) {
          const copy=irow.slice();copy[nos]=replaceSrfReferences_(copy[nos],oldNo,newNo);invoices.getRange(i+2,1,1,copy.length).setValues([copy]);
        }
        return;
      }
      const invoice=JSON.parse(json);
      if(!srfNumberInvoiceMatches_(invoice,source)) return;
      const updated=replaceSrfReferences_(invoice,oldNo,newNo);
      updated.revision=Number(updated.revision || 1)+1;
      const serialized=JSON.stringify(updated);
      if(serialized.length>400000) throw new Error('An invoice is too large to update safely. No changes were saved.');
      const copy=irow.slice(), nos=ih.indexOf('srf_nos');
      if(nos>=0) copy[nos]=replaceSrfReferences_(copy[nos],oldNo,newNo);
      jsonCols.forEach((col,n)=>{if(col>=0)copy[col]=serialized.slice(n*40000,(n+1)*40000);});
      invoices.getRange(i+2,1,1,copy.length).setValues([copy]);
    });
    const changed=row.slice(); changed[index]=newNo; sheet.getRange(id,1,1,changed.length).setValues([changed]);
    const audit=getOrCreateSheet_('SRF Number Audit',['Changed At','Changed By','Old SRF No','New SRF No','Customer ID','Customer Name']);
    audit.appendRow([new Date().toISOString(),getSession_(token).email,oldNo,newNo,source.customerId,source.customerName]);
    return {success:true,records:srfNumberRecords_()};
  } catch(e) {return {success:false,message:e.message};}
}

function getExportSummaryData(token) {
  try {
    invoiceAuth_(token);
    const quotations = getQuotations(token), srfs = getSRFs(token), customers = getCustomers(token);
    for (const result of [quotations, srfs, customers]) if (!result.success) throw new Error(result.message);
    return {success:true, quotations:quotations.records, srfs:srfs.records, customers:customers.customers, invoices:invoiceRecords_()};
  } catch (e) { return {success:false, message:e.message}; }
}

export const operations = {
  getReportUncertaintyMasters,
  saveReportUncertaintyMaster,
  saveReportCalculations,
  getReportRawWorkspace,
  saveReportRawData,
  getReportMasterData,
  saveReportMasterData,
  getExportSummaryData,
  getSrfNumberRecords,
  updateSrfNumber,
  getReferenceData,
  saveReferenceData,
  requestPasswordReset,
  setPasswordFromReset,
  touchSession,
  logout,
  login,
  resumeSession,
  getEmployees,
  addEmployee,
  updateEmployee,
  setEmployeeActiveStatus,
  getSalaryEmployees,
  savePayslipHistory,
  generateSalaryAuditWorkbook,
  getCustomers,
  createCustomer,
  updateCustomer,
  getCustomerAuditLog,
  getSRFs,
  getQuotations,
  getDashboardMetrics,
  createQuotation,
  updateQuotation,
  logQuotationAction,
  getQuotationAuditLog,
  getQuotationEmailConfiguration,
  getQuotationEmailHistory,
  approveAndEmailQuotation,
  getSRFByNo,
  generateSRFFromQuotation,
  createSRF,
  getLetterheadHistory,
  saveLetterheadReports,
  getInvoiceList,
  getInvoiceWorkspace,
  getInvoiceSources,
  createInvoice,
  archiveInvoice
};
export {ensureUserSheet_, USER_HEADERS, invoiceRecords_, invoiceDeviceRows_};
