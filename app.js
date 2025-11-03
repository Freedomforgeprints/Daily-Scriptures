(() => {
  const byId = (id) => document.getElementById(id);
  const app = document.querySelector("#app");
  const params = new URLSearchParams(location.search);
  const userTheme = (params.get("theme") || "patriotic").toLowerCase();
  const mode = (params.get("mode") || "random").toLowerCase(); // random | daily
  const forceSlug = (params.get("v") || "").toLowerCase();
  const prefersDark = matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  let highContrast = false;

  // Theme
  app.classList.add(userTheme);

  const verses = (window.DAILY_BREAD_VERSES || []);
  const refEl = byId("ref");
  const textEl = byId("text");

  function hashStr(s){
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pickVerse(){
    if (!verses.length) return null;
    // Force specific verse via slug param
    if (forceSlug) {
      const v = verses.find(x => x.slug.toLowerCase() === forceSlug);
      if (v) return v;
    }
    // Daily mode: stable selection per day
    if (mode === "daily") {
      const d = new Date();
      const key = `${d.getUTCFullYear()}-${d.getUTCMonth()+1}-${d.getUTCDate()}`;
      const idx = hashStr(key) % verses.length;
      return verses[idx];
    }
    // Default random (with minimal repetition control via sessionStorage)
    const lastSlug = sessionStorage.getItem("lastSlug");
    let choice = verses[Math.floor(Math.random() * verses.length)];
    if (verses.length > 1 && choice.slug === lastSlug) {
      choice = verses[(verses.indexOf(choice) + 1) % verses.length];
    }
    sessionStorage.setItem("lastSlug", choice.slug);
    return choice;
  }

  function render(v){
    if (!v) {
      refEl.textContent = "Daily Bread";
      textEl.textContent = "Verse list not found.";
      return;
    }
    refEl.textContent = v.ref;
    textEl.textContent = `“${v.text}”`;
    document.title = `${v.ref} · Daily Bread`;
  }

  function setContrast(){
    document.body.classList.toggle("high-contrast", highContrast);
  }

  // Controls
  byId("shuffleBtn").addEventListener("click", () => render(pickVerse()));
  byId("contrastBtn").addEventListener("click", () => { highContrast = !highContrast; setContrast(); });
  byId("shareBtn").addEventListener("click", async () => {
    const url = new URL(location.href);
    const shown = byId("ref").textContent;
    const v = verses.find(x => x.ref === shown);
    if (v) url.searchParams.set("v", v.slug);
    try{
      await navigator.clipboard.writeText(url.toString());
      alert("Link copied! You can write this to your NFC tag.");
    }catch(e){
      prompt("Copy this link:", url.toString());
    }
  });

  // Initialize
  setContrast();
  render(pickVerse());
})();
