// Set this to the public submission URL issued for the approved Invite form.
const inviteEndpoint = "https://formspree.io/f/mpprrgqe";
const form = document.querySelector(".invite-form");
const button = form.querySelector('button[type="submit"]');
const statusText = document.getElementById("invite-status");
const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(inviteEndpoint);
let sending = false;

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!configured || sending || !form.reportValidity()) return;
  sending = true;
  button.disabled = true;
  statusText.textContent = "Sending your invite request…";
  try {
    const response = await fetch(inviteEndpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
      credentials: "omit",
      redirect: "error"
    });
    if (!response.ok) throw new Error("Submission rejected");
    await response.json();
    location.assign(form.dataset.thankYou);
  } catch {
    statusText.textContent = "We couldn’t confirm delivery. Your answers are still here. Please try again.";
    sending = false;
    button.disabled = false;
  }
});
if (configured) {
  button.disabled = false;
  statusText.textContent = "";
}
