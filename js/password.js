/* ==========================================================================
   NUMERIC PIN LOCK (READS FROM config.js)
   ========================================================================== */
const PIN_CODE = String(window.CONFIG?.pinCode || "24434");
const PIN_SESSION_KEY = "hasir_bhubon_unlocked";

const lockScreen = document.getElementById("lock-screen");
const mainApp = document.getElementById("main-app");
const lockForm = document.getElementById("lock-form");
const pinInput = document.getElementById("pin-input");
const pinMsg = document.getElementById("pin-msg");
const lockNowBtn = document.getElementById("lock-now");

function openVault() {
  sessionStorage.setItem(PIN_SESSION_KEY, "1");
  lockScreen.classList.add("is-hidden");
  mainApp.classList.remove("is-hidden");
}

function closeVault() {
  sessionStorage.removeItem(PIN_SESSION_KEY);
  pinInput.value = "";
  pinMsg.textContent = "";
  mainApp.classList.add("is-hidden");
  lockScreen.classList.remove("is-hidden");
}

pinInput.addEventListener("input", () => {
  pinInput.value = pinInput.value.replace(/\D/g, "");
});

lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = pinInput.value.replace(/\D/g, "");

  if (val === PIN_CODE) {
    pinMsg.textContent = "";
    openVault();
  } else {
    pinMsg.textContent = "ভুল নম্বর! আবার চেষ্টা করো।";
    pinInput.classList.remove("shake");
    void pinInput.offsetWidth;
    pinInput.classList.add("shake");
    pinInput.value = "";
    pinInput.focus();
  }
});

if (lockNowBtn) {
  lockNowBtn.addEventListener("click", closeVault);
}

if (sessionStorage.getItem(PIN_SESSION_KEY) === "1") {
  openVault();
}