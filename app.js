// ==========================================================================
// STARK INDUSTRIES — ARCHITECTURAL CORPORATE ENGINE & PWA
// ==========================================================================

const SUIT_DATA = {
  mark3: {
    code: 'MK-03 // CLASSIC ARCHITECTURE',
    name: 'Mark III (Classic Red & Gold)',
    bio: 'Engineered following the Mark II high-altitude icing threshold study. Constructed with a gold-titanium alloy to withstand stratospheric temperatures while maximizing structural durability.',
    durability: 82,
    mobility: 80,
    energy: 85,
    nano: 10,
    core: 'Chest Arc Mk II',
    alloy: 'Gold-Titanium Plate',
    ai: 'J.A.R.V.I.S. Core 2.0',
    deploy: 'Los Angeles (2008)',
    photo: 'assets/suit_mark3.jpg',
    subsystems: {
      helmet: 'Neural J.A.R.V.I.S. optical interface providing 360-degree environmental telemetry, flight path projection, and precision sensor lock.',
      arc: 'Central Unibeam powered by direct Mark II Arc fusion, calibrated for continuous clean power distribution across all flight actuators.',
      repulsor: 'Dual palm-mounted repulsor stabilizers providing fine-grain directional flight control and defensive concussive discharge.',
      thrusters: 'Supersonic boot propulsion nozzles engineered for high-altitude atmospheric climb and precision vertical landing.'
    },
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <defs>
          <radialGradient id="arcGlow3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <polygon points="85,30 115,30 125,50 115,75 85,75 75,50" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="86" y1="52" x2="98" y2="52" stroke="#38bdf8" stroke-width="2.5"/>
        <line x1="102" y1="52" x2="114" y2="52" stroke="#38bdf8" stroke-width="2.5"/>
        <polygon points="70,80 130,80 145,140 120,170 80,170 55,140" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <circle cx="100" cy="115" r="16" fill="url(#arcGlow3)" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="50,85 70,80 50,150 35,145" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="150,85 130,80 150,150 165,145" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="42" cy="155" r="4.5" fill="#38bdf8"/>
        <circle cx="158" cy="155" r="4.5" fill="#38bdf8"/>
        <polygon points="80,170 100,175 95,250 80,250" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="120,170 100,175 105,250 120,250" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="75" y="250" width="22" height="12" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="103" y="250" width="22" height="12" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
      </svg>
    `
  },
  mark5: {
    code: 'MK-01 // PROTOTYPE ARCHITECTURE',
    name: 'Mark I (Original Prototype)',
    bio: 'The foundational proof-of-concept exosuit powered by the very first miniaturized Arc Reactor. Demonstrated the viability of self-contained fusion propulsion under extreme field conditions.',
    durability: 60,
    mobility: 72,
    energy: 65,
    nano: 15,
    core: 'Mini-Arc Prototype',
    alloy: 'Reinforced Steel Alloy',
    ai: 'Manual Telemetry',
    deploy: 'Proof-of-Concept (2008)',
    photo: 'assets/suit_mark1.jpg',
    subsystems: {
      helmet: 'Hand-forged armored visor with mechanical sightline slits and reinforced ballistic faceplate.',
      arc: 'First-generation palladium Mini-Arc Reactor delivering 3 gigajoules per second in a 76mm field-built chassis.',
      repulsor: 'Early hydraulic arm actuators engineered for heavy structural breaching and high-torque lifting.',
      thrusters: 'Single-stage rocket propulsion jets validating human-scale powered vertical lift.'
    },
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <polygon points="85,30 115,30 120,70 80,70" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="88" y1="50" x2="98" y2="50" stroke="#38bdf8" stroke-width="2"/>
        <line x1="102" y1="50" x2="112" y2="50" stroke="#38bdf8" stroke-width="2"/>
        <rect x="70" y="75" width="60" height="20" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="65" y="98" width="70" height="20" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="72" y="121" width="56" height="25" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
        <circle cx="100" cy="110" r="12" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
        <rect x="35" y="85" width="25" height="60" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="140" y="85" width="25" height="60" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="75" y="150" width="20" height="95" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="105" y="150" width="20" height="95" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
      </svg>
    `
  },
  mark44: {
    code: 'MK-44 // VERONICA MODULAR PLATFORM',
    name: 'Mark XLIV "Hulkbuster"',
    bio: 'Heavy-duty modular containment armor deployed via orbital satellite Veronica. Built with hydraulically assisted joints and redundant Arc cores for extreme structural load scenarios.',
    durability: 98,
    mobility: 74,
    energy: 95,
    nano: 40,
    core: '11 Mini-Arcs',
    alloy: 'Reinforced Gold-Titanium',
    ai: 'Veronica Heuristics',
    deploy: 'Johannesburg (2015)',
    photo: 'assets/suit_hulkbuster.jpg',
    subsystems: {
      helmet: 'Multi-layer armored dome housing panoramic orbital satellite uplink and real-time structural stress diagnostics.',
      arc: 'Eleven distributed Mini-Arc Reactors feeding independent hydraulic limbs and primary chest core.',
      repulsor: 'Jackhammer-assisted modular forearms replaceable mid-deployment via orbital Veronica pods.',
      thrusters: 'High-thrust heavy-lift vectored boosters engineered for rapid stabilization of multi-ton mass.'
    },
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <rect x="80" y="20" width="40" height="35" rx="8" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <line x1="86" y1="36" x2="96" y2="36" stroke="#38bdf8" stroke-width="3.5"/>
        <line x1="104" y1="36" x2="114" y2="36" stroke="#38bdf8" stroke-width="3.5"/>
        <polygon points="50,60 150,60 170,140 140,175 60,175 30,140" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <circle cx="100" cy="115" r="22" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <circle cx="100" cy="115" r="9" fill="#ffffff"/>
        <rect x="10" y="70" width="35" height="85" rx="10" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <rect x="155" y="70" width="35" height="85" rx="10" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="28" cy="165" r="7" fill="#38bdf8"/>
        <circle cx="172" cy="165" r="7" fill="#38bdf8"/>
        <rect x="58" y="180" width="36" height="80" rx="8" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <rect x="106" y="180" width="36" height="80" rx="8" fill="none" stroke="#94a3b8" stroke-width="2"/>
      </svg>
    `
  },
  mark50: {
    code: 'MK-42 // AUTONOMOUS PREHENSILE',
    name: 'Mark XLII (Autonomous Modular)',
    bio: 'Prehensile propulsion system capable of deploying independent modular segments remotely via neural calibration, representing a breakthrough in remote robotics and rapid assembly.',
    durability: 91,
    mobility: 95,
    energy: 94,
    nano: 88,
    core: 'Vibranium Arc Matrix',
    alloy: 'Micro-Alloy Prehensile Mesh',
    ai: 'J.A.R.V.I.S. Core 4.0',
    deploy: 'Malibu & Miami (2013)',
    photo: 'assets/suit_mark42.jpg',
    subsystems: {
      helmet: 'Sub-dermal biometric transceiver linking directly to J.A.R.V.I.S. for remote piloting across continents.',
      arc: 'High-efficiency solid-state Vibranium Arc Matrix with rapid-charge reserve cells in every armor plate.',
      repulsor: 'Independent micro-propulsion modules allowing each gauntlet to fly autonomously to the operator.',
      thrusters: 'Synchronized multi-segment micro-thrusters supporting mid-air assembly and agile low-altitude flight.'
    },
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <path d="M85,25 Q100,15 115,25 Q125,55 100,75 Q75,55 85,25 Z" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="88" y1="45" x2="97" y2="45" stroke="#ffffff" stroke-width="2"/>
        <line x1="103" y1="45" x2="112" y2="45" stroke="#ffffff" stroke-width="2"/>
        <path d="M70,80 Q100,75 130,80 Q145,130 115,165 Q100,170 85,165 Q55,130 70,80 Z" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
        <polygon points="100,95 118,125 82,125" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
        <path d="M50,80 Q30,60 20,40 Q40,90 55,110" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,3"/>
        <path d="M150,80 Q170,60 180,40 Q160,90 145,110" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,3"/>
        <path d="M82,168 L76,260 L92,260 L98,172" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <path d="M118,168 L124,260 L108,260 L102,172" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
      </svg>
    `
  },
  mark85: {
    code: 'MK-07 // RAPID DEPLOYMENT',
    name: 'Mark VII (Heavy Tactical)',
    bio: 'Rapid-deployment combat chassis equipped with rear auxiliary thruster packs, precision targeting sensors, and triple-layer gold-titanium shielding engineered for urban defense.',
    durability: 96,
    mobility: 90,
    energy: 97,
    nano: 65,
    core: 'High-Output Vibranium Arc',
    alloy: 'Gold-Titanium Battle Plate',
    ai: 'J.A.R.V.I.S. Tactical',
    deploy: 'New York City (2012)',
    photo: 'assets/suit_mark7.jpg',
    subsystems: {
      helmet: 'Multi-target tactical tracking HUD capable of locking onto dozens of airborne trajectories simultaneously.',
      arc: 'High-capacity circular Vibranium Arc Core built to absorb and redirect massive electrical surges.',
      repulsor: 'Reinforced wrist-mounted laser emitters paired with high-output directional repulsor palms.',
      thrusters: 'Detachable dorsal auxiliary rocket pack engineered for rapid high-altitude intercept maneuvers.'
    },
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <path d="M82,22 Q100,12 118,22 Q130,55 100,75 Q70,55 82,22 Z" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <line x1="86" y1="44" x2="96" y2="44" stroke="#38bdf8" stroke-width="2.8"/>
        <line x1="104" y1="44" x2="114" y2="44" stroke="#38bdf8" stroke-width="2.8"/>
        <polygon points="65,78 135,78 145,135 120,170 80,170 55,135" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="100,90 120,125 80,125" fill="#38bdf8" stroke="#ffffff" stroke-width="1.8"/>
        <circle cx="100" cy="112" r="6" fill="#ffffff"/>
        <polygon points="78,172 98,172 94,260 76,260" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
        <polygon points="122,172 102,172 106,260 124,260" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
      </svg>
    `
  }
};

// --- J.A.R.V.I.S. VOICE SYNTHESIS ---
let jarvisVoice = null;
let soundEnabled = true;

function loadJarvisVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  jarvisVoice =
    voices.find(
      (v) =>
        (v.lang === 'en-GB' || v.name.includes('UK') || v.name.includes('British')) &&
        (v.name.includes('Male') || v.name.includes('George') || v.name.includes('Daniel') || v.name.includes('Oliver'))
    ) ||
    voices.find((v) => v.lang === 'en-GB') ||
    voices.find((v) => v.lang.startsWith('en')) ||
    null;
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = loadJarvisVoice;
  loadJarvisVoice();
}

function speakJarvis(text) {
  if (!soundEnabled || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    if (!jarvisVoice) loadJarvisVoice();
    if (jarvisVoice) utterance.voice = jarvisVoice;
    utterance.rate = 1.0;
    utterance.pitch = 0.94;
    utterance.volume = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch (e) {}
}

// --- HEADER SCROLL ---
function setupHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// --- SCROLL REVEAL ---
function setupScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

// --- ARMOR VAULT ---
function setupSuitSelector() {
  const tabs = document.querySelectorAll('.vault-tab');
  const subChips = document.querySelectorAll('.sub-chip');
  const subDetailText = document.getElementById('subsystemDetailText');

  const svgWrapper = document.getElementById('suitSvgWrapper');
  const photoWrapper = document.getElementById('suitPhotoWrapper');
  const photoImage = document.getElementById('suitPhotoImage');
  const viewModePhotoBtn = document.getElementById('viewModePhoto');
  const viewModeSchematicBtn = document.getElementById('viewModeSchematic');

  const suitCode = document.getElementById('suitCode');
  const suitName = document.getElementById('suitName');
  const suitBio = document.getElementById('suitBio');
  const statDurability = document.getElementById('statDurability');
  const fillDurability = document.getElementById('fillDurability');
  const statMobility = document.getElementById('statMobility');
  const fillMobility = document.getElementById('fillMobility');
  const statEnergy = document.getElementById('statEnergy');
  const fillEnergy = document.getElementById('fillEnergy');
  const statNano = document.getElementById('statNano');
  const fillNano = document.getElementById('fillNano');
  const specCore = document.getElementById('specCore');
  const specAlloy = document.getElementById('specAlloy');
  const specAi = document.getElementById('specAi');
  const specDeploy = document.getElementById('specDeploy');

  let activeSuitKey = 'mark3';
  let activeSubKey = 'helmet';

  function setViewMode(mode) {
    const isPhoto = mode === 'photo';
    if (viewModePhotoBtn) viewModePhotoBtn.classList.toggle('active', isPhoto);
    if (viewModeSchematicBtn) viewModeSchematicBtn.classList.toggle('active', !isPhoto);
    if (photoWrapper) photoWrapper.style.display = isPhoto ? 'flex' : 'none';
    if (svgWrapper) svgWrapper.style.display = isPhoto ? 'none' : 'block';
  }

  function updateSubsystem(subKey) {
    activeSubKey = subKey;
    subChips.forEach((c) => c.classList.toggle('active', c.dataset.sub === subKey));
    const suit = SUIT_DATA[activeSuitKey];
    if (suit && subDetailText) {
      subDetailText.textContent = suit.subsystems[subKey] || '';
    }
  }

  function updateSuit(key) {
    const data = SUIT_DATA[key];
    if (!data) return;
    activeSuitKey = key;

    tabs.forEach((t) => {
      const isActive = t.dataset.suit === key;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });

    suitCode.textContent = data.code;
    suitName.textContent = data.name;
    suitBio.textContent = data.bio;

    statDurability.textContent = `${data.durability}%`;
    fillDurability.style.width = `${data.durability}%`;

    statMobility.textContent = `${data.mobility}%`;
    fillMobility.style.width = `${data.mobility}%`;

    statEnergy.textContent = `${data.energy}%`;
    fillEnergy.style.width = `${data.energy}%`;

    statNano.textContent = `${data.nano}%`;
    fillNano.style.width = `${data.nano}%`;

    specCore.textContent = data.core;
    specAlloy.textContent = data.alloy;
    specAi.textContent = data.ai;
    specDeploy.textContent = data.deploy;

    if (photoImage && data.photo) {
      photoImage.style.opacity = '0.2';
      setTimeout(() => {
        photoImage.src = data.photo;
        photoImage.alt = data.name;
        photoImage.style.opacity = '1';
      }, 110);
    }

    if (svgWrapper) svgWrapper.innerHTML = data.wireframeSvg;
    updateSubsystem(activeSubKey);
  }

  if (viewModePhotoBtn) viewModePhotoBtn.addEventListener('click', () => setViewMode('photo'));
  if (viewModeSchematicBtn) viewModeSchematicBtn.addEventListener('click', () => setViewMode('schematic'));

  tabs.forEach((tab) => tab.addEventListener('click', () => updateSuit(tab.dataset.suit)));
  subChips.forEach((chip) => chip.addEventListener('click', () => updateSubsystem(chip.dataset.sub)));

  updateSuit('mark3');
  setViewMode('photo');

  const simBtn = document.getElementById('simulateArmBtn');
  if (simBtn) {
    simBtn.addEventListener('click', () => {
      const suit = SUIT_DATA[activeSuitKey];
      speakJarvis(`${suit.name} diagnostics nominal. Power levels at one hundred percent.`);
      openModal(
        `${suit.name} — Diagnostic Report`,
        `<p><strong>Arc Power Core:</strong> 100% Optimal (${suit.core})<br/><strong>Structural Alloy:</strong> ${suit.alloy}<br/><strong>Flight Calibration:</strong> Verified &amp; Online</p><p style="margin-top:14px;color:#6b7280;">"Sometimes you gotta run before you can walk." — Tony Stark</p>`
      );
    });
  }
}

// --- J.A.R.V.I.S. EXECUTIVE CONCIERGE ---
function setupAssistant() {
  const feed = document.getElementById('terminalBody');
  const input = document.getElementById('termInput');
  const form = document.getElementById('conciergeForm');
  const clearBtn = document.getElementById('clearChatBtn');
  const pills = document.querySelectorAll('.prompt-pill');

  if (!feed || !input) return;

  const RESPONSES = {
    help: {
      voice: 'Displaying authorized Stark Industries commands.',
      text: 'Available commands:\n• status — Global clean-energy grid & orbital telemetry\n• suits — Active Armor Vault inventory\n• jarvis — Heuristic system health check\n• pepper — Executive office briefing\n• avengers — Strategic response readiness\n• iamironman — Executive authentication'
    },
    status: {
      voice: 'All primary grids are operational, sir. Global Arc output is nominal at four thousand eight hundred ninety-two gigawatts.',
      text: 'Global Operations Telemetry:\n• Metropolitan Arc Grid: 100% Operational (4,892 GW)\n• Orbital Relays: GEO-23 stable, 0.008 ms latency\n• Emissions Profile: Zero-Carbon Certified\n• Market Ticker: NYSE STARK $1,428.60 (+18.4%)'
    },
    suits: {
      voice: 'Accessing the Armor Vault. Five flagship exosuit architectures are standing by.',
      text: 'Armor Vault Inventory:\n• Mark III — Classic Gold-Titanium\n• Mark I — Original Proof-of-Concept\n• Mark XLIV — Veronica Hulkbuster Platform\n• Mark XLII — Autonomous Prehensile System\n• Mark VII — Heavy Tactical Architecture'
    },
    jarvis: {
      voice: 'Always at your service, sir. All corporate and clean-energy systems are functioning within optimal parameters.',
      text: 'At your service, sir. All corporate, aerospace, and clean-energy systems are operating within optimal parameters.'
    },
    pepper: {
      voice: 'Connecting to Miss Potts executive briefing.',
      text: 'Executive Office — Virginia "Pepper" Potts:\n"Board review begins at 14:00 at Stark Tower. Our Q4 Zero-Carbon Transition report is finalized and ready for release."'
    },
    avengers: {
      voice: 'Strategic response telemetry linked. All channels nominal.',
      text: 'Strategic Response Telemetry:\n• Tactical Readiness: Active\n• Gamma Research Lab: Containment Stable\n• Orbital Communications: Quantum-Encrypted'
    },
    iamironman: {
      voice: 'Authentication accepted, Mister Stark. Welcome back.',
      text: 'Executive Authentication Accepted — Anthony Edward Stark.\n"And I... am... Iron Man."'
    }
  };

  function appendMessage(sender, text, isUser) {
    const wrap = document.createElement('div');
    wrap.className = `msg ${isUser ? 'msg-user' : 'msg-ai'}`;

    const label = document.createElement('div');
    label.className = 'msg-sender';
    label.textContent = sender;

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;

    wrap.appendChild(label);
    wrap.appendChild(bubble);
    feed.appendChild(wrap);
    feed.scrollTop = feed.scrollHeight;
  }

  function runQuery(rawText, displayLabel) {
    const cleaned = rawText.trim();
    if (!cleaned) return;

    const key = cleaned.toLowerCase();
    if (key === 'clear') {
      feed.innerHTML = '';
      appendMessage('J.A.R.V.I.S.', 'Console cleared. How may I assist you?', false);
      input.value = '';
      return;
    }

    appendMessage('You', displayLabel || cleaned, true);

    const match = RESPONSES[key];
    if (match) {
      speakJarvis(match.voice);
      appendMessage('J.A.R.V.I.S.', match.text, false);
    } else {
      speakJarvis('Query not recognized. Try asking for status, suits, pepper, or help.');
      appendMessage('J.A.R.V.I.S.', `I did not recognize "${cleaned}". Try typing "status", "suits", "pepper", or "help".`, false);
    }
    input.value = '';
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runQuery(input.value);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => runQuery('clear'));
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => runQuery(pill.dataset.cmd, pill.textContent));
  });
}

// --- MODAL ---
function openModal(title, htmlContent) {
  const modal = document.getElementById('hudModal');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  if (!modal) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = htmlContent;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('hudModal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function setupModal() {
  const closeBtn = document.getElementById('modalCloseBtn');
  const actionBtn = document.getElementById('modalActionBtn');
  const modal = document.getElementById('hudModal');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (actionBtn) actionBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const openGrantModal = () => {
    openModal(
      'September Foundation Grant Portal',
      '<p>The September Foundation supports university researchers and independent innovators tackling clean energy, materials science, and medical prosthetics with zero bureaucratic barriers.</p><p style="margin-top:14px;"><strong>Status:</strong> Accepting 2026 Q4 Proposals — direct review by Stark R&amp;D.</p>'
    );
  };

  const grantBtn = document.getElementById('applyGrantBtn');
  const mobileGrantBtn = document.getElementById('mobileGrantBtn');
  if (grantBtn) grantBtn.addEventListener('click', openGrantModal);
  if (mobileGrantBtn) {
    mobileGrantBtn.addEventListener('click', () => {
      closeMobileDrawer();
      openGrantModal();
    });
  }
}

// --- AUDIO TOGGLE ---
function setupAudioToggle() {
  const soundBtn = document.getElementById('soundToggle');
  const onIcon = document.getElementById('soundOnIcon');
  const offIcon = document.getElementById('soundOffIcon');
  const voiceBadge = document.getElementById('voiceStatusBadge');

  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (!soundEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    if (onIcon) onIcon.hidden = !soundEnabled;
    if (offIcon) offIcon.hidden = soundEnabled;
    if (voiceBadge) voiceBadge.textContent = soundEnabled ? 'Voice Active' : 'Voice Muted';
  });
}

// --- MOBILE DRAWER ---
function closeMobileDrawer() {
  const drawer = document.getElementById('mobileNavDrawer');
  const menuBtn = document.getElementById('mobileMenuBtn');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function setupMobileDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const drawer = document.getElementById('mobileNavDrawer');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener('click', () => {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeMobileDrawer();
  });
  links.forEach((l) => l.addEventListener('click', closeMobileDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      closeModal();
    }
  });
}

// --- PWA ---
function setupPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredPrompt = null;
  const installBtn = document.getElementById('installAppBtn');
  const mobileInstallBtn = document.getElementById('mobileInstallBtn');

  const toggleInstall = (visible) => {
    if (installBtn) installBtn.hidden = !visible;
    if (mobileInstallBtn) mobileInstallBtn.hidden = !visible;
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    toggleInstall(true);
  });

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (e) {}
    deferredPrompt = null;
    toggleInstall(false);
    closeMobileDrawer();
  };

  if (installBtn) installBtn.addEventListener('click', handleInstall);
  if (mobileInstallBtn) mobileInstallBtn.addEventListener('click', handleInstall);

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    toggleInstall(false);
  });
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  setupHeaderScroll();
  setupScrollReveal();
  setupSuitSelector();
  setupAssistant();
  setupModal();
  setupAudioToggle();
  setupMobileDrawer();
  setupPWA();
});
