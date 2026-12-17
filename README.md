/* ---------- Fonts ---------- */
@font-face { font-family: "Big Shoulders"; src: url("big-shoulders-800.woff2") format("woff2"); font-weight: 800; font-display: swap; }
@font-face { font-family: "Big Shoulders"; src: url("big-shoulders-900.woff2") format("woff2"); font-weight: 900; font-display: swap; }
@font-face { font-family: "Public Sans"; src: url("public-sans-400.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Public Sans"; src: url("public-sans-600.woff2") format("woff2"); font-weight: 600 700; font-display: swap; }
@font-face { font-family: "DSEG7"; src: url("dseg7-bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }

/* ---------- Tokens ---------- */
:root {
  --bottle: #0B3B2E;
  --bottle-soft: #16503F;
  --paper: #F3F6F1;
  --white: #FFFFFF;
  --volt: #FFC61A;
  --safe: #0E7A53;
  --cliff: #C9302C;
  --cliff-deep: #741716;
  --lcd: #C8D6B8;
  --lcd-ink: #1C2B1A;
  --text: #173229;
  --muted: #53665E;
  --line: #D5DED5;

  --display: "Big Shoulders", "Arial Narrow", sans-serif;
  --body: "Public Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --pad: clamp(20px, 5vw, 48px);
}

/* ---------- Base ---------- */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--text);
  font: 400 1.0625rem/1.6 var(--body);
  overflow-x: hidden;
}
h1, h2, h3, p, figure, ol, ul, dl, dd { margin: 0; }
h2 {
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(2.3rem, 5.5vw, 4rem);
  line-height: 1;
  color: var(--bottle);
  text-wrap: balance;
}
h3 { line-height: 1.25; text-wrap: balance; }
.wrap { width: min(1160px, 100% - 2 * var(--pad)); margin-inline: auto; }
.section { padding-block: clamp(64px, 9vw, 112px); }
.section-intro { margin-top: 14px; max-width: 58ch; color: var(--muted); font-size: 1.125rem; }
[hidden] { display: none !important; }
:focus-visible { outline: 3px solid var(--volt); outline-offset: 3px; }
.section :focus-visible { outline-color: var(--safe); }

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 50px; padding: 12px 24px;
  border: 2px solid var(--volt); border-radius: 8px;
  background: var(--volt); color: var(--bottle);
  font: 600 1rem/1.2 var(--body); text-decoration: none; cursor: pointer;
  transition: transform .12s ease;
}
.btn:active { transform: translateY(2px); }
.btn-small { min-height: 42px; padding: 8px 16px; font-size: .9375rem; }
.btn-outline { background: transparent; border-color: rgb(255 255 255 / .45); color: var(--white); }
.btn-outline:hover { border-color: var(--white); }
.btn-dark { background: var(--bottle); border-color: var(--bottle); color: var(--white); }
.btn-dark:hover { background: var(--bottle-soft); border-color: var(--bottle-soft); }
.btn-outline-dark { background: transparent; border-color: var(--bottle); color: var(--bottle); }

/* ---------- Top bar ---------- */
.topbar {
  position: sticky; top: 0; z-index: 10;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 10px var(--pad);
  background: var(--bottle);
  border-bottom: 1px solid rgb(255 255 255 / .12);
}
.logo {
  font-family: var(--display); font-weight: 900; font-size: 2rem; line-height: 1;
  color: var(--volt); text-decoration: none;
}
.topbar nav { display: flex; gap: 26px; }
.topbar nav a { color: #CFE0D8; text-decoration: none; font-size: .9375rem; }
.topbar nav a:hover { color: var(--white); }

/* ---------- Hero ---------- */
.hero {
  background: var(--bottle);
  color: var(--white);
  padding-block: clamp(40px, 6vw, 76px) clamp(56px, 7vw, 92px);
  transition: background-color .45s ease;
}
.hero[data-state="over"] { background: var(--cliff-deep); }
.hero-grid {
  display: grid; grid-template-columns: 1.08fr .92fr;
  gap: clamp(32px, 6vw, 80px); align-items: center;
}
.hero h1 { display: flex; flex-direction: column; }
.hero-name {
  font-family: var(--display); font-weight: 900;
  font-size: clamp(9.5rem, 24vw, 19rem);
  line-height: .78; letter-spacing: -.01em;
  color: var(--volt);
  margin-left: -.035em;
}
.hero-promise {
  margin-top: 28px;
  font-family: var(--display); font-weight: 800;
  font-size: clamp(2.1rem, 4.2vw, 3.5rem);
  line-height: 1.02; text-wrap: balance;
}
.hero-lead { margin-top: 20px; max-width: 52ch; color: #D7E5DE; font-size: 1.125rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }

/* The meter */
.meter {
  background: #EDF0EA; color: var(--text);
  border-radius: 28px 28px 20px 20px;
  padding: 22px clamp(18px, 2.6vw, 30px) 26px;
  border: 1px solid #fff;
  box-shadow: inset 0 -8px 0 #D4DBD1, 0 26px 50px rgb(0 0 0 / .35);
  min-width: 0;
}
.meter-title { text-align: center; font-weight: 600; margin-bottom: 16px; }
.lcd {
  background: var(--lcd); color: var(--lcd-ink);
  border: 8px solid #33413A; border-radius: 14px;
  padding: 12px 16px 16px;
  box-shadow: inset 0 3px 12px rgb(0 0 0 / .25);
  transition: background-color .35s ease, color .35s ease;
}
.hero[data-state="over"] .lcd { background: #F2B5AA; color: #5A0E0C; }
.lcd-caption { display: block; font-size: .8125rem; font-weight: 600; }
.lcd-screen { display: flex; align-items: baseline; justify-content: center; gap: 12px; margin-top: 8px; }
.lcd-digits {
  position: relative; display: inline-block;
  font-family: "DSEG7", monospace; font-weight: 700;
  font-size: clamp(4.4rem, 8vw, 6.6rem); line-height: 1;
}
.lcd-ghost { opacity: .09; }
.lcd-value { position: absolute; inset: 0; text-align: right; font: inherit; }
.lcd-unit { font-weight: 600; }

.slider-row { display: flex; align-items: center; gap: 12px; margin-top: 20px; }
.step {
  flex: none; width: 46px; height: 46px; border-radius: 50%;
  border: 0; background: #33413A; color: var(--white);
  font: 600 1.6rem/1 var(--body); cursor: pointer;
  box-shadow: 0 3px 0 #1D2621; touch-action: manipulation;
}
.step:active { transform: translateY(2px); box-shadow: 0 1px 0 #1D2621; }
.meter :focus-visible { outline-color: var(--safe); }
#slider {
  -webkit-appearance: none; appearance: none;
  flex: 1; min-width: 0; height: 36px; margin: 0; background: transparent; cursor: pointer;
}
#slider::-webkit-slider-runnable-track {
  height: 10px; border-radius: 6px;
  background: linear-gradient(90deg, var(--safe) 0 50.5%, var(--cliff) 50.5% 100%);
}
#slider::-moz-range-track {
  height: 10px; border-radius: 6px;
  background: linear-gradient(90deg, var(--safe) 0 50.5%, var(--cliff) 50.5% 100%);
}
#slider::-webkit-slider-thumb {
  -webkit-appearance: none; appearance: none;
  width: 32px; height: 32px; margin-top: -11px; border-radius: 50%;
  background: var(--volt); border: 4px solid #33413A;
}
#slider::-moz-range-thumb {
  box-sizing: border-box; width: 32px; height: 32px; border-radius: 50%;
  background: var(--volt); border: 4px solid #33413A;
}
.slider-scale {
  display: flex; justify-content: space-between;
  padding: 0 58px; font-size: .8125rem; color: var(--muted);
}
.slider-scale .limit { font-weight: 600; color: var(--text); }

.bill {
  display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px;
  margin-top: 18px; padding-top: 16px; border-top: 2px dashed #B9C4B8;
}
.bill strong {
  font-family: var(--display); font-weight: 900; font-size: clamp(2.5rem, 4.4vw, 3.4rem);
  line-height: 1; color: var(--safe); font-variant-numeric: tabular-nums;
  transition: color .3s ease;
}
.hero[data-state="over"] .bill strong { color: var(--cliff); }
.verdict {
  margin-top: 14px; padding: 12px 14px; border-radius: 10px;
  background: #DCEBDF; color: #0C4A33;
  min-height: 7.6em; line-height: 1.45;
  transition: background-color .3s ease, color .3s ease;
}
.verdict strong { display: block; margin-bottom: 3px; }
.hero[data-state="over"] .verdict { background: #F9DCD8; color: #651210; }

/* ---------- How / Why / What ---------- */
.questions { background: var(--paper); }
.questions h2 { margin-bottom: clamp(24px, 4vw, 44px); }
.q {
  display: grid; grid-template-columns: minmax(230px, .7fr) 1.3fr;
  gap: 12px 40px; align-items: start;
  padding-block: clamp(26px, 4vw, 42px);
  border-top: 2px solid var(--bottle);
}
.q-word {
  font-family: var(--display); font-weight: 900;
  font-size: clamp(4.5rem, 10vw, 8.5rem); line-height: .82; color: var(--bottle);
}
.q h3 { font-size: clamp(1.3rem, 2.2vw, 1.75rem); font-weight: 600; margin-bottom: 10px; }
.q p { max-width: 62ch; color: var(--muted); }

/* ---------- 3-I panels ---------- */
.model { background: var(--white); }
.panels {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 42px; border: 2px solid var(--bottle); border-radius: 20px; overflow: hidden;
}
.panel { padding: 28px clamp(20px, 2.2vw, 30px) 32px; }
.panel + .panel { border-left: 2px solid var(--bottle); }
.panel-impact { background: var(--bottle); color: var(--white); }
.panel h3 {
  display: flex; align-items: center; gap: 12px;
  font-family: var(--display); font-weight: 800; font-size: 2.1rem; margin-bottom: 14px;
}
.panel-step {
  display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%;
  background: var(--volt); color: var(--bottle); font-size: 1.4rem;
}

.chat {
  margin-top: 22px; padding: 14px; border-radius: 16px; background: #E7DED3;
  display: flex; flex-direction: column; gap: 8px; font-size: .9rem; line-height: 1.45;
}
.msg { max-width: 92%; padding: 8px 10px 5px; border-radius: 12px; }
.msg-in { background: var(--white); align-self: flex-start; border-top-left-radius: 3px; }
.msg-out { background: #D5F5C6; align-self: flex-end; border-top-right-radius: 3px; }
.msg time { display: block; margin-top: 3px; text-align: right; font-size: .6875rem; color: #6D7A72; }
.photo {
  display: grid; place-items: center; width: 160px; max-width: 100%; height: 92px; border-radius: 8px;
  background: #AEB8B1;
}
.photo span {
  padding: 9px 10px; border-radius: 6px; border: 4px solid #33413A;
  background: var(--lcd); color: var(--lcd-ink);
  font: 700 1.35rem/1 "DSEG7", monospace;
}

.phases { list-style: none; padding: 0; margin-top: 26px; }
.phases li {
  position: relative; display: flex; flex-direction: column; gap: 3px;
  padding: 0 0 28px 30px;
}
.phases li:last-child { padding-bottom: 0; }
.phases li::before {
  content: ""; position: absolute; left: 0; top: 4px;
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--volt); border: 3px solid var(--bottle);
}
.phases li:not(:last-child)::after {
  content: ""; position: absolute; left: 7px; top: 22px; bottom: 0;
  width: 2px; background: var(--bottle);
}
.phases .when { font-size: .8125rem; color: var(--muted); }
.phases strong { font-weight: 600; line-height: 1.3; }
.phases span:last-child { font-size: .9375rem; color: var(--muted); line-height: 1.5; }

.metric { font-size: 1.125rem; line-height: 1.4; }
.metric strong {
  display: block; font-family: var(--display); font-weight: 900;
  font-size: clamp(4.2rem, 7vw, 6rem); line-height: .9; color: var(--volt); margin-bottom: 10px;
  white-space: nowrap;
}
.homes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 24px 0; max-width: 270px; }
.homes svg { width: 100%; fill: var(--volt); }
.homes svg.over { fill: #547065; }
.impact-facts { display: grid; gap: 14px; }
.impact-facts dt { font-size: .8125rem; color: #AFC8BD; }
.impact-facts dd { line-height: 1.4; }

/* ---------- Innovation types: breaker panel ---------- */
.types { background: var(--paper); }
.breaker {
  display: grid; grid-template-columns: minmax(280px, .85fr) 1.15fr;
  margin-top: 42px; background: var(--white);
  border: 2px solid var(--bottle); border-radius: 20px; overflow: hidden;
}
.switches {
  display: flex; flex-direction: column; gap: 10px;
  padding: 22px; background: #DDE3DB; border-right: 2px solid var(--bottle);
}
.switches [role="tab"] {
  display: flex; align-items: center; gap: 16px; width: 100%;
  padding: 10px 14px; min-height: 72px;
  border: 2px solid transparent; border-radius: 12px;
  background: #EEF2EC; color: var(--text);
  font: 600 1.0625rem/1.2 var(--body); text-align: left; cursor: pointer;
  transition: background-color .2s ease, border-color .2s ease;
}
.switches [role="tab"]:hover { border-color: #9FB0A3; }
.switches [role="tab"][aria-selected="true"] { background: var(--white); border-color: var(--bottle); }
.mcb {
  flex: none; position: relative; width: 32px; height: 52px; border-radius: 8px;
  background: #33413A; box-shadow: inset 0 2px 6px rgb(0 0 0 / .5);
}
.mcb i {
  position: absolute; left: 4px; top: 25px; width: 24px; height: 23px; border-radius: 5px;
  background: #98A59C; box-shadow: 0 2px 3px rgb(0 0 0 / .4);
  transition: top .22s ease, background-color .22s ease;
}
[aria-selected="true"] .mcb i { top: 4px; background: var(--volt); }
.panes { padding: clamp(24px, 4vw, 44px); align-self: center; min-width: 0; }
.pane { display: grid; gap: 16px; }
.pane h3 {
  font-family: var(--display); font-weight: 900; color: var(--bottle);
  font-size: clamp(2.3rem, 4.5vw, 3.6rem); line-height: 1;
}
.pane p { max-width: 58ch; }
.pane > p:first-of-type { font-size: 1.1875rem; }
.example { color: var(--muted); }
.fit { padding: 16px 18px; border-radius: 12px; }
.fit b { display: block; margin-bottom: 4px; }
.fit.no { background: #EEF0ED; }
.fit.yes { background: #FFF0BA; }
.parts { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.parts li {
  padding: 7px 13px; border-radius: 999px; background: var(--bottle); color: var(--white);
  font-size: .875rem;
}

/* ---------- Money diagram ---------- */
.money { background: var(--white); }
.flow {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center; margin-top: 46px;
}
.node {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  min-height: 210px; padding: 22px 12px; text-align: center;
  border: 2px solid var(--bottle); border-radius: 20px; background: var(--paper);
}
.node svg { width: 58px; height: 58px; fill: var(--bottle); }
.node strong { font-weight: 600; line-height: 1.25; }
.node > span:last-child { font-size: .875rem; color: var(--muted); line-height: 1.35; }
.node-core { background: var(--bottle); border-radius: 50%; aspect-ratio: 1; min-height: 0; }
.node-core > span:last-child { color: #CFE0D8; max-width: 13ch; }
.node-logo {
  font-family: var(--display); font-weight: 900; color: var(--volt);
  font-size: clamp(3.4rem, 6.4vw, 5.6rem); line-height: .85;
}
.link { display: grid; gap: 38px; padding-inline: 10px; }
.wire { position: relative; height: 14px; border-radius: 0; }
.wire::before {
  content: ""; position: absolute; top: 5px; height: 4px; border-radius: 4px;
  left: 0; right: 0; background: currentColor;
}
.wire::after {
  content: ""; position: absolute; top: -2px; width: 0; height: 0;
  border-block: 9px solid transparent;
}
.wire-in  { color: #E8AE00; }
.wire-out { color: #9FB0A6; }
.link-left  .wire-in::after,  .link-right .wire-out::after { right: -2px; border-left: 14px solid currentColor; }
.link-left  .wire-out::after, .link-right .wire-in::after  { left: -2px; border-right: 14px solid currentColor; }
.wire span {
  position: absolute; left: 0; right: 0; text-align: center;
  color: var(--text); font-size: .8125rem; line-height: 1.25;
}
.wire span b { display: block; font-size: .9375rem; }
.wire-in span  { bottom: calc(100% + 8px); }
.wire-out span { top: calc(100% + 8px); color: var(--muted); }
.flow figcaption {
  grid-column: 1 / -1; margin-top: 28px; text-align: center;
  font-size: .875rem; color: var(--muted);
}

.economics {
  margin-top: 56px; padding: clamp(22px, 3vw, 34px);
  background: var(--paper); border-radius: 20px;
}
.economics h3 { font-size: 1.1875rem; font-weight: 600; }
.split { display: flex; gap: 4px; margin-top: 18px; height: 56px; }
.split span {
  display: grid; place-items: center; border-radius: 10px;
  font: 800 1.6rem/1 var(--display);
}
.split-cost { background: #C4CFC5; color: var(--bottle); }
.split-profit { background: var(--volt); color: var(--bottle); }
.split-key { display: flex; flex-wrap: wrap; gap: 8px 26px; margin-top: 14px; font-size: .875rem; color: var(--muted); }
.split-key i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 8px; }
.k-cost { background: #C4CFC5; }
.k-profit { background: var(--volt); }
.economics p { margin-top: 18px; max-width: 72ch; }

/* ---------- Founder ---------- */
.founder { background: var(--bottle); color: var(--white); }
.founder-grid {
  display: grid; grid-template-columns: .75fr 1.25fr;
  gap: clamp(32px, 6vw, 80px); align-items: start;
}
.team { list-style: none; padding: 0; margin-top: 30px; display: grid; gap: 22px; }
.team li { display: flex; align-items: center; gap: 18px; }
.team li > div { min-width: 0; }
.avatar {
  flex: none; display: grid; place-items: center;
  width: clamp(84px, 9vw, 108px); aspect-ratio: 1; border-radius: 50%;
  background: var(--volt); color: var(--bottle);
  font: 900 clamp(2.5rem, 4vw, 3.2rem)/1 var(--display);
}
.founder-id h2 { color: var(--white); }
.founder-name {
  font-family: var(--display); font-weight: 800; color: var(--white);
  font-size: clamp(1.7rem, 2.5vw, 2.2rem); line-height: 1.02;
}
.team p { margin-top: 5px; color: #BFD4CA; font-variant-numeric: tabular-nums; }
.team-city { margin-top: 24px; color: #BFD4CA; }
.founder-why h3 {
  font-family: var(--display); font-weight: 800; color: var(--volt);
  font-size: clamp(2rem, 4vw, 3.1rem); line-height: 1.02;
}
.founder-why > p { margin-top: 18px; max-width: 62ch; color: #E1ECE6; }
.roles { list-style: none; padding: 0; margin-top: 30px; display: grid; gap: 10px; }
.roles li {
  display: grid; grid-template-columns: 9.5em 1fr; gap: 4px 18px;
  padding: 16px 18px; border-radius: 12px;
  border: 1px solid rgb(255 255 255 / .18); color: #BFD4CA;
}
.roles li strong { font-weight: 600; color: var(--white); }
.roles li span { line-height: 1.45; }
.roles li.is-me { background: var(--white); border-color: var(--white); color: var(--text); }
.roles li.is-me strong { color: var(--bottle); }
.founder :focus-visible { outline-color: var(--volt); }

/* ---------- Waitlist ---------- */
.waitlist { background: var(--volt); }
.waitlist-grid {
  display: grid; grid-template-columns: 1fr minmax(0, 470px);
  gap: clamp(32px, 6vw, 80px); align-items: center;
}
.waitlist h2 { font-size: clamp(2.8rem, 6.6vw, 5.2rem); line-height: .94; }
.waitlist-grid > div:first-child p { margin-top: 18px; max-width: 44ch; font-size: 1.125rem; }
.form-card {
  background: var(--white); border-radius: 22px; padding: clamp(22px, 3vw, 34px);
  border: 2px solid var(--bottle); box-shadow: 10px 10px 0 var(--bottle);
}
.field { margin-bottom: 8px; }
.field label { display: block; font-weight: 600; font-size: .9375rem; margin-bottom: 6px; }
.field input, .field select {
  width: 100%; min-height: 50px; padding: 10px 13px;
  border: 2px solid #A9B8AC; border-radius: 10px;
  background: var(--white); color: var(--text); font: 400 1rem var(--body);
}
.field input::placeholder { color: #869489; }
.field input:focus, .field select:focus { border-color: var(--bottle); }
.field [aria-invalid="true"] { border-color: var(--cliff); background: #FFF8F7; }
.field [data-valid] { border-color: var(--safe); }
.error { min-height: 1.35em; margin-top: 3px; font-size: .8125rem; line-height: 1.35; color: #A3201D; }
.check {
  display: flex; gap: 12px; align-items: flex-start; margin-top: 6px;
  font-size: .9375rem; line-height: 1.4; cursor: pointer;
}
.check input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--bottle); }
.form-card form .btn { width: 100%; margin-top: 10px; }
.success { text-align: center; padding: 12px 0; outline: none; }
.success svg { width: 76px; height: 76px; }
.success circle { fill: var(--safe); }
.success path { fill: none; stroke: var(--white); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
.success h3 { margin-top: 16px; font: 800 2.3rem/1.05 var(--display); color: var(--bottle); }
.success p { margin-top: 12px; }
.success .success-note { font-size: .8125rem; color: var(--muted); }
.success .btn { margin-top: 22px; }

/* ---------- Footer ---------- */
footer {
  background: var(--bottle); color: #AFC8BD;
  padding-block: 44px 52px; font-size: .8125rem; line-height: 1.6;
}
footer p + p { margin-top: 10px; max-width: 92ch; }
footer a { color: var(--white); }

/* ---------- Responsive ---------- */
@media (max-width: 1080px) {
  .topbar nav { display: none; }
  .panels { grid-template-columns: 1fr; }
  .panel + .panel { border-left: 0; border-top: 2px solid var(--bottle); }
  .chat { max-width: 420px; }
}

@media (max-width: 920px) {
  .hero-grid { grid-template-columns: minmax(0, 1fr); }
  .hero-name { font-size: clamp(9rem, 42vw, 16rem); }
  .meter { width: 100%; max-width: 520px; margin-inline: auto; }
  .q { grid-template-columns: 1fr; }
  .breaker { grid-template-columns: minmax(0, 1fr); }
  .switches {
    display: grid; grid-template-columns: 1fr 1fr;
    border-right: 0; border-bottom: 2px solid var(--bottle); padding: 14px;
  }
  .switches [role="tab"] {
    flex-direction: column; justify-content: center; gap: 9px;
    text-align: center; padding: 12px 6px; font-size: .9375rem; min-width: 0;
  }
  .founder-grid, .waitlist-grid { grid-template-columns: minmax(0, 1fr); }

  .flow { grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .node { width: min(100%, 330px); min-height: 0; }
  .node-core { width: 210px; }
  .link { display: flex; justify-content: center; gap: 12px; width: 100%; max-width: 360px; padding: 12px 0; }
  .wire {
    flex: 1; height: auto; min-height: 138px;
    display: flex; align-items: center; justify-content: center;
  }
  .wire::before {
    left: calc(50% - 2px); right: auto; width: 4px; height: auto; top: 0; bottom: 0;
  }
  .wire::after { border-block: 0; border-inline: 9px solid transparent; top: auto; left: calc(50% - 9px) !important; right: auto !important; }
  .link-left  .wire-in::after,  .link-right .wire-out::after { bottom: -2px; border-left: 9px solid transparent; border-top: 14px solid currentColor; }
  .link-left  .wire-out::after, .link-right .wire-in::after  { top: -2px; border-right: 9px solid transparent; border-bottom: 14px solid currentColor; }
  .wire span, .wire-in span, .wire-out span {
    position: relative; inset: auto; z-index: 1;
    padding: 8px 6px; background: var(--white); border-radius: 8px;
  }
}

@media (max-width: 480px) {
  .btn-small { padding-inline: 12px; }
  .hero-actions .btn { flex: 1 1 100%; }
  .slider-row { gap: 8px; }
  .slider-scale { padding: 0 54px; }
  .roles li { grid-template-columns: 1fr; }
  .split span { font-size: 1.3rem; }
  .form-card { box-shadow: 6px 6px 0 var(--bottle); }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition: none !important; }
}
