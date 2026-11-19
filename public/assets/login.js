const RESET_TOKEN = new URLSearchParams(location.search).get("resetToken") || "";
    const loginForm = document.getElementById("loginForm");
    const resetRequestForm = document.getElementById("resetRequestForm");
    const setPasswordForm = document.getElementById("setPasswordForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("loginBtn");
    const resetEmailInput = document.getElementById("resetEmail");
    const resetRequestButton = document.getElementById("resetRequestBtn");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const setPasswordButton = document.getElementById("setPasswordBtn");
    const statusBox = document.getElementById("status");

    function setStatus(message, type) {
      statusBox.textContent = message || "";
      statusBox.className = "status" + (type ? " " + type : "");
    }

    function showOnly(form) {
      loginForm.style.display = form === loginForm ? "" : "none";
      resetRequestForm.style.display = form === resetRequestForm ? "" : "none";
      setPasswordForm.style.display = form === setPasswordForm ? "" : "none";
    }

    function showLoginForm() {
      showOnly(loginForm);
      setStatus("");
      emailInput.focus();
    }

    function showResetRequest() {
      resetEmailInput.value = emailInput.value.trim();
      showOnly(resetRequestForm);
      setStatus("Enter your registered email address to receive a reset link.");
      resetEmailInput.focus();
    }

    function showSetPasswordForm() {
      showOnly(setPasswordForm);
      setStatus("Enter a new password for your account.");
      newPasswordInput.focus();
    }

    function setBusy(button, isBusy, busyText, readyText) {
      button.disabled = isBusy;
      button.textContent = isBusy ? busyText : readyText;
    }

    function openDashboard() {
      window.location.replace("/");
    }

    function login() {
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email || !password) {
        setStatus("Enter email and password.", "error");
        return;
      }

      setStatus("Signing in...");
      setBusy(loginButton, true, "Signing in...", "Continue");

      portalRpc
        .withSuccessHandler(function(response) {
          setBusy(loginButton, false, "Signing in...", "Continue");

          if (!response || !response.success) {
            setStatus((response && response.message) || "Invalid email or password.", "error");
            passwordInput.focus();
            return;
          }

          sessionStorage.setItem("calibUser", email);
          sessionStorage.setItem("calibRole", response.role || "User");
          sessionStorage.setItem("calibDesignation", response.designation || "");
          sessionStorage.setItem("calibSessionToken", response.sessionToken || "");
          setStatus("Opening your workspace...");
          openDashboard(response.sessionToken || "");
        })
        .withFailureHandler(function() {
          setBusy(loginButton, false, "Signing in...", "Continue");
          setStatus("Unable to complete login. Try again.", "error");
        })
        .login(email, password);
    }

    function requestPasswordReset() {
      const email = resetEmailInput.value.trim();

      if (!email) {
        setStatus("Enter your registered email address.", "error");
        resetEmailInput.focus();
        return;
      }

      setStatus("Sending reset link...");
      setBusy(resetRequestButton, true, "Sending...", "Send reset link");

      portalRpc
        .withSuccessHandler(function(response) {
          setBusy(resetRequestButton, false, "Sending...", "Send reset link");

          if (response && response.success) {
            setStatus(response.message || "Reset link sent.", "success");
            return;
          }

          setStatus((response && response.message) || "Unable to send reset link.", "error");
        })
        .withFailureHandler(function() {
          setBusy(resetRequestButton, false, "Sending...", "Send reset link");
          setStatus("Unable to contact the server. Try again.", "error");
        })
        .requestPasswordReset(email);
    }

    function setPassword() {
      const password = newPasswordInput.value;
      const confirmPassword = confirmPasswordInput.value;

      if (!password || !confirmPassword) {
        setStatus("Enter and confirm your password.", "error");
        return;
      }

      setStatus("Saving password...");
      setBusy(setPasswordButton, true, "Saving...", "Save password");

      portalRpc
        .withSuccessHandler(function(response) {
          setBusy(setPasswordButton, false, "Saving...", "Save password");

          if (response && response.success) {
            setStatus(response.message || "Password updated.", "success");
            history.replaceState(null, "", "/");
            showOnly(loginForm);
            passwordInput.focus();
            return;
          }

          setStatus((response && response.message) || "Unable to update password.", "error");
        })
        .withFailureHandler(function() {
          setBusy(setPasswordButton, false, "Saving...", "Save password");
          setStatus("Unable to contact the server. Try again.", "error");
        })
        .setPasswordFromReset(RESET_TOKEN, password, confirmPassword);
    }

    if (RESET_TOKEN) {
      showSetPasswordForm();
    }
