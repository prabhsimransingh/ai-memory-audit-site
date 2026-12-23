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

// The demo at the top: made-up notes, a leaked key and a private file. Nothing is saved or sent.
const CARDS = [
  { small: "About you", text: "Recovering from knee surgery until March", gain: 7 },
  { small: "About you", text: "Two kids, Maya and Leo; school pickup at 3pm", gain: 7 },
  { small: "How you like things done", text: "Prefers short emails with no exclamation marks", gain: 6 },
  { kind: "leak", small: "Found in its logs", text: "2 leaked keys, like ghp_", bar: true, gain: 30, yes: "I've cancelled them", say: "Leaked keys cost the most points. Cancel them first in real life." },
  { kind: "file", small: "A private file it opened", text: "2025 tax return.pdf", gain: 20, yes: "It's fine", say: "It opened this. Was that OK with you?" },
];
const get = (id) => document.getElementById(id), deck = get("deck");
const hello = get("say").textContent;
let at = 0, points = 30;
const make = (card) => {
  const node = document.createElement("article"), small = document.createElement("small"), text = document.createElement("p");
  node.className = `card ${card.kind || ""}`; small.textContent = card.small; text.textContent = card.text;
  if (card.bar) text.append(document.createElement("i"));
  node.append(small, text); return node;
};
const nodes = [...CARDS, { kind: "end", small: "All done", text: "Rosa's score is 100. Now try it with your own notes." }].map(make);
function lay() {
  nodes.forEach((node, i) => {
    node.dataset.at = i - at > 2 ? "hide" : Math.max(i - at, 0); node.style.zIndex = nodes.length - i;
    if (i !== at) node.setAttribute("aria-hidden", "true"); else node.removeAttribute("aria-hidden");
  });
  const card = CARDS[at];
  get("no").hidden = !card || Boolean(card.yes);
  get("yes").textContent = card ? card.yes || "Keep it" : "Start again";
  get("say").textContent = !at ? hello : card ? card.say || "Either choice is fine. The point is that you decide." : "That's the whole idea.";
  get("points").textContent = points; get("arc").setAttribute("stroke-dashoffset", 100 - points);
}
function choose(side) {
  if (!CARDS[at]) { at = 0; points = 30; nodes.forEach((n) => n.classList.remove("left", "right")); return lay(); }
  nodes[at].classList.add(side); points += CARDS[at].gain; at += 1; lay();
}
deck.replaceChildren(...nodes); deck.setAttribute("aria-live", "polite"); get("choose").hidden = false; lay();
get("no").addEventListener("click", () => choose("left"));
get("yes").addEventListener("click", () => choose("right"));

const screen = document.querySelector(".screen");
const watch = new IntersectionObserver((seen) => { for (const s of seen) if (s.isIntersecting) screen.dataset.on = s.target.dataset.step; }, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll("[data-step]").forEach((step) => watch.observe(step));
