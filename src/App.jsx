import { useState, useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg:       #0a0e1a;
    --bg2:      #0f1420;
    --bg3:      #141b2e;
    --cyan:     #00ffff;
    --cyan2:    #00d4d4;
    --pink:     #ff2e97;
    --purple:   #a855f7;
    --text:     #e0e7ff;
    --muted:    #64748b;
    --border:   rgba(0,255,255,0.1);
    --glow:     0 0 40px rgba(0,255,255,0.3);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Rajdhani', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
  }

  ::selection { background: var(--cyan); color: var(--bg); }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--cyan2); border-radius: 3px; }

  /* ── RAIN CANVAS ── */
  #rain-canvas {
    position: fixed; inset: 0; z-index: 0;
    pointer-events: none; opacity: 1;
  }

  /* ── NAV ── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 1.5rem 4rem;
    transition: background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s;
  }
  nav.solid {
    background: rgba(10,14,26,0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 4px 30px rgba(0,0,0,0.3);
  }
  .nav-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.3rem;
    font-weight: 900;
    color: var(--cyan);
    letter-spacing: 0.08em;
    cursor: pointer;
    text-transform: uppercase;
    text-shadow: 0 0 20px rgba(0,255,255,0.5);
  }
  .nav-logo span { color: var(--pink); }
  .nav-links { display: flex; gap: 3rem; list-style: none; }
  .nav-links a {
    text-decoration: none;
    color: var(--muted);
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    position: relative;
    transition: color 0.25s;
  }
  .nav-links a.active,
  .nav-links a:hover { color: var(--cyan); text-shadow: 0 0 10px rgba(0,255,255,0.6); }
  .nav-links a::before {
    content: '';
    position: absolute; top: -8px; left: 50%; transform: translateX(-50%);
    width: 4px; height: 4px;
    background: var(--cyan);
    border-radius: 50%;
    opacity: 0; transition: opacity 0.25s;
  }
  .nav-links a.active::before,
  .nav-links a:hover::before { opacity: 1; }

  /* ── PAGE BASE ── */
  .page { position: relative; z-index: 1; min-height: 100vh; background: transparent; }
  .container { max-width: 1300px; margin: 0 auto; padding: 0 4rem; }
  .section { padding: 8rem 0; }
  .section-tag {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.75rem;
    color: var(--cyan);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
    display: flex; align-items: center; gap: 0.6rem;
  }
  .section-tag::before { content: '◆'; font-size: 0.6rem; }
  .section-title {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 900;
    line-height: 1;
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }
  .gradient-text {
    background: linear-gradient(135deg, var(--cyan) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .neon-line { width: 60px; height: 3px; background: var(--cyan); box-shadow: var(--glow); margin: 1.5rem 0 3rem; }

  /* ── HERO ── */
  .hero-page {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    padding: 6rem 4rem 4rem;
  }
  .hero-content { text-align: center; max-width: 900px; }
  .hero-glitch {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(4rem, 10vw, 9rem);
    font-weight: 900;
    line-height: 0.9;
    text-transform: uppercase;
    letter-spacing: -0.03em;
    margin-bottom: 1.5rem;
    position: relative;
    animation: fadeIn 0.8s 0.2s backwards;
  }
  .hero-glitch .line1 { color: var(--cyan); text-shadow: 0 0 30px rgba(0,255,255,0.8); }
  .hero-glitch .line2 { 
    color: var(--pink); 
    text-shadow: 0 0 30px rgba(255,46,151,0.8); 
    display: block; 
    margin-top: -0.15em;
  }
  .hero-subtitle {
    font-size: clamp(1.2rem, 2.5vw, 1.8rem);
    font-weight: 600;
    color: var(--text);
    margin-bottom: 1.5rem;
    letter-spacing: 0.05em;
    animation: fadeIn 0.8s 0.4s backwards;
  }
  .hero-subtitle span { color: var(--purple); }
  .hero-desc {
    font-size: 1.15rem;
    color: var(--muted);
    max-width: 650px;
    margin: 0 auto 3rem;
    line-height: 1.8;
    animation: fadeIn 0.8s 0.6s backwards;
  }
  .hero-btns {
    display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap;
    animation: fadeIn 0.8s 0.8s backwards;
  }
  .btn-neon {
    padding: 1rem 2.5rem;
    background: transparent;
    color: var(--cyan);
    border: 2px solid var(--cyan);
    font-family: 'Rajdhani', sans-serif;
    font-size: 1rem; font-weight: 700;
    letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; text-decoration: none;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
  }
  .btn-neon::before {
    content: '';
    position: absolute; inset: 0;
    background: var(--cyan);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.3s;
    z-index: -1;
  }
  .btn-neon:hover { color: var(--bg); box-shadow: var(--glow); }
  .btn-neon:hover::before { transform: scaleX(1); }
  .btn-neon.pink { color: var(--pink); border-color: var(--pink); }
  .btn-neon.pink::before { background: var(--pink); }
  .btn-neon.pink:hover { box-shadow: 0 0 40px rgba(255,46,151,0.3); }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* ── ABOUT ── */
  .about-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 5rem; align-items: center; }
  .about-avatar-wrap { position: relative; }
  .about-avatar-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 3/4;
    background: rgba(20,27,46,0.6);
    border: 2px solid var(--cyan);
    box-shadow: var(--glow);
    display: flex; align-items: center; justify-content: center;
    font-size: 7rem; font-weight: 900;
    color: rgba(0,255,255,0.15);
    font-family: 'Orbitron', sans-serif;
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  }
  .about-avatar-frame img {
    position: absolute; inset: 0;
    width: 100%; height: 100%; object-fit: cover; object-position: center top;
  }
  .about-badge {
    position: absolute; bottom: -1.5rem; right: -1.5rem;
    background: var(--pink); color: var(--bg);
    width: 100px; height: 100px;
    border-radius: 50%;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    font-weight: 900; z-index: 2;
    box-shadow: 0 0 40px rgba(255,46,151,0.5);
    border: 3px solid var(--bg);
  }
  .about-badge .num { font-size: 2rem; line-height: 1; }
  .about-badge .lbl { font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.2rem; }

  .about-text p {
    font-size: 1.1rem; line-height: 1.85; color: var(--muted);
    margin-bottom: 1.5rem;
  }
  .about-info-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1rem; margin-top: 2.5rem; padding-top: 2.5rem;
    border-top: 1px solid var(--border);
  }
  .info-cell { display: flex; flex-direction: column; gap: 0.3rem; }
  .info-label {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.7rem; color: var(--cyan);
    letter-spacing: 0.15em; text-transform: uppercase;
  }
  .info-data { font-size: 1rem; color: var(--text); font-weight: 600; }

  /* ── PROJECTS GRID ── */
  .projects-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 2rem;
  }
  .project-card {
    background: rgba(15,20,32,0.72);
    backdrop-filter: blur(6px);
    border: 2px solid var(--border);
    overflow: hidden;
    transition: all 0.3s;
    position: relative;
    cursor: pointer;
  }
  .project-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .project-card:hover { 
    transform: translateY(-8px); 
    border-color: var(--cyan); 
    box-shadow: 0 25px 60px rgba(0,0,0,0.5), var(--glow);
  }
  .project-card:hover::before { opacity: 1; }
  .project-thumb {
    height: 180px; background: rgba(20,27,46,0.6);
    display: flex; align-items: center; justify-content: center;
    font-size: 4rem; position: relative; overflow: hidden;
    border-bottom: 2px solid var(--border);
  }
  .project-overlay {
    position: absolute; inset: 0;
    background: rgba(0,255,255,0.05);
    backdrop-filter: blur(2px);
    display: flex; align-items: center; justify-content: center; gap: 1rem;
    opacity: 0; transition: opacity 0.3s;
  }
  .project-card:hover .project-overlay { opacity: 1; }
  .project-link {
    padding: 0.6rem 1.5rem;
    background: var(--cyan); color: var(--bg);
    font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; text-decoration: none;
    border: none; cursor: pointer;
    transition: all 0.2s;
  }
  .project-link:hover { background: var(--cyan2); transform: scale(1.05); }
  .project-link.outline {
    background: transparent; color: var(--cyan);
    border: 2px solid var(--cyan);
  }
  .project-link.outline:hover { background: rgba(0,255,255,0.1); }
  .project-body { padding: 1.75rem; }
  .project-tech { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
  .tech-badge {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--purple); border: 1px solid rgba(168,85,247,0.3);
    padding: 0.25rem 0.6rem; background: rgba(168,85,247,0.05);
  }
  .project-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.3rem; font-weight: 700; margin-bottom: 0.75rem;
    letter-spacing: -0.01em;
  }
  .project-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.75; }

  /* ── CONTACT FORM ── */
  .contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 5rem; }
  .contact-info p { font-size: 1.1rem; color: var(--muted); line-height: 1.85; margin-bottom: 2.5rem; }
  .contact-items { display: flex; flex-direction: column; gap: 1.5rem; }
  .contact-item { display: flex; align-items: center; gap: 1.25rem; }
  .contact-icon {
    width: 50px; height: 50px;
    background: rgba(20,27,46,0.6); border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.3rem; flex-shrink: 0;
    transition: all 0.3s;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
  }
  .contact-item:hover .contact-icon { border-color: var(--cyan); background: rgba(0,255,255,0.05); }
  .contact-label {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.7rem; color: var(--cyan);
    letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 0.2rem;
  }
  .contact-value { font-size: 1rem; color: var(--text); font-weight: 600; }
  .contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
  .form-label {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.7rem; color: var(--muted);
    letter-spacing: 0.15em; text-transform: uppercase;
    display: block; margin-bottom: 0.5rem;
  }
  .form-input, .form-textarea {
    width: 100%; padding: 1rem 1.25rem;
    background: rgba(20,27,46,0.6); border: 2px solid var(--border);
    color: var(--text);
    font-family: 'Rajdhani', sans-serif; font-size: 1rem;
    outline: none; transition: border-color 0.3s;
  }
  .form-input:focus, .form-textarea:focus { border-color: var(--cyan); box-shadow: var(--glow); }
  .form-input::placeholder, .form-textarea::placeholder { color: var(--muted); }
  .form-textarea { resize: vertical; min-height: 140px; }

  /* ── FOOTER ── */
  footer {
    background: rgba(15,20,32,0.75);
    backdrop-filter: blur(10px);
    border-top: 2px solid var(--border);
    padding: 3rem 4rem;
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 1.5rem;
  }
  .footer-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.1rem; font-weight: 900;
    color: var(--cyan); letter-spacing: 0.08em;
    text-transform: uppercase;
    text-shadow: 0 0 15px rgba(0,255,255,0.5);
  }
  .footer-copy { font-size: 0.9rem; color: var(--muted); }
  .footer-copy span { color: var(--pink); }
  .footer-social { display: flex; gap: 0.75rem; }
  .social-btn {
    width: 42px; height: 42px;
    background: rgba(20,27,46,0.6); border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; text-decoration: none; color: var(--muted);
    transition: all 0.3s;
    clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
  }
  .social-btn:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(0,255,255,0.05); }

  /* ── TOAST ── */
  .toast {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
    background: var(--cyan); color: var(--bg);
    padding: 1rem 2rem;
    font-family: 'Rajdhani', sans-serif; font-size: 0.95rem; font-weight: 700;
    display: flex; align-items: center; gap: 0.75rem;
    box-shadow: var(--glow);
    border: 2px solid var(--cyan);
    animation: toastSlide 0.4s forwards;
  }
  .toast.out { animation: toastSlideOut 0.4s forwards; }
  @keyframes toastSlide { from{opacity:0;transform:translateX(100px)} to{opacity:1;transform:translateX(0)} }
  @keyframes toastSlideOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(100px)} }

  /* ── RESPONSIVE ── */
  @media (max-width: 1000px) {
    nav, .container, footer { padding-left: 2rem; padding-right: 2rem; }
    .nav-links { gap: 2rem; }
    .section { padding: 6rem 0; }
    .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
    .projects-grid { grid-template-columns: 1fr; }
    footer { flex-direction: column; text-align: center; }
  }
  @media (max-width: 600px) {
    .nav-links { display: none; }
    .hero-page { padding: 5rem 2rem 3rem; }
  }
`;

const PROJECTS = [
  {
    emoji: "🎨",
    name: "Bootstrap & Sass Bio",
    desc: "A responsive biography website built with Bootstrap and Sass for modern styling and accessibility.",
    tags: ["Bootstrap", "Sass", "HTML", "CSS"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/bootstrap-and-sass-bio/",
    github: "https://github.com/couragetinashemapisa-coder/responsive-website"
  },
  {
    emoji: "🧮",
    name: "Calculator App",
    desc: "A functional calculator application with a clean interface for basic mathematical operations.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/calculator/",
    github: "https://github.com/couragetinashemapisa-coder/calculator"
  },
  {
    emoji: "📦",
    name: "Box Project",
    desc: "An interactive box-based project showcasing DOM manipulation and JavaScript functionality.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/box/",
    github: "https://github.com/couragetinashemapisa-coder/box"
  },
  {
    emoji: "🎲",
    name: "LUDO Game",
    desc: "A digital implementation of the classic LUDO board game with interactive gameplay.",
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/ludo-game/",
    github: "https://github.com/couragetinashemapisa-coder/ludo-game"
  },
  {
    emoji: "👨‍🏫",
    name: "Mentors Bio",
    desc: "A professional biography page for mentors featuring clean layout and responsive design.",
    tags: ["HTML",],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/mentors-bio/",
    github: "https://github.com/couragetinashemapisa-coder/mentors-bio"
  },
  {
    emoji: "💼",
    name: "My Self Bio",
    desc: "A personal biography website showcasing skills, experience, and projects in an elegant layout.",
    tags: ["HTML",],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/myself-basic-html/",
    github: "https://github.com/couragetinashemapisa-coder/my-self"
  },
  {
    emoji: "🎭",
    name: "Mixin Project",
    desc: "A creative project demonstrating CSS mixins and advanced styling techniques.",
    tags: ["Sass", "HTML", "CSS"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/mixin/",
    github: "https://github.com/couragetinashemapisa-coder/mixin"
  },
  {
    emoji: "🌐",
    name: "Bio Portfolio V2",
    desc: "An enhanced version of my personal portfolio with improved UX and animations.",
    tags: ["HTML", "CSS",],
    live: "https://couragemapisa.sigmasystems.co.zw/",
    github: "https://github.com/couragetinashemapisa-coder/my-bio"
  },
  {
    emoji: "🎂",
    name: "Age Checker",
    desc: "An interactive age calculator that prompts users to enter their birth year and instantly computes and displays their current age using JavaScript date logic.",
    tags: ["JavaScript", "HTML", "DOM"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/age-checker/",
    github: "https://github.com/couragetinashemapisa-coder/age-checker"
  },
  {
    emoji: "🪪",
    name: "Profile ",
    desc: "A sleek, animated profile card UI showcasing personal info, social links, and a clean modern design with hover effects.",
    tags: ["HTML", "CSS", "JavaScript", "REACT"],
    live: "",
    github: "https://github.com/couragetinashemapisa-coder/my-profile"
  },
  {
    emoji: "📱",
    name: "Simple App",
    desc: "A lightweight utility app demonstrating core JavaScript functionality with a minimal, user-friendly interface built for everyday use.",
    tags: ["JavaScript", "HTML", "CSS", "REACT"],
    live: "https://my-simple-app-react.netlify.app/",
    github: "https://github.com/couragetinashemapisa-coder/simple-app"
  },
  {
    emoji: "🎲",
    name: "Ludo React Game",
    desc: "A fully interactive Ludo board game rebuilt in React — featuring multi-player support, animated dice rolls, and smooth piece movement logic.",
    tags: ["React", "JavaScript", "CSS", "Game"],
    live: "https://ludo-game-react.netlify.app/",
    github: "https://github.com/couragetinashemapisa-coder/ludo-react"
  },
  {
    emoji: "🔁",
    name: " Loops Array",
    desc: "An interactive mini-app demonstrating core looping concepts in JavaScript — including for, while, do...while, and array iteration methods — with real-time output visualization.",
    tags: ["JavaScript", "Loops", "Logic", "Frontend"],
    live: "https://couragemapisa.sigmasystems.co.zw/projects/loops/",
    github: "https://github.com/couragetinashemapisa-coder/loop-array"
  }
];

const SKILLS = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "React", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "Git", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Python", level: 75 },
  { name: "MongoDB", level: 70 },
];

// ── RainCanvas ──────────────────────────────────────────────────────────────
function RainCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf, wind = 0.4, windTarget = 0.4, windTimer = 0;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    // ── Layer configs: [count, speedMin, speedMax, lengthMin, lengthMax, widthMin, widthMax, opacityMin, opacityMax, parallaxZ]
    const LAYERS = [
      { count: 60, sMin: 18, sMax: 28, lMin: 55, lMax: 90, wMin: 1.2, wMax: 2.0, oMin: 0.55, oMax: 0.85, z: 1.0 }, // close
      { count: 90, sMin: 11, sMax: 18, lMin: 30, lMax: 55, wMin: 0.6, wMax: 1.2, oMin: 0.28, oMax: 0.55, z: 0.6 }, // mid
      { count: 120, sMin: 5, sMax: 11, lMin: 12, lMax: 28, wMin: 0.3, wMax: 0.6, oMin: 0.10, oMax: 0.28, z: 0.3 }, // far
    ];

    // Splashes pool
    const splashes = [];

    // Build drops
    const drops = [];
    LAYERS.forEach((L) => {
      for (let i = 0; i < L.count; i++) {
        drops.push({
          x: Math.random() * (canvas.width + 200) - 100,
          y: Math.random() * canvas.height,
          speed: L.sMin + Math.random() * (L.sMax - L.sMin),
          length: L.lMin + Math.random() * (L.lMax - L.lMin),
          width: L.wMin + Math.random() * (L.wMax - L.wMin),
          opacity: L.oMin + Math.random() * (L.oMax - L.oMin),
          z: L.z,
          ...L,
        });
      }
    });

    // Spawn a splash at x, y with given layer opacity
    const spawnSplash = (x, y, opacity, z) => {
      const ringCount = z > 0.7 ? 3 : z > 0.4 ? 2 : 1;
      for (let r = 0; r < ringCount; r++) {
        splashes.push({
          x, y,
          rx: (3 + Math.random() * 6) * z,       // ellipse x radius
          ry: (1.5 + Math.random() * 2.5) * z,   // ellipse y radius (flat)
          life: 0,
          maxLife: 18 + Math.floor(Math.random() * 10),
          opacity: opacity * 0.9,
          delay: r * 4,
        });
      }
      // micro droplets bouncing up
      const dCount = z > 0.7 ? 5 : 2;
      for (let d = 0; d < dCount; d++) {
        const angle = -Math.PI + Math.random() * Math.PI;
        const speed = (1 + Math.random() * 3) * z;
        splashes.push({
          type: 'droplet',
          x, y,
          vx: Math.cos(angle) * speed,
          vy: -Math.abs(Math.sin(angle)) * speed * 2,
          life: 0,
          maxLife: 14 + Math.floor(Math.random() * 8),
          opacity: opacity * 0.7,
          size: (0.5 + Math.random() * 1.5) * z,
          delay: Math.floor(Math.random() * 3),
        });
      }
    };

    const draw = () => {
      // Subtle wind gust system
      windTimer++;
      if (windTimer > 120) {
        windTarget = 0.2 + Math.random() * 0.8;
        if (Math.random() < 0.3) windTarget *= -0.3;
        windTimer = 0;
      }
      wind += (windTarget - wind) * 0.008;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw rain drops back-to-front (already sorted by z in LAYERS build order)
      drops.forEach(d => {
        const windDrift = wind * d.z * 0.6;
        const angle = Math.atan2(d.speed, windDrift * 10);
        const dx = Math.cos(Math.PI / 2 - angle) * d.length;
        const dy = Math.sin(Math.PI / 2 - angle) * d.length;

        // Gradient per drop: head bright, tail transparent
        const grd = ctx.createLinearGradient(d.x, d.y, d.x - dx, d.y - dy);
        grd.addColorStop(0, `rgba(180,240,255,${d.opacity})`);
        grd.addColorStop(0.3, `rgba(0,220,255,${d.opacity * 0.7})`);
        grd.addColorStop(1, `rgba(0,180,255,0)`);

        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - dx, d.y - dy);
        ctx.strokeStyle = grd;
        ctx.lineWidth = d.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Tiny bright head dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.width * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,245,255,${d.opacity})`;
        ctx.fill();

        // Move drop
        d.x += windDrift;
        d.y += d.speed;

        if (d.y > canvas.height + d.length) {
          // Splash on "ground" at bottom region
          if (d.y < canvas.height + d.length + 5) {
            spawnSplash(d.x, canvas.height - 2, d.opacity, d.z);
          }
          d.y = -d.length - Math.random() * 100;
          d.x = Math.random() * (canvas.width + 200) - 100;
          d.opacity = d.oMin + Math.random() * (d.oMax - d.oMin);
          d.speed = d.sMin + Math.random() * (d.sMax - d.sMin);
          d.length = d.lMin + Math.random() * (d.lMax - d.lMin);
        }
        if (d.x > canvas.width + 50) d.x -= canvas.width + 100;
        if (d.x < -50) d.x += canvas.width + 100;
      });

      // Draw splashes
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        if (s.delay > 0) { s.delay--; continue; }
        s.life++;
        const t = s.life / s.maxLife;
        if (t >= 1) { splashes.splice(i, 1); continue; }

        const alpha = s.opacity * (1 - t);

        if (s.type === 'droplet') {
          s.vy += 0.25; // gravity
          s.x += s.vx;
          s.y += s.vy;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(150,230,255,${alpha})`;
          ctx.fill();
        } else {
          // Elliptical ring expanding outward
          const scale = 0.3 + t * 0.7;
          ctx.beginPath();
          ctx.ellipse(s.x, s.y, s.rx * scale, s.ry * scale, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,210,255,${alpha * 0.8})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas id="rain-canvas" ref={ref} />;
}

// ── SkillBar ─────────────────────────────────────────────────────────────────
function SkillBar({ name, level }) {
  const ref = useRef(null);
  const fillRef = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && fillRef.current) {
        fillRef.current.style.width = `${level}%`;
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level]);
  return (
    <div style={{ marginBottom: "1.5rem" }} ref={ref}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
        <span style={{ fontWeight: 700, fontSize: "1rem" }}>{name}</span>
        <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "0.85rem", color: "var(--cyan)" }}>{level}%</span>
      </div>
      <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
        <div ref={fillRef} style={{
          height: "100%",
          width: 0,
          background: "linear-gradient(90deg, var(--cyan2), var(--cyan))",
          transition: "width 1.2s cubic-bezier(0.16,1,0.3,1)",
          boxShadow: "0 0 10px rgba(0,255,255,0.5)"
        }} />
      </div>
    </div>
  );
}

// ── HomePage ─────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  return (
    <div className="page hero-page">
      <div className="hero-content">
        <h1 className="hero-glitch">
          <span className="line1">Courage</span>
          <span className="line2">Mapisa</span>
        </h1>
        <p className="hero-subtitle">
          Front End Developer &amp; <span>Creative Coder</span>
        </p>
        <p className="hero-desc">
          I craft high-performance web applications with cutting-edge technologies.
          From pixel-perfect UIs to scalable backends — let's build something legendary.
        </p>
        <div className="hero-btns">
          <button className="btn-neon" onClick={() => setPage("projects")}>
            View Projects
          </button>
          <button className="btn-neon pink" onClick={() => setPage("contact")}>
            Hire Me
          </button>
        </div>
      </div>
    </div>
  );
}

// ── AboutPage ────────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div className="page">
      <div className="section">
        <div className="container">
          <p className="section-tag">Who am I?</p>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="neon-line" />
          <div className="about-grid">
            <div className="about-avatar-wrap">
              <div className="about-avatar-frame">
                <a href="https://couragemapisa.sigmasystems.co.zw/images/my-photo.jpg" target="_blank" rel="noopener noreferrer">
                  <img src="https://couragemapisa.sigmasystems.co.zw/images/my-photo.jpg" alt="Courage Mapisa" />
                </a>
                
            </div>
            <div className="about-badge">
              <span className="num">2+</span>
              <span className="lbl">Years</span>
            </div>
          </div>
          <div className="about-text">
            <p>
              I'm a passionate Front End Developer with experience building web applications
              that are fast, accessible, and visually stunning. I love creating elegant
              solutions to complex problems.
            </p>
            <p>
              My journey in tech started when I built my first website in high school. Since then,
              I've worked on projects ranging from responsive bios to fully interactive games —
              always pushing to improve my craft and stay ahead of the curve.
            </p>
            <div className="about-info-grid">
              <div className="info-cell">
                <span className="info-label">Name</span>
                <span className="info-data">Courage Mapisa</span>
              </div>
              <div className="info-cell">
                <span className="info-label">Location</span>
                <span className="info-data">Bindura, Zimbabwe</span>
              </div>
              <div className="info-cell">
                <span className="info-label">Email</span>
                <span className="info-data">couragetinashemapisa@example.com</span>
              </div>
              <div className="info-cell">
                <span className="info-label">Experience</span>
                <span className="info-data">2+ Years</span>
              </div>
            </div>
            <div style={{ marginTop: "3rem" }}>
              <p className="section-tag">My Skills</p>
              <div className="neon-line" style={{ margin: "1rem 0 2rem" }} />
              {SKILLS.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
    </div >
  );
}

// ── ProjectsPage ─────────────────────────────────────────────────────────────
function ProjectsPage() {
  return (
    <div className="page">
      <div className="section">
        <div className="container">
          <p className="section-tag">My Work</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="neon-line" />
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div className="project-card" key={i}>
                <div className="project-thumb">
                  {p.emoji}
                  <div className="project-overlay">
                    <a className="project-link" href={p.live} target="_blank" rel="noopener noreferrer">Live</a>
                    <a className="project-link outline" href={p.github} target="_blank" rel="noopener noreferrer">Code</a>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-tech">
                    {p.tags.map(t => <span className="tech-badge" key={t}>{t}</span>)}
                  </div>
                  <h3 className="project-title">{p.name}</h3>
                  <p className="project-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ContactPage ──────────────────────────────────────────────────────────────
function ContactPage({ onSend }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const send = () => {
    if (!form.name || !form.email) return;
    onSend();
    setForm({ name: "", email: "", subject: "", message: "" });
  };
  return (
    <div className="page">
      <div className="section">
        <div className="container">
          <p className="section-tag">Let's Connect</p>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="neon-line" />
          <div className="contact-grid">
            <div className="contact-info">
              <p>
                I'm always open to new opportunities and collaborations. Whether it's a project,
                a question, or just a chat — my inbox is open.
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">Bindura, Zimbabwe</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">✉️</div>
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value">couragetinashemapisa@example.com</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📱</div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">+263 71 204 7476</div>
                  </div>
                </div>
              </div>
            </div>
            <form name="contact" method="POST" data-netlify="true">
              <input type="hidden" name="form-name" value="contact" />

              <div>
                <label className="form-label">Your Name</label>
                <input
                  name="name"
                  className="form-input"
                  placeholder="Courage Mapisa"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="form-label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                />
              </div>

              <div>
                <label className="form-label">Subject</label>
                <input
                  name="subject"
                  className="form-input"
                  placeholder="Let's work together"
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                />
              </div>

              <div>
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project…"
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn-neon">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(false);
  const [toastOut, setToastOut] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleSend = () => {
    setToast(true); setToastOut(false);
    setTimeout(() => setToastOut(true), 2600);
    setTimeout(() => { setToast(false); setToastOut(false); }, 3100);
  };

  return (
    <>
      <style>{css}</style>
      <RainCanvas />

      {/* ── NAV ── */}
      <nav className={navSolid ? "solid" : ""}>
        <div className="nav-logo" onClick={() => setPage("home")}>
          Courage<span></span>
        </div>
        <ul className="nav-links">
          {["home", "about", "projects", "contact"].map(p => (
            <li key={p}>
              <a
                href="#"
                className={page === p ? "active" : ""}
                onClick={e => { e.preventDefault(); setPage(p); }}
              >
                {p}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── PAGES ── */}
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "about" && <AboutPage />}
      {page === "projects" && <ProjectsPage />}
      {page === "contact" && <ContactPage onSend={handleSend} />}

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-logo" Courage></div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Courage Mapisa · Made with <span>♥</span> in Zimbabwe
        </p>
        <div className="footer-social">
          <a className="social-btn" href="https://github.com/couragetinashemapisa-coder" target="_blank" rel="noopener noreferrer" title="GitHub">🐙</a>
          .<a
            className="social-btn"
            href="https://www.facebook.com/TinasheMapisa"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
          >
            📘
          </a>

          <a
            className="social-btn"
            href="https://www.tiktok.com/couragetinashemapisa@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            title="TikTok"
          >
            🎵
          </a>

          <a
            className="social-btn"
            href="https://wa.me/263712047476"
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp"
          >
            💬
          </a>
          <a className="social-btn" href="https://x.com/home@CourageMapisa" title="Twitter">🐦</a>
        </div>
      </footer>

      {/* ── TOAST ── */}
      {toast && <div className={`toast${toastOut ? " out" : ""}`}>✓ Message sent! I'll be in touch soon.</div>}
    </>
  );
}
