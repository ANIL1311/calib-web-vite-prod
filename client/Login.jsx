export default function Login({context}) {
  return <>
<main className="loginShell">
    <section className="brandPanel" aria-label={context.appName}>
      <div>
        <div className="brandLogo">
          <img src={context.logoUrl} alt={context.companyName + " logo"} />
        </div>
        <h1>{context.appName}</h1>
        <p>Sign in to manage service requests, reports, customer operations, quotations, invoices, and team access.</p>
      </div>

      <div className="signalGrid" aria-hidden="true">
        <div className="signal">
          <strong>Password</strong>
          <span>Secure sign in</span>
        </div>
        <div className="signal">
          <strong>Reset</strong>
          <span>Registered users only</span>
        </div>
      </div>
    </section>

    <section className="loginPanel">
      <p className="eyebrow">Secure access</p>
      <h2>Welcome back</h2>
      <p className="loginIntro">Use your registered email address and password to sign in.</p>

      <form id="loginForm" autoComplete="off" onSubmit={event=>{event.preventDefault();window.login();}}>
        <label className="field" htmlFor="email">
          Email address
          <input id="email" type="email" autoComplete="off" required />
        </label>

        <label className="field" htmlFor="password">
          Password
          <input id="password" type="password" autoComplete="off" required />
        </label>

        <div className="buttonRow">
          <button id="loginBtn" className="primaryButton" type="submit">
            Continue
          </button>
          <button className="linkButton" type="button" onClick={()=>window.showResetRequest()}>
            Reset password
          </button>
        </div>
      </form>

      <form id="resetRequestForm" style={{display:"none"}} onSubmit={event=>{event.preventDefault();window.requestPasswordReset();}}>
        <label className="field" htmlFor="resetEmail">
          Registered email address
          <input id="resetEmail" type="email" autoComplete="email" required />
        </label>

        <div className="buttonRow">
          <button id="resetRequestBtn" className="primaryButton" type="submit">
            Send reset link
          </button>
          <button className="secondaryButton" type="button" onClick={()=>window.showLoginForm()}>
            Back to sign in
          </button>
        </div>
      </form>

      <form id="setPasswordForm" style={{display:"none"}} onSubmit={event=>{event.preventDefault();window.setPassword();}}>
        <label className="field" htmlFor="newPassword">
          New password
          <input id="newPassword" type="password" autoComplete="new-password" minLength={8} required />
        </label>

        <label className="field" htmlFor="confirmPassword">
          Confirm password
          <input id="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
        </label>

        <div className="buttonRow">
          <button id="setPasswordBtn" className="primaryButton" type="submit">
            Save password
          </button>
        </div>
      </form>

      <div id="status" className="status" role="status" aria-live="polite"></div>
    </section>
  </main>

  <footer className="portalFooter">
    <span>{context.appCopyright}</span>
    <span>{context.appVersion}</span>
  </footer>
  </>;
}
