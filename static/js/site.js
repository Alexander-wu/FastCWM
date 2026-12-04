(() => {
  /* =========================================================
     LIVE 4-STAGE PIPELINE + CINEMATIC WIPE SCANNER CONTROLLER
     ========================================================= */
  const SCENES = {
    warehouse: {
      title: "Warehouse Forklift",
      modality: "3D Clay Block-Out Proxy",
      shortModality: "3D Clay Proxy",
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
          hud: "Δc_t: lift_mast(forklift_01, pallet_load, dz=+0.78m)",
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
          hud: "Δc_t: translate(forklift_01, dx=+2.85m, kv_cache='reuse_prefix')",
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
          hud: "Δc_t: deposit_and_retreat(dock_z=0.72m, retract_dx=-1.40m)",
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
      shortModality: "3D Clay Proxy",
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
          hud: "Δc_t: push(cargo_rover, energy_crate -> pressure_pad)",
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
          hud: "Δc_t: when(crate_on_pad) -> slide_open(blast_door, span=2.4m)",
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
          hud: "Δc_t: fly_through(patrol_drone, corridor_entry, alt=1.85m)",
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
      shortModality: "Semantic 3D Proxy",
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
          hud: "Δc_t: drive(ego_car, vel=24.5m/s, lane='center_straight')",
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
          hud: "Δc_t: steer(ego_car, yaw=-14.2°, target='right_apex')",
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
          hud: "Δc_t: hold_curve(ego_car, slip_guard=true, sink_ref=a0)",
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
      shortModality: "3D Robot Proxy",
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
          hud: "Δc_t: grasp(gripper, target='coke_can', mode='side_pinch')",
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
          hud: "Δc_t: rotate_upright(coke_can, pitch=+90.0°, contact=true)",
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
          hud: "Δc_t: release_retract(clearance_z=+0.22m, upright=true)",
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
      shortModality: "3D Normal Proxy",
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
          hud: "Δc_t: navigate(ghost_agent, avoid=['crate_a', 'crate_b'])",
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
          hud: "Δc_t: steer_to(goal='pumpkin_prop', proxy='surface_normals')",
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
          hud: "Δc_t: arrive(target='pumpkin_prop', hold_lighting=true)",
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
  let viewMode = "wipe";       // "wipe" (default) | "sbs"
  let wipeStyle = "vertical";  // "vertical" | "diagonal" | "loupe"
  let autoSweep = true;
  let activePhase = -1;
  let isScrubbing = false;
  let dragging = false;
  let sweepPhase = 0;
  let lastFrameMs = performance.now();
  let curPctX = 48;
  let curPctY = 50;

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

  const wipeStyles = document.getElementById("wipe-styles");
  const sweepBtn = document.getElementById("sweep-toggle");
  const sweepLabel = document.getElementById("sweep-label");
  const wipeHint = document.getElementById("wipe-hint");
  const wipeStage = document.getElementById("wipe-stage");
  const wipeLine = document.getElementById("wipe-line");
  const wipeKnob = document.getElementById("wipe-knob");
  const wipeRatio = document.getElementById("wipe-ratio");
  const loupeRing = document.getElementById("loupe-ring");
  const wipePillL = document.getElementById("wipe-pill-l");
  const hudCode = document.getElementById("hud-code");
  const hudChunk = document.getElementById("hud-chunk");

  function getActiveVideos() {
    return viewMode === "sbs" ? [vProxy, vRgb] : [wProxy, wRgb];
  }
  function getAllVideos() {
    return [vProxy, vRgb, wProxy, wRgb];
  }

  function setAutoSweep(on) {
    autoSweep = on;
    if (sweepBtn) sweepBtn.classList.toggle("off", !on);
    if (sweepLabel) sweepLabel.textContent = on ? "Auto-Sweep: On" : "Auto-Sweep: Off";
  }

  function applyWipeVisual(px, py) {
    curPctX = Math.min(96, Math.max(4, px));
    curPctY = Math.min(90, Math.max(10, py));

    if (wipeStyle === "vertical") {
      wProxy.style.zIndex = "1";
      wProxy.style.clipPath = "none";
      wRgb.style.zIndex = "2";
      wRgb.style.clipPath = `inset(0 0 0 ${curPctX.toFixed(2)}%)`;

      wipeLine.style.display = "block";
      wipeLine.classList.remove("diag");
      wipeLine.style.left = `${curPctX.toFixed(2)}%`;

      wipeKnob.style.display = "flex";
      wipeKnob.style.left = `${curPctX.toFixed(2)}%`;
      wipeKnob.style.top = "50%";

      wipeRatio.style.display = "block";
      const rp = Math.round(curPctX);
      wipeRatio.style.left = `${Math.min(82, Math.max(18, curPctX)).toFixed(2)}%`;
      wipeRatio.textContent = `Proxy ${rp}% · RGB ${100 - rp}%`;

      loupeRing.style.display = "none";
      wipeStage.classList.remove("loupe-mode");
    } else if (wipeStyle === "diagonal") {
      // Exact 16-degree diagonal geometry matching .scan-beam.diag (tan(16°) * H/W * 50)
      const rect = wipeStage.getBoundingClientRect();
      const aspect = rect.width > 0 ? (rect.height / rect.width) : (4 / 7);
      const tiltPct = Math.tan((16 * Math.PI) / 180) * aspect * 50;
      const topX = curPctX + tiltPct;
      const botX = curPctX - tiltPct;

      wProxy.style.zIndex = "1";
      wProxy.style.clipPath = "none";
      wRgb.style.zIndex = "2";
      wRgb.style.clipPath = `polygon(${topX.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${botX.toFixed(2)}% 100%)`;

      wipeLine.style.display = "block";
      wipeLine.classList.add("diag");
      wipeLine.style.left = `${curPctX.toFixed(2)}%`;

      wipeKnob.style.display = "flex";
      wipeKnob.style.left = `${curPctX.toFixed(2)}%`;
      wipeKnob.style.top = "50%";

      wipeRatio.style.display = "block";
      const rp = Math.round(curPctX);
      wipeRatio.style.left = `${Math.min(82, Math.max(18, curPctX)).toFixed(2)}%`;
      wipeRatio.textContent = `Diagonal Scan · ${100 - rp}% Rendered`;

      loupeRing.style.display = "none";
      wipeStage.classList.remove("loupe-mode");
    } else {
      // X-Ray Loupe: Photoreal RGB full-bleed on bottom; 3D Proxy revealed inside glowing circle!
      const isNarrow = window.innerWidth <= 820;
      const radiusPx = isNarrow ? 82 : 120;
      wRgb.style.zIndex = "1";
      wRgb.style.clipPath = "none";
      wProxy.style.zIndex = "2";
      wProxy.style.clipPath = `circle(${radiusPx}px at ${curPctX.toFixed(2)}% ${curPctY.toFixed(2)}%)`;

      wipeLine.style.display = "none";
      wipeKnob.style.display = "none";
      wipeRatio.style.display = "none";

      loupeRing.style.display = "block";
      loupeRing.style.left = `${curPctX.toFixed(2)}%`;
      loupeRing.style.top = `${curPctY.toFixed(2)}%`;
      wipeStage.classList.add("loupe-mode");
    }
  }

  function setWipeStyle(style) {
    wipeStyle = style;
    if (wipeStyles) {
      wipeStyles.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("on", b.dataset.style === style);
      });
    }
    if (wipeHint) {
      if (style === "loupe") {
        wipeHint.textContent = "Move cursor or drag to X-ray the 3D Proxy underneath";
      } else if (style === "diagonal") {
        wipeHint.textContent = "Drag horizontally for 16° diagonal neural render scan";
      } else {
        wipeHint.textContent = "Drag anywhere to peel 3D Proxy ↔ Photoreal RGB";
      }
    }
    applyWipeVisual(curPctX, curPctY);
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
    if (hudCode) hudCode.textContent = ph.hud;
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
    if (wipePillL) wipePillL.innerHTML = `3. ${s.shortModality} p<sub>t</sub>`;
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
      if (viewMode === "wipe") applyWipeVisual(curPctX, curPctY);
    });
  }

  if (wipeStyles) {
    wipeStyles.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-style]");
      if (!btn) return;
      setWipeStyle(btn.dataset.style);
    });
  }

  if (sweepBtn) {
    sweepBtn.addEventListener("click", () => {
      setAutoSweep(!autoSweep);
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

  // Pointer & hover control on Wipe Stage
  function updateFromPointer(ev) {
    const rect = wipeStage.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 100;
    const y = ((ev.clientY - rect.top) / rect.height) * 100;
    applyWipeVisual(x, y);
  }
  if (wipeStage) {
    wipeStage.addEventListener("pointerdown", (ev) => {
      dragging = true;
      setAutoSweep(false);
      wipeStage.classList.add("dragging");
      wipeStage.setPointerCapture(ev.pointerId);
      updateFromPointer(ev);
    });
    wipeStage.addEventListener("pointermove", (ev) => {
      if (dragging) {
        updateFromPointer(ev);
      } else if (wipeStyle === "loupe" && ev.pointerType === "mouse") {
        setAutoSweep(false);
        updateFromPointer(ev);
      }
    });
    wipeStage.addEventListener("pointerup", () => {
      dragging = false;
      wipeStage.classList.remove("dragging");
    });
    wipeStage.addEventListener("pointercancel", () => {
      dragging = false;
      wipeStage.classList.remove("dragging");
    });
  }

  // Main 60 fps animation loop: keep Proxy & RGB locked + drive smooth Auto-Sweep
  function syncTick(nowMs) {
    const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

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
      if (hudChunk) {
        hudChunk.textContent = `Chunk ${chunkIdx}/${s.chunks}`;
      }
      let pIdx = 0;
      for (let i = s.phases.length - 1; i >= 0; i--) {
        if (a.currentTime >= s.phases[i].t - 0.05) { pIdx = i; break; }
      }
      setPhase(pIdx);
    }

    if (viewMode === "wipe" && autoSweep && !dragging) {
      sweepPhase += dt * 0.85;
      if (wipeStyle === "loupe") {
        // Graceful smooth figure-8 X-ray orbit across the live scene
        const lx = 50 + 28 * Math.sin(sweepPhase);
        const ly = 52 + 16 * Math.sin(sweepPhase * 2);
        applyWipeVisual(lx, ly);
      } else {
        const sx = 50 + 34 * Math.sin(sweepPhase);
        applyWipeVisual(sx, 50);
      }
    }

    requestAnimationFrame(syncTick);
  }

  // Initialize hero pipeline in Wipe Scanner mode
  if (wProxy && wRgb) {
    sbsBox.style.display = "none";
    wipeBox.style.display = "block";
    setWipeStyle("vertical");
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
