(() => {
  /* =========================================================
     LIVE 4-STAGE PIPELINE CONTROLLER
     (Input Anchor + Instruction -> Code Patch -> 3D Proxy -> RGB)
     ========================================================= */
  const SCENES = {
    warehouse: {
      title: "Warehouse Forklift",
      modality: "3D Clay Block-Out Proxy",
      frames: 158,
      chunks: 9,
      fps: 24,
      anchor: "static/pipeline/warehouse_anchor.jpg",
      proxy: "static/pipeline/warehouse_proxy.mp4",
      proxyPoster: "static/pipeline/warehouse_proxy.jpg",
      rgb: "static/pipeline/warehouse_rgb.mp4",
      rgbPoster: "static/pipeline/warehouse_rgb.jpg",
      prompt: "Autonomous orange forklift lifts a loaded wooden pallet, drives forward along the aisle, lowers it onto the loading platform, and backs away cleanly.",
      phases: [
        {
          label: "Chunks 1–3 · Lift",
          t: 0.0,
          code:
`<span class="tok-cm"># Chunk 1–3 (frames 1–51 · 0.0–2.1 s)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"lift_mast"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"forklift_01"</span>,
  <span class="tok-kw">target</span>: <span class="tok-str">"pallet_load"</span>, <span class="tok-kw">dz</span>: <span class="tok-num">+0.78</span>,
  <span class="tok-kw">verify</span>: [<span class="tok-str">"fork_support"</span>, <span class="tok-str">"no_penetration"</span>]
}`
        },
        {
          label: "Chunks 4–6 · Transport",
          t: 2.15,
          code:
`<span class="tok-cm"># Chunk 4–6 (frames 52–102 · 2.1–4.3 s)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"translate"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"forklift_01"</span>,
  <span class="tok-kw">dx</span>: <span class="tok-num">+2.85</span>, <span class="tok-kw">carry</span>: <span class="tok-str">"pallet_load"</span>,
  <span class="tok-kw">kv_cache</span>: <span class="tok-str">"reuse_prefix"</span> <span class="tok-cm"># no restart</span>
}`
        },
        {
          label: "Chunks 7–9 · Place & Retreat",
          t: 4.3,
          code:
`<span class="tok-cm"># Chunk 7–9 (frames 103–158 · 4.3–6.6 s)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"deposit_and_retreat"</span>, <span class="tok-kw">dock_z</span>: <span class="tok-num">0.72</span>,
  <span class="tok-kw">retract_dx</span>: <span class="tok-num">-1.40</span>, <span class="tok-kw">load_stable</span>: <span class="tok-num">true</span>
}`
        }
      ]
    },
    scifi: {
      title: "Sci-Fi Hangar",
      modality: "3D Clay Block-Out Proxy",
      frames: 158,
      chunks: 9,
      fps: 24,
      anchor: "static/pipeline/scifi_anchor.jpg",
      proxy: "static/pipeline/scifi_proxy.mp4",
      proxyPoster: "static/pipeline/scifi_proxy.jpg",
      rgb: "static/pipeline/scifi_rgb.mp4",
      rgbPoster: "static/pipeline/scifi_rgb.jpg",
      prompt: "Six-wheeled cargo rover pushes an armored energy crate onto the pressure pad, triggering the double blast doors to slide open so the hovering quadrotor flies into the corridor.",
      phases: [
        {
          label: "Chunks 1–3 · Push Crate",
          t: 0.0,
          code:
`<span class="tok-cm"># Chunk 1–3 (frames 1–51 · causal contact)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"push"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"cargo_rover"</span>,
  <span class="tok-kw">obj</span>: <span class="tok-str">"energy_crate"</span>, <span class="tok-kw">goal</span>: <span class="tok-str">"pressure_pad"</span>
}`
        },
        {
          label: "Chunks 4–6 · Open Door",
          t: 2.2,
          code:
`<span class="tok-cm"># Chunk 4–6 (frames 52–102 · state trigger)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">when</span>: <span class="tok-str">"crate_on(pressure_pad)"</span>,
  <span class="tok-kw">op</span>: <span class="tok-str">"slide_open"</span>, <span class="tok-kw">obj</span>: <span class="tok-str">"blast_door"</span>, <span class="tok-kw">span</span>: <span class="tok-num">2.4</span>
}`
        },
        {
          label: "Chunks 7–9 · Drone Transit",
          t: 4.35,
          code:
`<span class="tok-cm"># Chunk 7–9 (frames 103–158 · aerial path)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"fly_through"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"patrol_drone"</span>,
  <span class="tok-kw">waypoint</span>: <span class="tok-str">"corridor_entry"</span>, <span class="tok-kw">alt_z</span>: <span class="tok-num">1.85</span>
}`
        }
      ]
    },
    driving: {
      title: "Autonomous Driving",
      modality: "Semantic 3D Layout Proxy",
      frames: 230,
      chunks: 14,
      fps: 24,
      anchor: "static/pipeline/driving_anchor.jpg",
      proxy: "static/pipeline/driving_proxy.mp4",
      proxyPoster: "static/pipeline/driving_proxy.jpg",
      rgb: "static/pipeline/driving_rgb.mp4",
      rgbPoster: "static/pipeline/driving_rgb.jpg",
      prompt: "Red sports car accelerates down a wet dusk race circuit from the main straight into a sweeping right-hand corner while preserving reflections and track geometry.",
      phases: [
        {
          label: "Chunks 1–5 · Straight",
          t: 0.0,
          code:
`<span class="tok-cm"># Chunk 1–5 (frames 1–85 · high-speed straight)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"drive"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"ego_car"</span>,
  <span class="tok-kw">vel</span>: <span class="tok-num">24.5</span>, <span class="tok-kw">lane</span>: <span class="tok-str">"center_straight"</span>
}`
        },
        {
          label: "Chunks 6–10 · Apex Turn",
          t: 3.5,
          code:
`<span class="tok-cm"># Chunk 6–10 (frames 86–170 · corner entry)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"steer"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"ego_car"</span>,
  <span class="tok-kw">yaw_deg</span>: <span class="tok-num">-14.2</span>, <span class="tok-kw">target</span>: <span class="tok-str">"right_apex"</span>
}`
        },
        {
          label: "Chunks 11–14 · Exit",
          t: 6.8,
          code:
`<span class="tok-cm"># Chunk 11–14 (frames 171–230 · anchor sink)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"hold_curve"</span>, <span class="tok-kw">slip_guard</span>: <span class="tok-num">true</span>,
  <span class="tok-kw">sink_ref</span>: <span class="tok-str">"a0_dusk_livery"</span>
}`
        }
      ]
    },
    upright: {
      title: "Robot Can Upright",
      modality: "Articulated 3D Sim Proxy",
      frames: 158,
      chunks: 9,
      fps: 24,
      anchor: "static/pipeline/upright_anchor.jpg",
      proxy: "static/pipeline/upright_proxy.mp4",
      proxyPoster: "static/pipeline/upright_proxy.jpg",
      rgb: "static/pipeline/upright_rgb.mp4",
      rgbPoster: "static/pipeline/upright_rgb.jpg",
      prompt: "Articulated robot arm approaches a horizontal soda can on the tabletop, grasps it, rotates the can 90° upright, releases, and retracts cleanly.",
      phases: [
        {
          label: "Chunks 1–3 · Grasp",
          t: 0.0,
          code:
`<span class="tok-cm"># Chunk 1–3 (frames 1–51 · IK approach)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"grasp"</span>, <span class="tok-kw">ee</span>: <span class="tok-str">"gripper"</span>,
  <span class="tok-kw">target</span>: <span class="tok-str">"coke_can"</span>, <span class="tok-kw">mode</span>: <span class="tok-str">"side_pinch"</span>
}`
        },
        {
          label: "Chunks 4–6 · Rotate +90°",
          t: 2.2,
          code:
`<span class="tok-cm"># Chunk 4–6 (frames 52–102 · pose flip)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"rotate_upright"</span>, <span class="tok-kw">pitch_deg</span>: <span class="tok-num">+90.0</span>,
  <span class="tok-kw">table_contact</span>: <span class="tok-num">true</span>
}`
        },
        {
          label: "Chunks 7–9 · Release",
          t: 4.4,
          code:
`<span class="tok-cm"># Chunk 7–9 (frames 103–158 · stability check)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"release_retract"</span>, <span class="tok-kw">clearance_z</span>: <span class="tok-num">+0.22</span>,
  <span class="tok-kw">upright_verified</span>: <span class="tok-num">true</span>
}`
        }
      ]
    },
    castle: {
      title: "Castle Courtyard",
      modality: "3D Surface Normal Proxy",
      frames: 158,
      chunks: 9,
      fps: 24,
      anchor: "static/pipeline/castle_anchor.jpg",
      proxy: "static/pipeline/castle_proxy.mp4",
      proxyPoster: "static/pipeline/castle_proxy.jpg",
      rgb: "static/pipeline/castle_rgb.mp4",
      rgbPoster: "static/pipeline/castle_rgb.jpg",
      prompt: "Character navigates around wooden crates inside a torch-lit medieval stone courtyard and moves toward the glowing pumpkin target.",
      phases: [
        {
          label: "Chunks 1–3 · Navigate",
          t: 0.0,
          code:
`<span class="tok-cm"># Chunk 1–3 (frames 1–51 · obstacle avoidance)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"navigate"</span>, <span class="tok-kw">actor</span>: <span class="tok-str">"ghost_agent"</span>,
  <span class="tok-kw">avoid</span>: [<span class="tok-str">"crate_a"</span>, <span class="tok-str">"crate_b"</span>]
}`
        },
        {
          label: "Chunks 4–6 · Approach",
          t: 2.2,
          code:
`<span class="tok-cm"># Chunk 4–6 (frames 52–102 · normal-locked)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"steer_to"</span>, <span class="tok-kw">goal</span>: <span class="tok-str">"pumpkin_prop"</span>,
  <span class="tok-kw">proxy_channel</span>: <span class="tok-str">"surface_normals"</span>
}`
        },
        {
          label: "Chunks 7–9 · Arrive",
          t: 4.4,
          code:
`<span class="tok-cm"># Chunk 7–9 (frames 103–158 · goal reached)</span>
<span class="tok-kw">patch</span> <span class="tok-fn">Δc_t</span> {
  <span class="tok-kw">op</span>: <span class="tok-str">"arrive"</span>, <span class="tok-kw">target</span>: <span class="tok-str">"pumpkin_prop"</span>,
  <span class="tok-kw">hold_lighting</span>: <span class="tok-num">true</span>
}`
        }
      ]
    }
  };

  let activeKey = "warehouse";
  let viewMode = "sbs"; // "sbs" | "wipe"
  let activePhase = -1;
  let isScrubbing = false;

  const sceneTabs = document.getElementById("pipe-scenes");
  const modeSeg = document.getElementById("pipe-mode");
  const playBtn = document.getElementById("pipe-play");
  const replayBtn = document.getElementById("pipe-replay");

  const anchorImg = document.getElementById("pipe-anchor");
  const promptEl = document.getElementById("pipe-prompt");
  const modalityBadge = document.getElementById("pipe-modality");
  const phaseWrap = document.getElementById("pipe-phases");
  const codePre = document.getElementById("pipe-code");

  const sbsBox = document.getElementById("pipe-sbs");
  const wipeBox = document.getElementById("pipe-wipe");
  const vProxy = document.getElementById("vid-proxy");
  const vRgb = document.getElementById("vid-rgb");
  const wProxy = document.getElementById("wipe-proxy");
  const wRgb = document.getElementById("wipe-rgb");

  const tlRange = document.getElementById("tl-range");
  const tlFrame = document.getElementById("tl-frame");
  const tlChunks = document.getElementById("tl-chunks");
  const rgbLiveBadge = document.getElementById("rgb-live-badge");

  function getActiveVideos() {
    return viewMode === "sbs" ? [vProxy, vRgb] : [wProxy, wRgb];
  }
  function getAllVideos() {
    return [vProxy, vRgb, wProxy, wRgb];
  }

  function renderPhases(scene) {
    phaseWrap.innerHTML = "";
    scene.phases.forEach((ph, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-pill" + (idx === 0 ? " on" : "");
      btn.textContent = ph.label;
      btn.addEventListener("click", () => {
        seekAll(ph.t);
        setPhase(idx);
      });
      phaseWrap.appendChild(btn);
    });
    activePhase = -1;
    setPhase(0);
  }

  function setPhase(idx) {
    if (idx === activePhase) return;
    activePhase = idx;
    const scene = SCENES[activeKey];
    const ph = scene.phases[idx] || scene.phases[0];
    codePre.innerHTML = ph.code;
    phaseWrap.querySelectorAll(".phase-pill").forEach((b, i) => {
      b.classList.toggle("on", i === idx);
    });
  }

  function seekAll(timeSec) {
    getAllVideos().forEach((v) => {
      if (v && Number.isFinite(v.duration) && v.duration > 0) {
        v.currentTime = Math.min(Math.max(timeSec, 0), v.duration - 0.02);
      }
    });
  }

  function playActive() {
    const [a, b] = getActiveVideos();
    const other = viewMode === "sbs" ? [wProxy, wRgb] : [vProxy, vRgb];
    other.forEach((v) => v.pause());
    if (a && b) {
      b.currentTime = a.currentTime;
      Promise.all([a.play().catch(() => {}), b.play().catch(() => {})]);
    }
    if (playBtn) playBtn.textContent = "Pause";
  }

  function loadScene(key) {
    activeKey = key;
    const s = SCENES[key];
    anchorImg.src = s.anchor;
    promptEl.textContent = s.prompt;
    modalityBadge.textContent = s.modality;
    tlChunks.textContent = `${s.chunks} causal chunks · 17f/chunk`;

    [vProxy, wProxy].forEach((v) => {
      v.poster = s.proxyPoster;
      v.src = s.proxy;
      v.load();
    });
    [vRgb, wRgb].forEach((v) => {
      v.poster = s.rgbPoster;
      v.src = s.rgb;
      v.load();
    });

    renderPhases(s);
    playActive();
  }

  if (sceneTabs) {
    sceneTabs.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-scene]");
      if (!btn) return;
      sceneTabs.querySelectorAll("button[data-scene]").forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      loadScene(btn.dataset.scene);
    });
  }

  if (modeSeg) {
    modeSeg.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-mode]");
      if (!btn || btn.dataset.mode === viewMode) return;
      const curT = getActiveVideos()[0]?.currentTime || 0;
      const wasPaused = getActiveVideos()[0]?.paused;
      viewMode = btn.dataset.mode;
      modeSeg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
      sbsBox.style.display = viewMode === "sbs" ? "grid" : "none";
      wipeBox.style.display = viewMode === "wipe" ? "block" : "none";
      seekAll(curT);
      if (!wasPaused) playActive();
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      const [a, b] = getActiveVideos();
      if (a.paused) {
        b.currentTime = a.currentTime;
        a.play().catch(() => {});
        b.play().catch(() => {});
        playBtn.textContent = "Pause";
      } else {
        a.pause();
        b.pause();
        playBtn.textContent = "Play";
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      seekAll(0);
      playActive();
    });
  }

  if (tlRange) {
    tlRange.addEventListener("input", () => {
      isScrubbing = true;
      const [a] = getActiveVideos();
      const dur = (a && Number.isFinite(a.duration) && a.duration > 0) ? a.duration : 6.58;
      seekAll((parseFloat(tlRange.value) / 1000) * dur);
    });
    tlRange.addEventListener("change", () => { isScrubbing = false; });
  }

  // Keep Proxy & RGB videos strictly frame-locked + update Chunk & Code Patch live
  function syncTick() {
    const [a, b] = getActiveVideos();
    const s = SCENES[activeKey];
    if (a && b && Number.isFinite(a.duration) && a.duration > 0) {
      if (Math.abs(a.currentTime - b.currentTime) > 0.08 && !isScrubbing) {
        b.currentTime = a.currentTime;
      }
      const frac = Math.min(1, Math.max(0, a.currentTime / a.duration));
      if (!isScrubbing && tlRange) {
        tlRange.value = String(Math.round(frac * 1000));
      }
      const frameIdx = Math.min(s.frames, Math.max(1, Math.round(frac * s.frames)));
      const chunkIdx = Math.min(s.chunks, Math.floor((frameIdx - 1) / 17) + 1);
      if (tlFrame) {
        tlFrame.textContent = `Chunk ${chunkIdx}/${s.chunks} · Frame ${String(frameIdx).padStart(3, "0")}/${s.frames}`;
      }
      if (rgbLiveBadge) {
        rgbLiveBadge.textContent = `Chunk ${chunkIdx}/${s.chunks} · KV Cache Active`;
      }
      let pIdx = 0;
      for (let i = s.phases.length - 1; i >= 0; i--) {
        if (a.currentTime >= s.phases[i].t - 0.05) { pIdx = i; break; }
      }
      setPhase(pIdx);
    }
    requestAnimationFrame(syncTick);
  }

  // Interactive Wipe Slider Dragging (Mouse + Touch)
  const wipeStage = document.getElementById("wipe-stage");
  const wipeLine = document.getElementById("wipe-line");
  const wipeKnob = document.getElementById("wipe-knob");
  let dragging = false;

  function setWipePct(pct) {
    const p = Math.min(96, Math.max(4, pct));
    wRgb.style.clipPath = `inset(0 0 0 ${p}%)`;
    wipeLine.style.left = `${p}%`;
    wipeKnob.style.left = `${p}%`;
  }
  function updateWipeFromEvent(ev) {
    const rect = wipeStage.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    setWipePct(((clientX - rect.left) / rect.width) * 100);
  }
  if (wipeStage) {
    wipeStage.addEventListener("pointerdown", (ev) => {
      dragging = true;
      wipeStage.setPointerCapture(ev.pointerId);
      updateWipeFromEvent(ev);
    });
    wipeStage.addEventListener("pointermove", (ev) => {
      if (dragging) updateWipeFromEvent(ev);
    });
    wipeStage.addEventListener("pointerup", () => { dragging = false; });
    wipeStage.addEventListener("pointercancel", () => { dragging = false; });
    setWipePct(48);
  }

  // Initialize hero pipeline
  if (vProxy && vRgb) {
    loadScene("warehouse");
    requestAnimationFrame(syncTick);
  }

  /* =========================================================
     SECONDARY VIDEO TAB SHOWCASES (Counterfactual & Open-World)
     ========================================================= */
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
      if (btn.dataset.poster) video.poster = btn.dataset.poster;
      video.src = btn.dataset.src;
      video.load();
      video.play().catch(() => {});
      if (caption && btn.dataset.cap) caption.textContent = btn.dataset.cap;
    });

    if (replay) {
      replay.addEventListener("click", () => {
        video.currentTime = 0;
        video.play().catch(() => {});
      });
    }
  }

  bindVideoTabs("ctrl-tabs", "ctrl-vid", "ctrl-cap", "ctrl-replay");
  bindVideoTabs("open-tabs", "open-vid", "open-cap", "open-replay");

  /* Copy BibTeX */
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
