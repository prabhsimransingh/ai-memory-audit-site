"use strict";
const site = window.SITE;
for (const link of document.querySelectorAll("[data-buy]")) {
  const url = site[link.dataset.buy];
  if (url) { link.href = url; link.hidden = false; }
}
if (site.monthly || site.yearly || site.lifetime) document.getElementById("soon").hidden = true;
const form = document.getElementById("waitlist");
if (site.waitlist) {
  form.hidden = false;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("status");
    status.textContent = "Sending…";
    try {
      const reply = await fetch(site.waitlist, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!reply.ok) throw new Error();
      form.reset();
      status.textContent = "Thanks. We'll email you once, when Pro goes on sale.";
    } catch { status.textContent = "That didn't send. Please try again."; }
  });
}
const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("command").textContent);
  copy.textContent = "Copied";
});
