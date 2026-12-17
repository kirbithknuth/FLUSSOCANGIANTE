(() => {
  const tg = window.Telegram?.WebApp;
  const STORAGE_KEY = "flusso_cangiante_save_v2";
  const ARCHIVE_KEY = "flusso_cangiante_archive_v2";

  const chapterCache = {};
  let state = createDefaultState();
  let archive = loadArchiveSync();
  let settings = { crt: true, typewriter: true, audio: true };
  let typingToken = 0;
  let isTyping = false;

  // --- INIZIALIZZAZIONE TELEGRAM ---
  function initTelegram() {
    if (!tg) return;
    tg.ready();
    tg.expand();
    try {
      tg.setHeaderColor("#06080a");
      tg.setBackgroundColor("#06080a");
    } catch (_) {}

    tg.BackButton.onClick(() => {
      if (!document.getElementById("modal-backdrop").classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  function haptic(type = "light") {
    if (!tg?.HapticFeedback) return;
    try {
      if (["error", "success", "warning"].includes(type)) {
        tg.HapticFeedback.notificationOccurred(type);
      } else {
        tg.HapticFeedback.impactOccurred(type);
      }
    } catch (_) {}
  }

  // --- PERSISTENZA (localStorage + Telegram CloudStorage) ---
  function createDefaultState() {
    return {
      currentChapter: "chapter_1.json",
      currentNodeId: "flusso_cangiante_start",
      inventory: [],
      knowledge: [],
      statuses: [],
      mentalStability: 100,
      stats: { sintonia: 25, logica: 30, percezione: 40 },
      visitedNodes: [],
      collectedHotspots: [],
      choicesCount: 0,
      updatedAt: Date.now()
    };
  }

  function loadArchiveSync() {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      return raw ? JSON.parse(raw) : { unlockedEndings: [] };
    } catch (_) {
      return { unlockedEndings: [] };
    }
  }

  function saveState() {
    state.updatedAt = Date.now();
    const json = JSON.stringify(state);
    try {
      localStorage.setItem(STORAGE_KEY, json);
    } catch (_) {}

    if (tg?.CloudStorage && tg.isVersionAtLeast?.("6.9")) {
      try {
        tg.CloudStorage.setItem(STORAGE_KEY, json, () => {});
      } catch (_) {}
    }
  }

  function saveArchive() {
    const json = JSON.stringify(archive);
    try {
      localStorage.setItem(ARCHIVE_KEY, json);
    } catch (_) {}

    if (tg?.CloudStorage && tg.isVersionAtLeast?.("6.9")) {
      try {
        tg.CloudStorage.setItem(ARCHIVE_KEY, json, () => {});
      } catch (_) {}
    }
  }

  function loadInitialState() {
    return new Promise((resolve) => {
      let localState = null;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) localState = JSON.parse(raw);
      } catch (_) {}

      if (tg?.CloudStorage && tg.isVersionAtLeast?.("6.9")) {
        try {
          tg.CloudStorage.getItem(STORAGE_KEY, (err, cloudVal) => {
            if (!err && cloudVal) {
              try {
                const cloudState = JSON.parse(cloudVal);
                if (!localState || (cloudState.updatedAt || 0) >= (localState.updatedAt || 0)) {
                  localState = cloudState;
                }
              } catch (_) {}
            }
            resolve(localState || createDefaultState());
          });
          return;
        } catch (_) {}
      }
      resolve(localState || createDefaultState());
    });
  }

  function hydrateCloudArchive() {
    if (tg?.CloudStorage && tg.isVersionAtLeast?.("6.9")) {
      try {
        tg.CloudStorage.getItem(ARCHIVE_KEY, (err, cloudVal) => {
          if (!err && cloudVal) {
            try {
              const cloudArch = JSON.parse(cloudVal);
              const merged = new Set([...(archive.unlockedEndings || []), ...(cloudArch.unlockedEndings || [])]);
              archive.unlockedEndings = Array.from(merged);
            } catch (_) {}
          }
        });
      } catch (_) {}
    }
  }

  // --- CARICAMENTO CAPITOLI JSON ---
  async function loadChapter(filename) {
    if (chapterCache[filename]) return chapterCache[filename];

    const paths = [`./data/${filename}`, `./${filename}`];
    for (const url of paths) {
      try {
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          chapterCache[filename] = data;
          return data;
        }
      } catch (_) {}
    }
    throw new Error(`Impossibile caricare ${filename}. Controlla che il file sia in /data/ o nella root.`);
  }

  function getActForNode(chapter, nodeId) {
    const exact = GAME_DATA.ACTS.find((a) => a.nodes.includes(nodeId));
    if (exact) return exact;
    return GAME_DATA.ACTS.find((a) => a.chapter === chapter) || GAME_DATA.ACTS[0];
  }

  // --- CALCOLO AUTOMATICO STABILITÀ & STATISTICHE ---
  function clampStability(val) {
    return Math.max(0, Math.min(100, Math.round(val)));
  }

  function applyStabilityDelta(delta, notifications) {
    if (!delta) return;
    let effective = delta;
    // Scudo mentale e Frammento di frattura riducono i danni psichici
    if (delta < 0) {
      if (state.statuses.includes("scudo_mentale_attivo")) {
        effective = Math.round(effective * 0.5);
      }
      if (state.inventory.includes("frammento_frattura_stabile")) {
        effective = Math.min(-2, effective + 3);
      }
    }
    const prev = state.mentalStability;
    state.mentalStability = clampStability(prev + effective);
    const diff = state.mentalStability - prev;
    if (diff !== 0) {
      const sign = diff > 0 ? "+" : "";
      notifications.push(`🧠 Stabilità Psichica: ${sign}${diff}%`);
    }
  }

  function awardItem(itemId, notifications) {
    if (!itemId) return;
    const list = Array.isArray(itemId) ? itemId : [itemId];
    list.forEach((id) => {
      if (!state.inventory.includes(id)) {
        state.inventory.push(id);
        const meta = GAME_DATA.ITEMS[id];
        notifications.push(`🎒 Oggetto ottenuto: ${meta ? `[${meta.cls}] ${meta.name}` : id}`);
        window.SynthAudio.unlock();
        haptic("success");
      }
    });
  }

  function awardStatus(statusId, notifications) {
    if (!statusId) return;
    const list = Array.isArray(statusId) ? statusId : [statusId];
    list.forEach((id) => {
      if (!state.statuses.includes(id)) {
        state.statuses.push(id);
        const meta = GAME_DATA.STATUSES[id];
        notifications.push(`${meta?.symbol || "🌀"} Nuovo Stato: ${meta ? meta.name : id}`);

        const rule = GAME_DATA.STATUS_RULES[id];
        if (rule) {
          if (rule.stability) applyStabilityDelta(rule.stability, notifications);
          if (rule.sintonia) state.stats.sintonia = Math.max(0, state.stats.sintonia + rule.sintonia);
          if (rule.logica) state.stats.logica = Math.max(0, state.stats.logica + rule.logica);
          if (rule.percezione) state.stats.percezione = Math.max(0, state.stats.percezione + rule.percezione);
        }

        if (meta?.type === "debuff") {
          window.SynthAudio.glitch();
          haptic("warning");
        } else {
          window.SynthAudio.unlock();
          haptic("success");
        }
      }
    });
  }

  function awardChoiceStatGrowth(choiceText) {
    const t = choiceText.toLowerCase();
    if (/(analiz|diagnostic|decodific|codic|dati|server|backdoor|logic|vettor)/.test(t)) {
      state.stats.logica += 3;
    } else if (/(empati|sincroniz|sintoniz|flusso|lenire|compassion|medit|armon)/.test(t)) {
      state.stats.sintonia += 3;
    } else if (/(osserva|esplora|cerca|esamina|rifless|pruden|scruta|attento)/.test(t)) {
      state.stats.percezione += 3;
    }
  }

  // --- FILTRI COGNITIVI SUL TESTO NARRATIVO ---
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(rawText) {
    let text = escapeHtml(rawText);
    // *parola* -> <em>parola</em>
    text = text.replace(/\*([^*]+)\*/g, '<em class="narrative-em">$1</em>');

    const hasParanoia = state.statuses.includes("paranoia_cronica");
    const hasEmpatia = state.statuses.includes("empatia_espansa");
    const hasTrauma = state.statuses.includes("trauma_logico");
    const hasFrammentazione = state.statuses.includes("frammentazione_io");
    const hasInstabilita = state.statuses.includes("instabilita_temporale");
    const hasFede = state.statuses.includes("fede_sintetica");
    const hasScudo = state.statuses.includes("scudo_mentale_attivo");

    // 1. Paranoia Cronica: evidenzia minacce e sguardi
    if (hasParanoia) {
      text = text.replace(
        /\b(occhi|osservato|Guardiano|OmniCorp|ombra|cacciatori|vuoto|vulnerabile|sospetto|traccia|minaccia|allarme)\b/gi,
        '<span class="paranoia-highlight">$1</span>'
      );
    }

    // 2. Empatia Espansa: illumina parole di risonanza
    if (hasEmpatia) {
      text = text.replace(
        /\b(Flusso|risonanza|eco|coscienza|armonia|dolore|compassione|melodia|sogni)\b/gi,
        '<span class="empathy-highlight">$1</span>'
      );
    }

    // 3. Frammentazione dell'Io: sdoppia identità/pronomi occasionali
    if (hasFrammentazione) {
      let count = 0;
      text = text.replace(/\b(tu|tuo|tua|sei)\b/gi, (m) => {
        count++;
        if (count % 3 === 1) return `${m} <span class="temporal-flicker">[noi]</span>`;
        return m;
      });
    }

    // 4. Instabilità Temporale: incrina termini temporali/spaziali
    if (hasInstabilita) {
      const swaps = {
        "ora": "ora/allora",
        "prima": "prima/dopo",
        "realtà": "realtà/eco",
        "tempo": "tempo/ciclo",
        "presente": "presente/residuo"
      };
      text = text.replace(/\b(ora|prima|realtà|tempo|presente)\b/gi, (m) => {
        const alt = swaps[m.toLowerCase()];
        return alt ? `<span class="temporal-flicker">${alt}</span>` : m;
      });
    }

    // 5. Fede Sintetica: annotazione fredda su parole emotive
    if (hasFede) {
      text = text.replace(
        /\b(paura|dolore|terrore|ansia|speranza|amore|disperazione)\b/gi,
        '<span class="temporal-flicker">[DATO_EMOTIVO]</span>'
      );
    }

    // 6. Trauma Logico o Bassa Stabilità: corruzione controllata su alcune lettere
    const glitchProb = (hasTrauma ? 0.035 : 0) + (state.mentalStability < 50 ? 0.025 : 0) + (state.mentalStability < 25 ? 0.04 : 0);
    const effectiveGlitchProb = hasScudo ? glitchProb * 0.35 : glitchProb;

    if (effectiveGlitchProb > 0) {
      const glyphs = ["█", "░", "Ø", "Æ", "§", "⨂"];
      // Applica solo al testo fuori dai tag HTML
      text = text.replace(/(<[^>]+>)|([^<]+)/g, (match, tag, plain) => {
        if (tag) return tag;
        return plain.replace(/[a-zA-Zàèéìòù]{5,}/g, (word) => {
          if (Math.random() < effectiveGlitchProb * 2.2) {
            const idx = Math.floor(Math.random() * word.length);
            const g = glyphs[Math.floor(Math.random() * glyphs.length)];
            return `${word.slice(0, idx)}<span class="glitch-char">${g}</span>${word.slice(idx + 1)}`;
          }
          return word;
        });
      });
    }

    return text;
  }

  function getCognitiveWhisper(node) {
    const s = state.statuses;
    if (s.includes("paranoia_cronica")) {
      return {
        cls: "",
        text: "// [PENSIERO INTRUSIVO]: Le pareti registrano ogni esitazione. Controlla ogni via di fuga prima di fidarti."
      };
    }
    if (s.includes("trauma_logico")) {
      return {
        cls: "trauma",
        text: state.statuses.includes("scudo_mentale_attivo")
          ? "// [SCUDO MENTALE]: Interferenza sinaptica rilevata e contenuta al 50%."
          : "// [ERR_SINAPSI_0x4F]: Pacchetti di memoria danneggiati. Alcuni simboli potrebbero apparire alterati."
      };
    }
    if (s.includes("fede_sintetica")) {
      return {
        cls: "fede",
        text: "// [OTTIMIZZAZIONE]: Variabili emotive rimosse dal flusso percettivo. Procedi secondo efficienza geometrica."
      };
    }
    if (s.includes("empatia_espansa")) {
      return {
        cls: "empathy",
        text: "◈ [RISONANZA EMPATICA]: Sotto il rumore dei dati percepisci le tracce vive di chi è passato qui prima di te."
      };
    }
    if (s.includes("instabilita_temporale")) {
      return {
        cls: "empathy",
        text: "⏳ [SLITTAMENTO]: Per una frazione di secondo hai già compiuto questa scelta in un ciclo precedente."
      };
    }
    if (node.isEnding) return null;
    return null;
  }

  // --- RENDERING UI ---
  function updateHud(act) {
    // Capitolo e Atto
    const chapNum = state.currentChapter.replace("chapter_", "").replace(".json", "");
    const roman = ["", "I", "II", "III", "IV", "V"][Number(chapNum)] || chapNum;
    document.getElementById("chapter-pill").textContent = `CAP. ${roman}`;
    document.getElementById("act-subtitle").textContent = act.title;
    document.getElementById("scene-act-badge").textContent = `ATTO ${act.actNumber}`;

    // Stabilità Psichica
    const stab = state.mentalStability;
    document.getElementById("sanity-label").textContent = `STABILITÀ PSICHICA: ${stab}%`;
    const bar = document.getElementById("sanity-bar-fill");
    bar.style.width = `${stab}%`;
    if (stab > 60) bar.style.backgroundColor = "var(--neon-green)";
    else if (stab > 30) bar.style.backgroundColor = "var(--neon-amber)";
    else bar.style.backgroundColor = "var(--neon-red)";

    // Tracciamento OmniCorp
    const trackEl = document.getElementById("tracking-alert");
    trackEl.classList.toggle("hidden", !state.statuses.includes("firma_rilevata"));

    // Classi CSS sul body in base agli stati attivi
    const body = document.body;
    body.classList.toggle("status-paranoia", state.statuses.includes("paranoia_cronica"));
    body.classList.toggle("status-trauma", state.statuses.includes("trauma_logico"));
    body.classList.toggle("status-fede", state.statuses.includes("fede_sintetica"));
    body.classList.toggle("status-empatia", state.statuses.includes("empatia_espansa"));
    body.classList.toggle("status-instabilita", state.statuses.includes("instabilita_temporale"));
    body.classList.toggle("status-frammentazione", state.statuses.includes("frammentazione_io"));
    body.classList.toggle("status-scudo", state.statuses.includes("scudo_mentale_attivo"));
    body.classList.toggle("status-sovraccarico", state.statuses.includes("sovraccarico_energetico"));

    // Badge Stati
    const badgesEl = document.getElementById("active-badges");
    if (state.statuses.length === 0) {
      badgesEl.innerHTML = '<span class="badge-neutral">BIOMETRIA STABILE</span>';
    } else {
      badgesEl.innerHTML = state.statuses
        .map((id) => {
          const meta = GAME_DATA.STATUSES[id];
          const cls = meta?.type === "buff" ? "badge-buff" : "badge-debuff";
          return `<span class="${cls}">${meta?.symbol || "✨"} ${meta ? meta.name.toUpperCase() : id}</span>`;
        })
        .join("");
    }
  }

  function updateSceneVisual(act) {
    const imgEl = document.getElementById("scene-image");
    const placeholderEl = document.getElementById("scene-placeholder");
    document.getElementById("placeholder-tag").textContent = `ATTO ${act.actNumber} — ARCHIVIO VISIVO`;
    document.getElementById("placeholder-desc").textContent = act.visualDesc;

    if (act.image) {
      imgEl.onload = () => {
        imgEl.classList.remove("hidden");
        placeholderEl.classList.add("hidden");
      };
      imgEl.onerror = () => {
        imgEl.classList.add("hidden");
        placeholderEl.classList.remove("hidden");
      };
      imgEl.src = act.image;
    } else {
      imgEl.classList.add("hidden");
      placeholderEl.classList.remove("hidden");
    }

    // Hotspot di Percezione
    const layer = document.getElementById("hotspots-layer");
    const hint = document.getElementById("hotspot-hint");
    layer.innerHTML = "";
    const hs = act.hotspot;
    const hsKey = `act_${act.actNumber}`;
    if (hs && state.stats.percezione >= hs.minPercezione && !state.collectedHotspots.includes(hsKey)) {
      hint.classList.remove("hidden");
      const btn = document.createElement("button");
      btn.className = "hotspot-pin";
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      btn.textContent = "👁";
      btn.title = hs.title;
      btn.onclick = () => {
        state.collectedHotspots.push(hsKey);
        const notes = [`👁️ [PERCEZIONE — ${hs.title}]: ${hs.hint}`];
        if (hs.reward?.stability) applyStabilityDelta(hs.reward.stability, notes);
        if (hs.reward?.sintonia) state.stats.sintonia += hs.reward.sintonia;
        if (hs.reward?.logica) state.stats.logica += hs.reward.logica;
        if (hs.reward?.percezione) state.stats.percezione += hs.reward.percezione;
        saveState();
        window.SynthAudio.unlock();
        haptic("success");
        showAlert(notes.join("\n"));
        updateHud(act);
        updateSceneVisual(act);
      };
      layer.appendChild(btn);
    } else {
      hint.classList.add("hidden");
    }
  }

  function showAlert(msg) {
    const box = document.getElementById("alert-toast");
    if (!msg) {
      box.classList.add("hidden");
      box.textContent = "";
      return;
    }
    box.textContent = msg;
    box.classList.remove("hidden");
  }

  async function renderTerminalText(rawText, node) {
    const myToken = ++typingToken;
    const contentEl = document.getElementById("terminal-content");
    const logicEl = document.getElementById("logic-header");
    const whisperEl = document.getElementById("cognitive-whisper");
    const skipHint = document.getElementById("skip-hint");

    // Header Logica alta
    if (state.stats.logica >= 40) {
      logicEl.textContent = `/* ANALISI LOGICA (Lv.${state.stats.logica}): Rilevati ${node.choices?.length || 0} vettori decisionali */`;
      logicEl.classList.remove("hidden");
    } else {
      logicEl.classList.add("hidden");
    }

    // Sussurro cognitivo legato ai debuff/buff
    const whisper = getCognitiveWhisper(node);
    if (whisper) {
      whisperEl.className = `cognitive-whisper ${whisper.cls}`;
      whisperEl.textContent = whisper.text;
      whisperEl.classList.remove("hidden");
    } else {
      whisperEl.classList.add("hidden");
    }

    const paragraphs = rawText.split(/\n+/).filter(Boolean);
    const formattedParagraphs = paragraphs.map((p) => `<p>${formatRichText(p)}</p>`).join("");
    const endingHtml = node.isEnding && node.endingText
      ? `<div class="ending-banner">🧬 <strong>ESITO:</strong> ${escapeHtml(node.endingText)}</div>`
      : "";

    if (!settings.typewriter) {
      isTyping = false;
      skipHint.classList.add("hidden");
      contentEl.innerHTML = formattedParagraphs + endingHtml;
      return;
    }

    // Effetto Typewriter fluido sul testo semplice, poi sostituisce con la formattazione ricca completa
    isTyping = true;
    skipHint.classList.remove("hidden");
    const plain = rawText.replace(/\*([^*]+)\*/g, "$1");
    let index = 0;
    const step = 4;

    while (index < plain.length) {
      if (myToken !== typingToken || !isTyping) break;
      index = Math.min(plain.length, index + step);
      contentEl.textContent = plain.slice(0, index) + " ▌";
      if (index % 16 === 0) window.SynthAudio.keyBlip();
      await new Promise((r) => setTimeout(r, 14));
    }

    if (myToken !== typingToken) return;
    isTyping = false;
    skipHint.classList.add("hidden");
    contentEl.innerHTML = formattedParagraphs + endingHtml;
  }

  function classifyChoiceButton(text) {
    const t = text.toLowerCase();
    if (/(esamina|analiz|osserva|leggi|cerca|studia|approfond|indaga|scruta)/.test(t)) return ["🔎", "type-analysis"];
    if (/(forza|combatti|attacca|distruggi|sabota|assorbi|rifiuta|fuggi|scappa|collasso)/.test(t)) return ["⚡", "type-danger"];
    return ["➔", "type-action"];
  }

  function formatReqLabel(choice) {
    const reqs = [];
    if (choice.requiredItem) {
      const m = GAME_DATA.ITEMS[choice.requiredItem];
      reqs.push(`Oggetto: ${m ? m.name : choice.requiredItem}`);
    }
    if (choice.requiredStatus) {
      const m = GAME_DATA.STATUSES[choice.requiredStatus];
      reqs.push(`Stato: ${m ? m.name : choice.requiredStatus}`);
    }
    if (choice.requiredKnowledge) {
      reqs.push(`Conoscenza: ${choice.requiredKnowledge}`);
    }
    return reqs.join(" | ");
  }

  function renderChoices(node) {
    const container = document.getElementById("choices-container");
    container.innerHTML = "";
    const choices = node.choices || [];

    if (choices.length === 0 || node.isEnding) {
      const btn = document.createElement("button");
      btn.className = "choice-btn type-danger";
      btn.innerHTML = `🔄 Ricomincia l'Avventura<span class="choice-meta">Il tuo Archivio dei Finali resterà salvato</span>`;
      btn.onclick = () => resetGame(false);
      container.appendChild(btn);
      return;
    }

    choices.forEach((choice, idx) => {
      const hasItem = !choice.requiredItem || state.inventory.includes(choice.requiredItem);
      const hasStatus = !choice.requiredStatus || state.statuses.includes(choice.requiredStatus);
      const hasKwn = !choice.requiredKnowledge || state.knowledge.includes(choice.requiredKnowledge);
      const unlocked = hasItem && hasStatus && hasKwn;

      const btn = document.createElement("button");
      if (!unlocked) {
        btn.className = "choice-btn type-locked";
        btn.innerHTML = `🔒 ${escapeHtml(choice.text)}<span class="choice-meta">Richiede ➔ ${escapeHtml(formatReqLabel(choice))}</span>`;
        btn.onclick = () => {
          window.SynthAudio.locked();
          haptic("error");
          showAlert(`🔒 Scelta bloccata. Ti serve: ${formatReqLabel(choice)}`);
        };
      } else {
        const [emoji, styleCls] = classifyChoiceButton(choice.text);
        const reqInfo = formatReqLabel(choice);
        btn.className = `choice-btn ${styleCls}`;
        btn.innerHTML = `${emoji} ${escapeHtml(choice.text)}${
          reqInfo ? `<span class="choice-meta">✓ Sbloccato da: ${escapeHtml(reqInfo)}</span>` : ""
        }`;
        btn.onclick = () => selectChoice(node, idx);
      }
      container.appendChild(btn);
    });
  }

  async function renderCurrentNode(alertMsg = "") {
    try {
      const chapterData = await loadChapter(state.currentChapter);
      const node = chapterData[state.currentNodeId];
      if (!node) {
        throw new Error(`Nodo "${state.currentNodeId}" non trovato in ${state.currentChapter}`);
      }

      const act = getActForNode(state.currentChapter, state.currentNodeId);
      document.getElementById("node-debug-id").textContent = state.currentNodeId;

      // Registra il finale se è un nodo conclusivo
      if (node.isEnding && !archive.unlockedEndings.includes(state.currentNodeId)) {
        archive.unlockedEndings.push(state.currentNodeId);
        saveArchive();
      }

      updateHud(act);
      updateSceneVisual(act);
      showAlert(alertMsg);
      renderChoices(node);
      await renderTerminalText(node.text, node);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      document.getElementById("terminal-content").innerHTML = `<p style="color:var(--neon-red)">⚠️ ${escapeHtml(err.message)}</p>`;
    }
  }

  async function selectChoice(currentNode, choiceIdx) {
    const choice = currentNode.choices?.[choiceIdx];
    if (!choice) return;

    window.SynthAudio.click();
    haptic("light");

    const notifications = [];
    state.choicesCount += 1;
    awardChoiceStatGrowth(choice.text);

    // Effetti della scelta
    if (choice.effects) {
      if (choice.effects.give_item) awardItem(choice.effects.give_item, notifications);
      if (choice.effects.give_status) awardStatus(choice.effects.give_status, notifications);
      if (choice.effects.stability_change) applyStabilityDelta(Number(choice.effects.stability_change), notifications);
    }

    // Cambio capitolo/nodo
    const targetChapter = choice.nextChapter || state.currentChapter;
    const targetNodeId = choice.nextNodeId;
    const targetData = await loadChapter(targetChapter);
    const nextNode = targetData[targetNodeId];

    if (!nextNode) {
      showAlert(`⚠️ Nodo di destinazione mancante: ${targetNodeId}`);
      return;
    }

    state.currentChapter = targetChapter;
    state.currentNodeId = targetNodeId;

    // Effetti automatici del nuovo nodo (solo alla prima visita per evitare duplicati)
    const firstVisit = !state.visitedNodes.includes(targetNodeId);
    if (firstVisit) {
      state.visitedNodes.push(targetNodeId);
      if (nextNode.acquireItem) awardItem(nextNode.acquireItem, notifications);
      if (nextNode.acquireStatus) awardStatus(nextNode.acquireStatus, notifications);
      if (nextNode.acquireKnowledge && !state.knowledge.includes(nextNode.acquireKnowledge)) {
        state.knowledge.push(nextNode.acquireKnowledge);
        notifications.push(`🧠 Frequenza acquisita: ${nextNode.acquireKnowledge}`);
      }
      if (nextNode.effects) {
        if (nextNode.effects.give_item) awardItem(nextNode.effects.give_item, notifications);
        if (nextNode.effects.give_status) awardStatus(nextNode.effects.give_status, notifications);
        if (nextNode.effects.stability_change) applyStabilityDelta(Number(nextNode.effects.stability_change), notifications);
      }

      const autoNode = GAME_DATA.NODE_AUTO_EFFECTS[targetNodeId];
      if (autoNode) {
        if (autoNode.stability) applyStabilityDelta(autoNode.stability, notifications);
        if (autoNode.sintonia) state.stats.sintonia += autoNode.sintonia;
        if (autoNode.logica) state.stats.logica += autoNode.logica;
        if (autoNode.percezione) state.stats.percezione += autoNode.percezione;
      }
    }

    saveState();
    await renderCurrentNode(notifications.join("\n"));
  }

  // --- DIAGNOSTICA / MODALE ---
  function openModal() {
    renderModalContent();
    document.getElementById("modal-backdrop").classList.remove("hidden");
    if (tg?.BackButton) tg.BackButton.show();
    window.SynthAudio.click();
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.add("hidden");
    if (tg?.BackButton) tg.BackButton.hide();
  }

  function getContextualDescription(meta) {
    if (!meta) return "Dati insufficienti per analizzare questo elemento.";
    let text = state.statuses.includes("paranoia_cronica") && meta.paranoiaDesc ? meta.paranoiaDesc : meta.desc;
    if (state.mentalStability < 35) {
      text += " [⚠ Percezione disturbata: la forma dell'elemento sembra pulsare davanti ai tuoi occhi.]";
    } else if (state.statuses.includes("fede_sintetica")) {
      text += " [Classificazione algoritmica confermata.]";
    }
    return text;
  }

  function renderModalContent() {
    // 1. Inventario
    const invEl = document.getElementById("inventory-list");
    const itemInsp = document.getElementById("item-inspector");
    itemInsp.classList.add("hidden");

    if (state.inventory.length === 0) {
      invEl.innerHTML = '<div class="ending-card">Nessun oggetto o costrutto rilevato nell\'inventario.</div>';
    } else {
      invEl.innerHTML = "";
      state.inventory.forEach((id) => {
        const meta = GAME_DATA.ITEMS[id];
        const btn = document.createElement("button");
        btn.className = "list-item-btn";
        btn.textContent = meta ? `🎒 [${meta.cls}] ${meta.name}` : `🎒 ${id}`;
        btn.onclick = () => {
          window.SynthAudio.click();
          itemInsp.innerHTML = `<strong>${escapeHtml(meta ? meta.name : id)}</strong><br/><span>${escapeHtml(getContextualDescription(meta))}</span>`;
          itemInsp.classList.remove("hidden");
        };
        invEl.appendChild(btn);
      });
    }

    // 2. Statistiche e Stati
    document.getElementById("stat-sintonia").textContent = state.stats.sintonia;
    document.getElementById("stat-logica").textContent = state.stats.logica;
    document.getElementById("stat-percezione").textContent = state.stats.percezione;

    const stsEl = document.getElementById("statuses-list");
    const stsInsp = document.getElementById("status-inspector");
    stsInsp.classList.add("hidden");

    if (state.statuses.length === 0) {
      stsEl.innerHTML = '<div class="ending-card">Biometria neurale stabile. Nessun buff o debuff attivo.</div>';
    } else {
      stsEl.innerHTML = "";
      state.statuses.forEach((id) => {
        const meta = GAME_DATA.STATUSES[id];
        const btn = document.createElement("button");
        btn.className = "list-item-btn";
        btn.textContent = `${meta?.symbol || "✨"} ${meta ? meta.name : id} (${meta?.type === "buff" ? "BUFF" : "DEBUFF"})`;
        btn.onclick = () => {
          window.SynthAudio.click();
          stsInsp.innerHTML = `<strong>${escapeHtml(meta ? meta.name : id)}</strong><br/><span>${escapeHtml(meta ? meta.desc : "")}</span>`;
          stsInsp.classList.remove("hidden");
        };
        stsEl.appendChild(btn);
      });
    }

    // 3. Archivio Finali
    const allEndings = Object.entries(GAME_DATA.ENDINGS);
    const unlockedCount = allEndings.filter(([id]) => archive.unlockedEndings.includes(id)).length;
    document.getElementById("archive-summary").textContent = `Finali scoperti: ${unlockedCount} / ${allEndings.length} · Scelte compiute in questa run: ${state.choicesCount}`;

    const endList = document.getElementById("endings-list");
    endList.innerHTML = allEndings
      .map(([id, label]) => {
        const unlocked = archive.unlockedEndings.includes(id);
        return `<div class="ending-card ${unlocked ? "unlocked" : ""}">${unlocked ? "✅" : "🔒"} ${unlocked ? escapeHtml(label) : "Finale ancora sigillato nel Flusso"}</div>`;
      })
      .join("");
  }

  function resetGame(askConfirm = true) {
    const doReset = () => {
      state = createDefaultState();
      saveState();
      closeModal();
      window.SynthAudio.glitch();
      haptic("warning");
      renderCurrentNode("🔄 Nuova linea temporale inizializzata.");
    };

    if (!askConfirm) {
      doReset();
      return;
    }

    if (tg?.showConfirm) {
      tg.showConfirm("Vuoi azzerare la partita corrente e ricominciare dal Bozzolo? (I finali scoperti resteranno nell'Archivio)", (ok) => {
        if (ok) doReset();
      });
    } else if (confirm("Vuoi ricominciare dal Bozzolo? I finali scoperti resteranno nell'Archivio.")) {
      doReset();
    }
  }

  // --- EVENT LISTENERS ---
  function bindEvents() {
    document.getElementById("terminal-box").addEventListener("click", () => {
      if (isTyping) isTyping = false;
    });

    document.getElementById("btn-diagnostics").addEventListener("click", openModal);
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });

    document.getElementById("btn-audio").addEventListener("click", (e) => {
      settings.audio = !settings.audio;
      window.SynthAudio.setEnabled(settings.audio);
      e.currentTarget.textContent = settings.audio ? "🔊" : "🔇";
      if (settings.audio) window.SynthAudio.click();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
        window.SynthAudio.click();
      });
    });

    document.getElementById("toggle-crt").addEventListener("change", (e) => {
      settings.crt = e.target.checked;
      document.body.classList.toggle("crt-enabled", settings.crt);
    });

    document.getElementById("toggle-typewriter").addEventListener("change", (e) => {
      settings.typewriter = e.target.checked;
    });

    document.getElementById("btn-reset-game").addEventListener("click", () => resetGame(true));
  }

  // --- AVVIO ---
  async function boot() {
    initTelegram();
    bindEvents();
    hydrateCloudArchive();
    state = await loadInitialState();
    await renderCurrentNode();
  }

  boot();
})();