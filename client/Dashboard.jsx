export default function Dashboard({context}) {
  return <>
<header className="appBar">
    <div className="brandCluster">
      <div className="brandIcon" aria-hidden="true">
        <img src={context.logoUrl} alt="" />
      </div>
      <div className="brandText">
        <h1>{context.appName}</h1>
        <span>Calibration service workspace</span>
      </div>
    </div>

    <div className="userArea">
      <div>
        <div className="userEmail">{context.user}</div>
        <div className="userMeta">{context.role}{context.designation && <> · {context.designation}</>} · Session <span id="sessionTimeRemaining">30:00</span></div>
      </div>
      <button className="ghostButton logoutButton" type="button" onClick={()=>window.showDashboard()}>Dashboard</button>
      <button id="logoutBtn" className="ghostButton logoutButton" type="button" onClick={()=>window.logout()}>
        Logout
      </button>
    </div>
  </header>

  <main className="dashboardShell">
    <section className="overview" aria-label="Overview">
      <div id="quotationValueMetric" className="metric isLoading">
        <span>Quarterly quotation value</span>
        <strong>Loading...</strong>
        <small>Current quarter</small>
      </div>
      <div id="quotationCountMetric" className="metric isLoading">
        <span>Quarterly quotations</span>
        <strong>Loading...</strong>
        <small>Current quarter</small>
      </div>
      <div id="invoiceValueMetric" className="metric isLoading">
        <span>Quarterly invoice value</span>
        <strong>Loading...</strong>
        <small>Current quarter</small>
      </div>
      <div id="invoiceCountMetric" className="metric isLoading">
        <span>Quarterly invoices</span>
        <strong>Loading...</strong>
        <small>Current quarter</small>
      </div>
    </section>

    <section id="workspace" className="workspace">
      <aside id="moduleRail" className="moduleRail">
        <div className="railHeader">
          <h2 className="sectionTitle">Navigation</h2>
          <button id="railToggle" className="railToggle" type="button" onClick={()=>window.toggleSidebar()} aria-label="Show or hide navigation" aria-expanded="true" title="Show or hide navigation">‹</button>
        </div>
        <div className="railClock" aria-label="Current date and time in Asia Kolkata">
          <div className="railClockLabel">Local time</div>
          <div className="railClockTime"><span id="railClockTime">--:--:--</span><span className="railClockZone">IST</span></div>
          <div id="railClockDate" className="railClockDate">Loading date...</div>
        </div>
        <div className="moduleGrid">
          {context.hasFullAccess && <>
          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadQuotations)} title="Quotation">
            <span className="moduleCode">QT</span>
            <span>
              <strong>Quotation</strong>
              <span>Create quotations before generating SRFs</span>
            </span>
          </button>
          </>}

          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadSRF)} title="Service Request Form">
            <span className="moduleCode">SRF</span>
            <span>
              <strong>Service Request Form</strong>
              <span>Capture NABL and Non-NABL service requests</span>
            </span>
          </button>

          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(function(){ window.openModule('Reports', 'RP'); })} title="Reports">
            <span className="moduleCode">RP</span>
            <span>
              <strong>Reports</strong>
              <span>Review operational outputs</span>
            </span>
          </button>

          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadLetterheadSection)} title="Letter Head">
            <span className="moduleCode">LH</span>
            <span>
              <strong>Letter Head</strong>
              <span>Generate NABL and Non-NABL report PDFs</span>
            </span>
          </button>

          {context.hasFullAccess && <>
          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadCustomersModule)} title="Customers">
            <span className="moduleCode">CU</span>
            <span>
              <strong>Customers</strong>
              <span>Manage customer records</span>
            </span>
          </button>

          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadEmployees)} title="Employees">
            <span className="moduleCode">EM</span>
            <span>
              <strong>Employees</strong>
              <span>Maintain team access</span>
            </span>
          </button>

          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(function(){ window.openModule('Invoices', 'IN'); })} title="Invoices">
            <span className="moduleCode">IN</span>
            <span>
              <strong>Invoices</strong>
              <span>Track billing documents</span>
            </span>
          </button>
          </>}
          {context.isAdmin && <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadReferenceData)} title="Reference data">
            <span className="moduleCode">RD</span>
            <span><strong>Reference data</strong><span>Manage instruments and state codes</span></span>
          </button>}
          {context.hasSalaryAccess && <>
          <button className="moduleTile" type="button" onClick={()=>window.openFromSidebar(window.loadSalarySection)} title="Salary Slips">
            <span className="moduleCode">PAY</span>
            <span><strong>Salary Slips</strong><span>Generate confidential monthly payslips</span></span>
          </button>
          </>}
        </div>
      </aside>

      <section id="content" className="contentPanel" aria-live="polite" aria-busy="true">
        <div className="emptyState">
          <div>
            <h2>Workspace ready</h2>
            <p id="dashboardBootStatus">Preparing modules in the background...</p>
          </div>
        </div>
      </section>
    </section>
  </main>

  <footer className="portalFooter">
    <span>{context.appCopyright}</span>
    <span>{context.appVersion}</span>
  </footer>
  </>;
}
