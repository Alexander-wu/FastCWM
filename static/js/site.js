(() => {
  function bindVideoTabs(tabsId, videoId, captionId, replayId) {
    const tabs = document.getElementById(tabsId);
    const video = document.getElementById(videoId);
    const caption = document.getElementById(captionId);
    const replay = document.getElementById(replayId);
    if (!tabs || !video) return;

    tabs.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-src]");
      if (!btn) return;
      tabs.querySelectorAll("button[data-src]").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      const src = btn.dataset.src;
      const poster = btn.dataset.poster || "";
      const cap = btn.dataset.cap || "";
      if (poster) video.poster = poster;
      video.src = src;
      video.load();
      video.play().catch(() => {});
      if (caption && cap) caption.textContent = cap;
    });

    if (replay) {
      replay.addEventListener("click", () => {
        video.currentTime = 0;
        video.play().catch(() => {});
      });
    }
  }

  bindVideoTabs("paired-tabs", "paired-vid", "paired-cap", "paired-replay");
  bindVideoTabs("ctrl-tabs", "ctrl-vid", "ctrl-cap", "ctrl-replay");
  bindVideoTabs("open-tabs", "open-vid", "open-cap", "open-replay");

  const copyBtn = document.getElementById("copy-bib");
  const bibCode = document.getElementById("bib-code");
  if (copyBtn && bibCode) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibCode.textContent.trim());
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
      } catch {
        copyBtn.textContent = "Copy";
      }
    });
  }
})();
