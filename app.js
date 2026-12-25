// ==========================================================================
// STARK INDUSTRIES — CORPORATE INTERACTIVE ENGINE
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
    photo: 'suit_mark3_clean.jpg',
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <defs>
          <radialGradient id="arcGlow3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="60%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <polygon points="85,30 115,30 125,50 115,75 85,75 75,50" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <line x1="86" y1="52" x2="98" y2="52" stroke="#38bdf8" stroke-width="3"/>
        <line x1="102" y1="52" x2="114" y2="52" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="70,80 130,80 145,140 120,170 80,170 55,140" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="100" cy="115" r="16" fill="url(#arcGlow3)" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="50,85 70,80 50,150 35,145" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="150,85 130,80 150,150 165,145" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="42" cy="155" r="5" fill="#38bdf8"/>
        <circle cx="158" cy="155" r="5" fill="#38bdf8"/>
        <polygon points="80,170 100,175 95,250 80,250" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="120,170 100,175 105,250 120,250" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="75" y="250" width="22" height="12" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <rect x="103" y="250" width="22" height="12" fill="none" stroke="#38bdf8" stroke-width="2"/>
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
    photo: 'suit_mark1.jpg',
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <polygon points="85,30 115,30 120,70 80,70" fill="none" stroke="#94a3b8" stroke-width="2"/>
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
    photo: 'suit_hulkbuster.jpg',
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <rect x="80" y="20" width="40" height="35" rx="8" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
        <line x1="86" y1="36" x2="96" y2="36" stroke="#38bdf8" stroke-width="4"/>
        <line x1="104" y1="36" x2="114" y2="36" stroke="#38bdf8" stroke-width="4"/>
        <polygon points="50,60 150,60 170,140 140,175 60,175 30,140" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="100" cy="115" r="22" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <circle cx="100" cy="115" r="9" fill="#ffffff"/>
        <rect x="10" y="70" width="35" height="85" rx="10" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="155" y="70" width="35" height="85" rx="10" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
        <circle cx="28" cy="165" r="8" fill="#38bdf8"/>
        <circle cx="172" cy="165" r="8" fill="#38bdf8"/>
        <rect x="58" y="180" width="36" height="80" rx="8" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="106" y="180" width="36" height="80" rx="8" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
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
    photo: 'suit_mark42.jpg',
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <path d="M85,25 Q100,15 115,25 Q125,55 100,75 Q75,55 85,25 Z" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <line x1="88" y1="45" x2="97" y2="45" stroke="#ffffff" stroke-width="2"/>
        <line x1="103" y1="45" x2="112" y2="45" stroke="#ffffff" stroke-width="2"/>
        <path d="M70,80 Q100,75 130,80 Q145,130 115,165 Q100,170 85,165 Q55,130 70,80 Z" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="100,95 118,125 82,125" fill="#ffffff" stroke="#38bdf8" stroke-width="2"/>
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
    photo: 'suit_mark7.jpg',
    wireframeSvg: `
      <svg viewBox="0 0 200 280" width="100%" height="100%">
        <path d="M82,22 Q100,12 118,22 Q130,55 100,75 Q70,55 82,22 Z" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
        <line x1="86" y1="44" x2="96" y2="44" stroke="#38bdf8" stroke-width="3"/>
        <line x1="104" y1="44" x2="114" y2="44" stroke="#38bdf8" stroke-width="3"/>
        <polygon points="65,78 135,78 145,135 120,170 80,170 55,135" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <polygon points="100,90 120,125 80,125" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
        <circle cx="100" cy="112" r="6" fill="#ffffff"/>
        <polygon points="78,172 98,172 94,260 76,260" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="122,172 102,172 106,260 124,260" fill="none" stroke="#94a3b8" stroke-width="2"/>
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
  } catch (e) {
    // Graceful fallback
  }
}

// --- HEADER SCROLL STATE ---
function setupHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// --- ARMOR VAULT ---
function setupSuitSelector() {
  const buttons = document.querySelectorAll('.vault-tab');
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

  function setViewMode(mode) {
    const isPhoto = mode === 'photo';
    if (viewModePhotoBtn) viewModePhotoBtn.classList.toggle('active', isPhoto);
    if (viewModeSchematicBtn) viewModeSchematicBtn.classList.toggle('active', !isPhoto);
    if (photoWrapper) photoWrapper.style.display = isPhoto ? 'flex' : 'none';
    if (svgWrapper) svgWrapper.style.display = isPhoto ? 'none' : 'block';
  }

  if (viewModePhotoBtn) viewModePhotoBtn.addEventListener('click', () => setViewMode('photo'));
  if (viewModeSchematicBtn) viewModeSchematicBtn.addEventListener('click', () => setViewMode('schematic'));

  function updateSuit(key) {
    const data = SUIT_DATA[key];
    if (!data) return;

    buttons.forEach((b) => b.classList.toggle('active', b.dataset.suit === key));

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
      photoImage.style.opacity = '0.25';
      setTimeout(() => {
        photoImage.src = data.photo;
        photoImage.alt = data.name;
        photoImage.style.opacity = '1';
      }, 120);
    }

    if (svgWrapper) {
      svgWrapper.innerHTML = data.wireframeSvg;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => updateSuit(btn.dataset.suit));
  });

  updateSuit('mark3');
  setViewMode('photo');

  // Hotspots
  const hotspots = document.querySelectorAll('.hotspot');
  const detailText = document.getElementById('hotspotDetailText');

  hotspots.forEach((hs) => {
    const showInfo = () => {
      if (detailText) detailText.textContent = hs.dataset.info;
    };
    hs.addEventListener('mouseenter', showInfo);
    hs.addEventListener('focus', showInfo);
    hs.addEventListener('click', showInfo);
  });

  // Diagnostic modal trigger
  const simBtn = document.getElementById('simulateArmBtn');
  if (simBtn) {
    simBtn.addEventListener('click', () => {
      speakJarvis('All exosuit diagnostics nominal. Power levels at one hundred percent.');
      openModal(
        'Exosuit System Diagnostic',
        '<p><strong>Arc Power Core:</strong> 100% Optimal<br/><strong>Flight Stabilization:</strong> Calibrated<br/><strong>Telemetry Uplink:</strong> Online</p><p style="margin-top:12px;color:#64748b;">"Sometimes you gotta run before you can walk." — Tony Stark</p>'
      );
    });
  }
}

// --- J.A.R.V.I.S. TERMINAL ---
function setupTerminal() {
  const body = document.getElementById('terminalBody');
  const input = document.getElementById('termInput');
  const submitBtn = document.getElementById('termSubmitBtn');
  const quickChips = document.querySelectorAll('.cmd-chip');

  if (!body || !input) return;

  const COMMANDS = {
    help: () => {
      speakJarvis('Displaying authorized Stark Industries command directory.');
      return [
        'AVAILABLE COMMANDS:',
        '  status       - Corporate clean-energy grid & orbital telemetry',
        '  suits        - Active exosuit inventory in the Armor Vault',
        '  jarvis       - Query J.A.R.V.I.S. operational status',
        '  avengers     - Strategic response team readiness',
        '  pepper       - Executive office message status',
        '  iamironman   - Executive authentication protocol',
        '  clear        - Clear console output'
      ];
    },
    status: () => {
      speakJarvis('All primary grids are operational, sir. Global Arc output is nominal.');
      return [
        'STARK INDUSTRIES GLOBAL STATUS:',
        '  • Metropolitan Arc Grid: 100% Operational (4,892 GW)',
        '  • Orbital Relays: GEO-23 stable, 0.008 ms latency',
        '  • Carbon Footprint: Zero-emission certified',
        '  • Corporate Status: NYSE STARK $1,428.60 (+18.4%)'
      ];
    },
    suits: () => {
      speakJarvis('Accessing the armor vault. All exosuit prototypes are standing by.');
      return [
        'ARMOR VAULT INVENTORY:',
        '  • Mark III  — Classic Gold-Titanium Showroom',
        '  • Mark I    — Original Prototype',
        '  • Mark XLIV — Veronica Hulkbuster Platform',
        '  • Mark XLII — Autonomous Prehensile System',
        '  • Mark VII  — Heavy Tactical Architecture'
      ];
    },
    jarvis: () => {
      speakJarvis('Always at your service, sir. All corporate systems are functioning within normal parameters.');
      return [
        'J.A.R.V.I.S.: "At your service, sir. All corporate and clean-energy systems are functioning within normal parameters."'
      ];
    },
    avengers: () => {
      speakJarvis('Strategic response telemetry linked. All channels nominal.');
      return [
        'STRATEGIC RESPONSE INITIATIVE:',
        '  • Tactical Operations: Active',
        '  • Gamma Research Lab: Containment stable',
        '  • Global Communications: Encrypted'
      ];
    },
    pepper: () => {
      speakJarvis('Connecting to Miss Potts executive office.');
      return [
        'EXECUTIVE OFFICE — VIRGINIA POTTS: "Board briefing begins at 14:00 at Stark Tower. Clean Energy Q4 report is ready for review."'
      ];
    },
    iamironman: () => {
      speakJarvis('Authentication accepted, Mister Stark. Welcome back.');
      return [
        '>>> EXECUTIVE AUTHENTICATION ACCEPTED: ANTHONY EDWARD STARK',
        '>>> "And I... am... Iron Man."'
      ];
    },
    clear: () => {
      body.innerHTML = '';
      return [];
    }
  };

  function executeCommand(cmdText) {
    const raw = cmdText.trim();
    if (!raw) return;

    const echo = document.createElement('div');
    echo.className = 'term-line cmd-echo';
    echo.textContent = `stark@corp:~$ ${raw}`;
    body.appendChild(echo);

    const cmd = raw.toLowerCase();
    const responseLines = COMMANDS[cmd]
      ? COMMANDS[cmd]()
      : (() => {
          speakJarvis('Command not recognized. Please consult the help directory.');
          return [`Command not recognized: "${raw}". Type "help" for available commands.`];
        })();

    responseLines.forEach((line) => {
      const resp = document.createElement('div');
      resp.className = 'term-line';
      resp.textContent = line;
      body.appendChild(resp);
    });

    body.scrollTop = body.scrollHeight;
    input.value = '';
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeCommand(input.value);
  });

  if (submitBtn) {
    submitBtn.addEventListener('click', () => executeCommand(input.value));
  }

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => executeCommand(chip.dataset.cmd));
  });
}

// --- MODAL SYSTEM ---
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
      '<p>Your proposal submission portal is ready. The September Foundation funds bold university and independent clean-energy research with zero bureaucracy.</p><p style="margin-top:12px;"><strong>Status:</strong> Accepting 2026 Q4 Applications — reviewed directly by Stark R&amp;D.</p>'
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
  const soundIcon = document.getElementById('soundIcon');
  const soundLabel = document.getElementById('soundLabel');
  const voiceBadge = document.getElementById('voiceStatusBadge');

  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (!soundEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (soundIcon) soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    if (soundLabel) soundLabel.textContent = soundEnabled ? 'Audio On' : 'Muted';
    if (voiceBadge) voiceBadge.textContent = soundEnabled ? 'Voice Ready' : 'Voice Muted';
  });
}

// --- MOBILE NAVIGATION DRAWER ---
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

  links.forEach((link) => link.addEventListener('click', closeMobileDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      closeModal();
    }
  });
}

// --- PWA SERVICE WORKER & INSTALL PROMPT ---
function setupPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fallback if served from unsupported context
      });
    });
  }

  let deferredPrompt = null;
  const installBtn = document.getElementById('installAppBtn');
  const mobileInstallBtn = document.getElementById('mobileInstallBtn');

  const showInstallButtons = (visible) => {
    if (installBtn) installBtn.hidden = !visible;
    if (mobileInstallBtn) mobileInstallBtn.hidden = !visible;
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButtons(true);
  });

  const triggerInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try {
      await deferredPrompt.userChoice;
    } catch (e) {}
    deferredPrompt = null;
    showInstallButtons(false);
    closeMobileDrawer();
  };

  if (installBtn) installBtn.addEventListener('click', triggerInstall);
  if (mobileInstallBtn) mobileInstallBtn.addEventListener('click', triggerInstall);

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showInstallButtons(false);
  });
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  setupHeaderScroll();
  setupSuitSelector();
  setupTerminal();
  setupModal();
  setupAudioToggle();
  setupMobileDrawer();
  setupPWA();
});
