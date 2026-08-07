(() => {
  const route = document.body.dataset.route;
  const values = new URLSearchParams(location.hash.slice(1));
  const valid = route === "invite"
    ? /^[A-Za-z0-9_-]{43}$/.test(values.get("token") || "")
    : values.has("access_token") && values.has("refresh_token") && /^\d+$/.test(values.get("expires_in") || "");

  if (location.hash) history.replaceState(null, "", `${location.pathname}${location.search}`);
  if (valid) return;

  const english = document.getElementById("message-en");
  const hebrew = document.getElementById("message-he");
  if (english) english.textContent = route === "invite"
    ? "This invitation link is incomplete or expired. Ask the sender for a new invitation."
    : "This sign-in link is incomplete or expired. Request a new link from EZ-Mov.";
  if (hebrew) hebrew.textContent = route === "invite"
    ? "קישור ההזמנה אינו מלא או שפג תוקפו. בקשו מהשולח הזמנה חדשה."
    : "קישור ההתחברות אינו מלא או שפג תוקפו. בקשו קישור חדש מתוך EZ-Mov.";
  document.querySelectorAll("[data-valid-only]").forEach((element) => element.remove());
})();
