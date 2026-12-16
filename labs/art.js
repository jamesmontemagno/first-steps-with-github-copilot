// Hand-drawn SVG scenes. No screenshots, no dependencies, theme-aware through CSS variables.

import { defaultModel } from "./shared.js";

const W = 640;

function svg(height, title, body) {
  return `<svg class="art" viewBox="0 0 ${W} ${height}" role="img" aria-label="${title}"><rect class="plate" x="0.5" y="0.5" width="${W - 1}" height="${height - 1}" rx="12"/>${body}</svg>`;
}

function chrome(x, y, w, label, tone = "") {
  return `<rect class="win ${tone}" x="${x}" y="${y}" width="${w}" height="26" rx="7"/><circle class="dot red" cx="${x + 16}" cy="${y + 13}" r="4"/><circle class="dot amber" cx="${x + 30}" cy="${y + 13}" r="4"/><circle class="dot green" cx="${x + 44}" cy="${y + 13}" r="4"/><text class="t-xs mut" x="${x + w / 2}" y="${y + 17}" text-anchor="middle">${label}</text>`;
}

function bar(x, y, w, h = 8, cls = "fill") {
  return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>`;
}

// Sidebar glyphs are drawn relative to each row's text baseline (b).
const navItems = [
  ["New", (b) => `<path class="stroke" d="M29 ${b - 5}h14M36 ${b - 12}v14"/>`],
  ["Pull requests", (b) => `<circle class="stroke" cx="31" cy="${b - 11}" r="2.2"/><circle class="stroke" cx="31" cy="${b + 1}" r="2.2"/><circle class="stroke" cx="41" cy="${b + 1}" r="2.2"/><path class="stroke" d="M31 ${b - 8.8}v7.6M41 ${b - 1.2}V${b - 8}a3 3 0 0 0-3-3h-3.5m2.5-2.5-2.5 2.5 2.5 2.5"/>`],
  ["Issues", (b) => `<circle class="stroke" cx="36" cy="${b - 5}" r="7"/><circle class="stroke" cx="36" cy="${b - 5}" r="1.5"/>`],
  ["Automations", (b) => `<rect class="stroke" x="27" y="${b - 11}" width="15" height="13" rx="2.5"/><path class="stroke" d="M27 ${b - 7}h15M31 ${b - 13}v4M38 ${b - 13}v4"/>`],
  ["Customize", (b) => `<rect class="stroke" x="27" y="${b - 12}" width="7" height="7" rx="1.5"/><rect class="stroke" x="36" y="${b - 12}" width="7" height="7" rx="1.5"/><rect class="stroke" x="27" y="${b - 3}" width="7" height="7" rx="1.5"/>`],
  ["More", (b) => `<circle class="stroke" cx="29" cy="${b - 5}" r="1.2"/><circle class="stroke" cx="36" cy="${b - 5}" r="1.2"/><circle class="stroke" cx="43" cy="${b - 5}" r="1.2"/>`]
];

function appSidebar(active) {
  const rows = navItems.map(([label, glyph], i) => {
    const b = 62 + i * 28;
    const on = label === active;
    return `${on ? `<rect class="card sel" x="14" y="${b - 18}" width="184" height="26" rx="8"/>` : ""}${glyph(b)}<text class="t-sm ${on || label === "New" ? "txt" : "mut"}" x="58" y="${b}">${label}</text>`;
  }).join("");
  return `
    <rect class="rail" x="0.5" y="0.5" width="212" height="299" rx="12"/>
    <circle class="dot" cx="28" cy="28" r="5"/><circle class="dot" cx="46" cy="28" r="5"/><circle class="dot" cx="64" cy="28" r="5"/>
    <rect class="stroke" x="84" y="20" width="18" height="16" rx="3"/><path class="stroke" d="M91 20v16"/>
    <circle class="stroke" cx="130" cy="28" r="6"/><path class="stroke" d="m135 33 4 4"/>
    <path class="stroke" d="M162 22l-6 6 6 6M180 22l6 6-6 6"/>
    ${rows}
    <path class="rule" d="M14 216h184"/>
    <text class="t-xs mut" x="28" y="236">Projects</text>
    <path class="stroke" d="M158 231h12M160 235h8M162 239h4M180 235h12M186 229v12"/>
    <rect class="card" x="14" y="248" width="184" height="26" rx="7"/>
    <text class="t-xs mut" x="28" y="265">space-quiz</text>`;
}

function issueRow(b, title, number, meta) {
  return `<rect class="stroke" x="236" y="${b - 10}" width="10" height="10" rx="2"/><circle class="ok-stroke" cx="262" cy="${b - 4}" r="6"/><circle class="ok-fill" cx="262" cy="${b - 4}" r="2"/><text class="t-sm txt" x="276" y="${b}">${title} <tspan class="mut">#${number}</tspan></text><text class="t-xs mut" x="276" y="${b + 18}">${meta}</text>`;
}

const scenes = {
  cliWelcome: () => svg(330, "Copilot CLI welcome screen in a terminal window", `
    ${chrome(20, 18, 600, "space-quiz — copilot")}
    <rect class="panel" x="20" y="44" width="600" height="268"/>
    <g class="mono">
      <text class="t-sm accent" x="44" y="76">┌─────────────────────────────┐</text>
      <text class="t-sm accent" x="44" y="94">│   GitHub Copilot CLI        │</text>
      <text class="t-sm accent" x="44" y="112">└─────────────────────────────┘</text>
      <text class="t-sm mut" x="44" y="142">Trust the files in this folder?</text>
      <text class="t-sm txt" x="44" y="162">&gt; 1. Yes, proceed</text>
      <text class="t-sm mut" x="44" y="180">  2. No, exit</text>
    </g>
    <rect class="card" x="44" y="198" width="552" height="34" rx="8"/>
    <g class="mono"><text class="t-sm ok" x="60" y="219">/model</text><text class="t-sm mut" x="122" y="219">choose the model for this session</text></g>
    <rect class="card" x="44" y="238" width="552" height="34" rx="8"/>
    <g class="mono"><text class="t-sm ok" x="60" y="259">/help</text><text class="t-sm mut" x="122" y="259">list every slash command</text></g>
    <g class="mono"><text class="t-sm accent" x="44" y="294">&gt;</text><text class="t-sm txt" x="60" y="294">Create a space exploration quiz</text><rect class="caret" x="292" y="282" width="8" height="16"/></g>
  `),

  cliContext: () => svg(230, "Terminal showing the slash context command and a context usage meter", `
    ${chrome(20, 18, 600, "copilot — /context")}
    <rect class="panel" x="20" y="44" width="600" height="168"/>
    <g class="mono"><text class="t-sm accent" x="44" y="76">&gt;</text><text class="t-sm txt" x="60" y="76">/context</text></g>
    <text class="t-sm mut" x="44" y="104">Context window</text>
    <text class="t-sm txt" x="576" y="104" text-anchor="end">61% used</text>
    ${bar(44, 116, 532, 12, "track")}
    ${bar(44, 116, 196, 12, "fill")}
    ${bar(240, 116, 88, 12, "fill alt")}
    ${bar(328, 116, 40, 12, "fill warn")}
    <g>
      <circle class="sw" cx="50" cy="152" r="5"/><text class="t-xs mut" x="62" y="156">Conversation</text>
      <circle class="sw alt" cx="184" cy="152" r="5"/><text class="t-xs mut" x="196" y="156">Files read</text>
      <circle class="sw warn" cx="296" cy="152" r="5"/><text class="t-xs mut" x="308" y="156">Instructions</text>
    </g>
    <rect class="card" x="44" y="168" width="532" height="30" rx="8"/>
    <text class="t-xs mut" x="60" y="187">Running low? Use /compact to summarize, or start a fresh session.</text>
  `),

  cliSessions: () => svg(300, "The Copilot CLI side panel showing the Issues tab with an open issue selected and the keyboard hints along the bottom", `
    ${chrome(20, 18, 600, "space-quiz — copilot")}
    <rect class="panel" x="20" y="44" width="600" height="238"/>
    <g class="mono">
      <rect class="chip" x="36" y="58" width="84" height="26" rx="6"/><text class="t-xs mut" x="78" y="75" text-anchor="middle">Current</text>
      <rect class="chip" x="128" y="58" width="92" height="26" rx="6"/><text class="t-xs mut" x="174" y="75" text-anchor="middle">Sessions</text>
      <rect class="chip sel" x="228" y="58" width="70" height="26" rx="6"/><text class="t-xs accent" x="263" y="75" text-anchor="middle">Issues</text>
      <rect class="chip" x="306" y="58" width="126" height="26" rx="6"/><text class="t-xs mut" x="369" y="75" text-anchor="middle">Pull requests</text>
      <rect class="chip" x="440" y="58" width="66" height="26" rx="6"/><text class="t-xs mut" x="473" y="75" text-anchor="middle">Gists</text>
    </g>
    <g class="mono">
      <text class="t-xs mut" x="36" y="116">is:</text>
      <rect class="chip alt" x="60" y="102" width="48" height="20" rx="5"/><text class="t-xs blue" x="84" y="116" text-anchor="middle">issue</text>
      <text class="t-xs mut" x="118" y="116">is:</text>
      <rect class="chip alt" x="142" y="102" width="46" height="20" rx="5"/><text class="t-xs blue" x="165" y="116" text-anchor="middle">open</text>
      <text class="t-xs mut" x="198" y="116">involves:</text>
      <rect class="chip alt" x="266" y="102" width="44" height="20" rx="5"/><text class="t-xs blue" x="288" y="116" text-anchor="middle">@me</text>
      <text class="t-xs mut" x="320" y="116">repo:</text>
      <rect class="chip alt" x="360" y="102" width="102" height="20" rx="5"/><text class="t-xs blue" x="411" y="116" text-anchor="middle">space-quiz</text>
      <text class="t-xs mut" x="474" y="116">1 / 1</text>
    </g>
    <rect class="card sel" x="36" y="136" width="568" height="56" rx="8"/>
    <circle class="ok-stroke" cx="56" cy="160" r="6"/><circle class="ok-fill" cx="56" cy="160" r="2"/>
    <text class="t-sm accent" x="74" y="164">Add a score screen at the end of the quiz</text>
    <text class="t-xs mut mono" x="74" y="182">#2 · jamesmontemagno opened 1w ago</text>
    <g class="mono">
      <text class="t-xs accent" x="36" y="218">←</text><text class="t-xs mut" x="52" y="218">opens this panel · tab moves between the tabs</text>
    </g>
    <path class="rule" d="M36 234h568"/>
    <text class="t-xs mut mono" x="36" y="262"><tspan class="accent">/</tspan> search · <tspan class="accent">enter</tspan> details · <tspan class="accent">o</tspan> open · <tspan class="accent">w</tspan> worktree · <tspan class="accent">c</tspan> chat · <tspan class="accent">a</tspan> all</text>
  `),

  appProject: () => svg(516, "Project and session controls in the Copilot app title menu", `
    <rect class="card" x="88" y="18" width="206" height="38" rx="10"/>
    <text class="t-sm txt" x="104" y="42">Build a space quiz</text><path class="stroke" d="m270 32 6 6 6-6"/>
    <rect class="panel" x="88" y="68" width="424" height="426" rx="12"/>
    <text class="t-sm txt" x="112" y="96">Folder session</text>
    <text class="t-sm mut" x="112" y="132">space-quiz</text>
    <path class="stroke" d="M112 150h10l3 4h15v15h-28z"/><text class="t-sm txt" x="156" y="165">Path</text><path class="stroke" d="m476 154 6 6-6 6"/>
    <path class="rule" d="M108 182h384"/>
    <circle class="stroke" cx="120" cy="208" r="3"/><path class="stroke" d="M113 203a9 9 0 0 0 0 10M127 203a9 9 0 0 1 0 10"/>
    <text class="t-sm txt" x="156" y="212">Remote control</text><rect class="track" x="440" y="196" width="42" height="22" rx="11"/><circle class="card" cx="451" cy="207" r="9"/>
    <path class="rule" d="M108 230h384"/>
    <path class="stroke" d="m112 262 13-13 5 5-13 13-7 2z"/><text class="t-sm txt" x="156" y="264">Rename</text>
    <path class="stroke" d="M113 294h16m-8-8v16"/><text class="t-sm txt" x="156" y="299">Create nested session</text>
    <rect class="stroke" x="112" y="320" width="13" height="13" rx="2"/><path class="stroke" d="M117 325h14v14h-14"/><text class="t-sm txt" x="156" y="333">Copy session ID</text>
    <path class="stroke" d="M120 354v15m-5-10 5-5 5 5m-14 9v6h18v-6"/><text class="t-sm txt" x="156" y="370">Share as secret gist...</text>
    <path class="rule" d="M108 390h384"/>
    <rect class="stroke" x="112" y="414" width="16" height="11" rx="2"/><path class="stroke" d="M110 411h20"/><text class="t-sm txt" x="156" y="424">Archive</text>
    <path d="M112 452h18m-15 0 2 19h10l1-19m-10 6v8m6-8v8m-8-12 2-6h7l2 6" fill="none" stroke="#f85149" stroke-width="1.4"/><text class="t-sm bad" x="156" y="466">Delete</text>
    <text class="t-xs accent" x="530" y="132">Project details</text><path class="lead" d="M516 134h-22l-12 26"/>
    <text class="t-xs accent" x="530" y="211">Session controls</text><path class="lead" d="M516 213h-22l-12-6"/>
  `),

  appUsage: () => svg(410, "Plan and session usage details in the Copilot app", `
    <rect class="panel" x="76" y="20" width="448" height="318" rx="12"/>
    <text class="t-sm mut" x="100" y="54">Plan</text><text class="t-sm txt" x="254" y="54">GitHub Copilot Pro+</text>
    <path class="rule" d="M96 72h408"/>
    <text class="t-sm mut" x="100" y="103">Session</text><text class="t-sm txt" x="254" y="103">11.4 AI credits</text>
    <path class="rule" d="M96 122h408"/>
    <text class="t-sm mut" x="100" y="153">Tokens</text>
    <text class="t-sm txt" x="254" y="153">↑ 112.5K</text><text class="t-xs mut" x="324" y="153">(112.5K cached)</text>
    <text class="t-sm txt" x="254" y="177">↓ 546</text><text class="t-xs mut" x="304" y="177">(119 reasoning)</text>
    <path class="rule" d="M96 196h408"/>
    <text class="t-sm mut" x="100" y="226">Context</text>
    ${bar(254, 218, 226, 8, "track")}
    ${bar(254, 218, 10, 8, "fill alt")}
    ${bar(264, 218, 18, 8, "fill")}
    ${bar(282, 218, 10, 8, "fill warn")}
    <text class="t-sm txt" x="254" y="254">16%</text><text class="t-xs mut" x="480" y="254" text-anchor="end">400K</text>
    <path class="rule" d="M96 274h408"/>
    <text class="t-sm txt" x="100" y="310">View usage and plan...</text>
    <text class="t-xs accent" x="540" y="58">Plan and credits</text><path class="lead" d="M526 60h-20l-140-6"/>
    <text class="t-xs accent" x="540" y="220">Tokens and context</text><path class="lead" d="M526 222h-20l-22 32"/>
    <circle class="card" cx="458" cy="372" r="20"/><path class="usage-ring" d="M458 353a19 19 0 0 1 19 19"/>
    <g class="alt-stroke" stroke-linecap="round" stroke-linejoin="round"><rect x="502" y="360" width="8" height="14" rx="4"/><path d="M498 368v2a8 8 0 0 0 16 0v-2M506 378v6m-4 0h8"/></g>
    <circle class="send" cx="554" cy="372" r="20"/><path class="sendGlyph" d="M554 382v-19m-6 6 6-6 6 6"/>
    <text class="t-xs accent" x="404" y="369" text-anchor="end">Open usage near the microphone</text><path class="lead" d="M418 371h18"/>
  `),

  appChanges: () => svg(250, "The Changes tab in the app flyout showing a file diff", `
    ${chrome(20, 18, 600, "space-quiz · session")}
    <rect class="panel" x="20" y="44" width="600" height="188"/>
    <rect class="rail" x="380" y="44" width="240" height="188"/>
    <rect class="tab sel" x="392" y="56" width="70" height="24" rx="7"/><text class="t-xs txt" x="427" y="72" text-anchor="middle">Changes</text>
    <rect class="tab" x="468" y="56" width="62" height="24" rx="7"/><text class="t-xs mut" x="499" y="72" text-anchor="middle">Terminal</text>
    <text class="t-xs mut" x="392" y="102">1 file changed</text>
    <text class="t-xs ok" x="608" y="102" text-anchor="end">+142 −8</text>
    <rect class="card" x="392" y="112" width="216" height="28" rx="7"/>
    <text class="t-sm txt" x="406" y="131">index.html</text>
    <g class="mono">
      <rect class="diff add" x="392" y="148" width="216" height="16" rx="4"/><text class="t-xs ok" x="402" y="160">+ &lt;div class="progress"&gt;</text>
      <rect class="diff add" x="392" y="168" width="216" height="16" rx="4"/><text class="t-xs ok" x="402" y="180">+ &lt;span id="score"&gt;0&lt;/span&gt;</text>
      <rect class="diff del" x="392" y="188" width="216" height="16" rx="4"/><text class="t-xs bad" x="402" y="200">− &lt;h1&gt;Quiz&lt;/h1&gt;</text>
    </g>
    <text class="t-xs mut" x="44" y="76">SESSION</text>
    <rect class="bubble" x="44" y="88" width="312" height="30" rx="10"/><text class="t-sm txt" x="58" y="108">Implement issue #12</text>
    <rect class="card" x="44" y="128" width="312" height="80" rx="10"/>
    <text class="t-sm txt" x="58" y="150">Added the per-question timer</text>
    <text class="t-xs mut" x="58" y="172">Review the diff before you accept it →</text>
    ${bar(58, 186, 180, 6, "fill")}
  `),

  vscodeCommit: () => svg(270, "The VS Code Source Control view with the Copilot sparkle button on the commit message box", `
    ${chrome(20, 18, 600, "space-quiz — Visual Studio Code")}
    <rect class="panel" x="20" y="44" width="600" height="208"/>
    <rect class="rail" x="20" y="44" width="48" height="208"/>
    <rect class="card" x="30" y="56" width="28" height="22" rx="6"/>
    <rect class="card sel" x="30" y="86" width="28" height="22" rx="6"/>
    <rect class="card" x="30" y="116" width="28" height="22" rx="6"/>
    <rect class="rail" x="68" y="44" width="252" height="208"/>
    <text class="t-xs mut" x="84" y="68">SOURCE CONTROL</text>
    <rect class="card" x="84" y="80" width="220" height="42" rx="8"/>
    <text class="t-sm mut" x="98" y="106">Message (⌘Enter to commit)</text>
    <g class="sparkle"><path d="M286 88c.6 3 1.7 4.5 4.7 5.1-3 .6-4.1 2.1-4.7 5.1-.6-3-1.7-4.5-4.7-5.1 3-.6 4.1-2.1 4.7-5.1Z"/><path d="M293 99c.3 1.4.8 2.1 2.2 2.4-1.4.3-1.9 1-2.2 2.4-.3-1.4-.8-2.1-2.2-2.4 1.4-.3 1.9-1 2.2-2.4Z"/></g>
    <rect class="cta" x="84" y="130" width="220" height="28" rx="7"/>
    <text class="t-sm inv" x="194" y="149" text-anchor="middle">Commit</text>
    <text class="t-xs mut" x="84" y="180">CHANGES</text>
    <text class="t-sm txt" x="84" y="200">index.html</text><text class="t-xs ok" x="304" y="200" text-anchor="end">M</text>
    <text class="t-sm txt" x="84" y="222">.github/copilot-instructions.md</text><text class="t-xs ok" x="304" y="222" text-anchor="end">U</text>
    <rect class="card" x="336" y="60" width="268" height="60" rx="8"/>
    <text class="t-xs accent" x="352" y="82">Copilot wrote your message</text>
    <text class="t-sm txt" x="352" y="104">Add per-question timer to the quiz</text>
    <rect class="cta ghost" x="336" y="132" width="268" height="30" rx="8"/>
    <text class="t-sm accent" x="470" y="152" text-anchor="middle">Create Pull Request</text>
    <text class="t-xs mut" x="336" y="186">Commit first, then this button appears</text>
    <text class="t-xs mut" x="336" y="208">right inside Source Control.</text>
  `),

  appNewSession: () => svg(300, "The Copilot app New session screen with the prompt box and folder, mode, and agent pickers", `
    <circle class="mark" cx="320" cy="72" r="26"/>
    <path class="markGlyph" d="M320 54c-10 0-18 8-18 18 0 8 5 14.8 12.3 17.1 .9.2 1.2-.4 1.2-.9v-3.1c-5 1.1-6.1-2.4-6.1-2.4-.8-2.1-2-2.7-2-2.7-1.7-1.1.1-1.1.1-1.1 1.8.1 2.8 1.9 2.8 1.9 1.6 2.8 4.3 2 5.3 1.5.2-1.2.6-2 1.2-2.5-4-.5-8.2-2-8.2-8.9 0-2 .7-3.6 1.9-4.8-.2-.5-.8-2.3.2-4.8 0 0 1.5-.5 5 1.8a17 17 0 0 1 9 0c3.5-2.3 5-1.8 5-1.8 1 2.5.4 4.3.2 4.8a7 7 0 0 1 1.9 4.8c0 6.9-4.2 8.4-8.2 8.8.6.6 1.2 1.7 1.2 3.4v5.1c0 .5.3 1.1 1.2.9A18 18 0 0 0 338 72c0-10-8-18-18-18Z"/>
    <rect class="input" x="40" y="120" width="560" height="96" rx="12"/>
    <text class="t-sm mut" x="62" y="152">Ask anything or paste a URL. Use / for commands, &amp; sessions, # issues…</text>
    <text class="t-sm mut" x="62" y="194">+</text>
    <text class="t-sm txt" x="86" y="194">Interactive</text>
    <text class="t-sm txt" x="168" y="194">${defaultModel}</text>
    <text class="t-sm txt" x="416" y="194">Default agent</text>
    <circle class="send" cx="574" cy="188" r="14"/>
    <path class="sendGlyph" d="M574 182v12M569 187l5-5 5 5"/>
    <g class="mut">
      <path class="stroke" d="M62 236h9l2 2h9v8H62Z"/>
      <text class="t-sm txt" x="90" y="246">space-quiz</text>
      <rect class="stroke" x="176" y="236" width="12" height="9" rx="1.5"/>
      <text class="t-sm txt" x="196" y="246">Local</text>
      <circle class="stroke" cx="252" cy="238" r="2.6"/><circle class="stroke" cx="252" cy="246" r="2.6"/><path class="stroke" d="M252 241v2"/>
      <text class="t-sm txt" x="264" y="246">main</text>
    </g>
    <rect class="card sel" x="330" y="228" width="270" height="26" rx="8"/>
    <text class="t-xs accent" x="344" y="245">Start from New → Open folder</text>
    <text class="t-xs mut" x="40" y="284">Pick the folder, the mode, and the agent before you send the first prompt.</text>
  `),

  appIssues: () => svg(300, "The Issues view in the Copilot app with the sidebar and a list of issues assigned to you", `
    ${appSidebar("Issues")}
    <text class="t-sm txt" x="236" y="34">Issues</text>
    <rect class="chip" x="432" y="18" width="112" height="24" rx="7"/><text class="t-xs txt" x="488" y="34" text-anchor="middle">All repositories ⌄</text>
    <rect class="chip" x="552" y="18" width="84" height="24" rx="7"/><text class="t-xs txt" x="594" y="34" text-anchor="middle">New issue</text>
    <rect class="chip sel" x="236" y="52" width="86" height="24" rx="8"/><text class="t-xs accent" x="279" y="68" text-anchor="middle">Assigned to me</text>
    <text class="t-xs mut" x="336" y="68">Created by me</text>
    <text class="t-xs mut" x="420" y="68">Mentioning me</text>
    <text class="t-xs mut" x="508" y="68">Done</text>
    <path class="stroke" d="M548 64h12M554 58v12"/>
    <rect class="input" x="236" y="86" width="120" height="22" rx="7"/>
    <circle class="stroke" cx="250" cy="96" r="4"/><path class="stroke" d="m253 99 3 3"/>
    <text class="t-xs mut" x="262" y="101">Search…</text>
    <rect class="chip" x="364" y="86" width="96" height="22" rx="7"/>
    <text class="t-xs mut" x="374" y="101">State is</text><circle class="ok-stroke" cx="420" cy="97" r="4"/><text class="t-xs txt" x="428" y="101">Open</text>
    <rect class="chip" x="468" y="86" width="98" height="22" rx="7"/>
    <text class="t-xs mut" x="478" y="101">Assignee is</text><text class="t-xs txt" x="534" y="101">@me</text>
    <path class="rule" d="M224 120h416"/>
    ${issueRow(142, "Add a per-question timer", 12, "jamesmontemagno/space-quiz · 5m ago")}
    ${issueRow(186, "Show a review screen after the last question", 13, "jamesmontemagno/space-quiz · 5m ago")}
    ${issueRow(230, "Save a local high score board", 14, "jamesmontemagno/space-quiz · 5m ago")}
    <text class="t-xs accent" x="236" y="280">Open any issue and start a session on it without leaving the app.</text>
  `),

  appAutomations: () => svg(300, "The Automations view in the Copilot app with weekly automation cards", `
    ${appSidebar("Automations")}
    <text class="t-sm txt" x="236" y="34">Automations</text>
    <rect class="chip" x="430" y="18" width="88" height="24" rx="7"/><text class="t-xs txt" x="474" y="34" text-anchor="middle">Templates</text>
    <rect class="cta" x="526" y="18" width="110" height="24" rx="7"/><text class="t-xs inv" x="581" y="34" text-anchor="middle">New automation</text>
    <rect class="chip sel" x="236" y="56" width="42" height="22" rx="7"/><text class="t-xs accent" x="257" y="71" text-anchor="middle">All</text>
    <text class="t-xs mut" x="294" y="71">Local</text>
    <text class="t-xs mut" x="338" y="71">Cloud</text>
    <rect class="input" x="440" y="56" width="196" height="22" rx="7"/>
    <circle class="stroke" cx="456" cy="67" r="4"/><path class="stroke" d="m459 70 3 3"/>
    <text class="t-xs mut" x="470" y="71">Search automations…</text>
    <path class="rule" d="M224 92h416"/>
    <text class="t-sm txt" x="236" y="118">Your automations</text>
    <text class="t-xs mut" x="236" y="136">Use agents to handle recurring work on a cadence you choose.</text>
    <rect class="card" x="236" y="150" width="192" height="112" rx="9"/>
    <text class="t-sm txt" x="250" y="176">Issue triage</text>
    <rect class="chip alt" x="356" y="163" width="58" height="18" rx="6"/><text class="t-xs blue" x="385" y="176" text-anchor="middle">Weekly</text>
    <text class="t-xs mut" x="250" y="198">Review the latest GitHub issues</text>
    <text class="t-xs mut" x="250" y="214">and rank them by severity…</text>
    <path class="rule" d="M236 230h192"/>
    <text class="t-xs mut" x="250" y="250">space-quiz · Local</text>
    <circle class="ok-fill" cx="356" cy="246" r="5"/><path class="tick" d="m353.6 246 1.8 1.8 3.2-3.4"/>
    <text class="t-xs mut" x="366" y="250">2d ago</text>
    <path class="play" d="M408 240v12l10-6Z"/>
    <rect class="card" x="444" y="150" width="192" height="112" rx="9"/>
    <text class="t-sm txt" x="458" y="176">Accessibility audit</text>
    <rect class="chip alt" x="564" y="163" width="58" height="18" rx="6"/><text class="t-xs blue" x="593" y="176" text-anchor="middle">Weekly</text>
    <text class="t-xs mut" x="458" y="198">Review PRs merged this week</text>
    <text class="t-xs mut" x="458" y="214">and summarize a11y issues…</text>
    <path class="rule" d="M444 230h192"/>
    <text class="t-xs mut" x="458" y="250">space-quiz · Local</text>
    <path class="play" d="M616 240v12l10-6Z"/>
    <text class="t-xs accent" x="236" y="286">Each run opens its own session, so an automation never disturbs your work.</text>
  `),

  appCanvas: () => svg(300, "A Kanban canvas with issue cards, one being dragged from Backlog into Plan", `
    ${chrome(20, 18, 600, "Repository Issues Kanban")}
    <rect class="panel" x="20" y="44" width="600" height="238"/>
    <g>
      <text class="t-xs mut" x="44" y="72">BACKLOG</text>
      <text class="t-xs accent" x="196" y="72">PLAN</text>
      <text class="t-xs mut" x="348" y="72">READY</text>
      <text class="t-xs mut" x="500" y="72">IMPLEMENT</text>
    </g>
    <rect class="col" x="36" y="82" width="140" height="180" rx="9"/>
    <rect class="col drop" x="188" y="82" width="140" height="180" rx="9"/>
    <rect class="col" x="340" y="82" width="140" height="180" rx="9"/>
    <rect class="col" x="492" y="82" width="112" height="180" rx="9"/>
    <rect class="card" x="46" y="94" width="120" height="52" rx="8"/>
    <text class="t-xs mut" x="60" y="114">#12</text>
    <text class="t-sm txt" x="60" y="132">Per-question timer</text>
    <rect class="card ghost" x="46" y="158" width="120" height="52" rx="8"/>
    <text class="t-xs mut" x="60" y="178">#13</text>
    <text class="t-sm mut" x="60" y="196">Review screen</text>
    <path class="drag" d="M172 184h40"/>
    <path class="drag" d="M206 178l8 6-8 6"/>
    <rect class="card sel lift" x="216" y="150" width="120" height="52" rx="8"/>
    <text class="t-xs accent" x="230" y="170">#13</text>
    <text class="t-sm txt" x="230" y="188">Review screen</text>
    <text class="t-xs mut" x="36" y="278">Drop a card into a lane and the app opens a session with that issue already loaded.</text>
  `),

  pagesDeploy: () => svg(288, "A merged pull request triggers a GitHub Actions workflow and publishes the space quiz to GitHub Pages", `
    ${chrome(20, 18, 600, "space-quiz · GitHub Pages")}
    <rect class="panel" x="20" y="44" width="600" height="226"/>
    <text class="t-xs mut" x="34" y="68">GITHUB REPOSITORY</text>
    <text class="t-xs mut" x="230" y="68">ACTIONS WORKFLOW</text>
    <text class="t-xs mut" x="442" y="68">LIVE SITE</text>
    <rect class="card" x="34" y="78" width="164" height="138" rx="9"/>
    <text class="t-sm txt" x="48" y="101">space-quiz</text>
    <path class="rule" d="M48 109h136"/>
    <rect class="stroke" x="49" y="117" width="9" height="10" rx="2"/>
    <text class="t-xs mut" x="66" y="126">README.md</text>
    <rect class="stroke" x="49" y="136" width="9" height="10" rx="2"/>
    <text class="t-xs mut" x="66" y="145">index.html</text>
    <rect class="stroke" x="49" y="155" width="9" height="10" rx="2"/>
    <text class="t-xs mut" x="66" y="164">.github/workflows</text>
    <rect class="chip alt" x="48" y="178" width="136" height="24" rx="7"/>
    <circle class="ok-fill" cx="61" cy="190" r="4"/>
    <path class="tick" d="m59 190 1.5 1.5 2.8-3"/>
    <text class="t-xs ok" x="71" y="194">Pull request merged</text>
    <path class="drag" d="M201 147h20m-7-6 7 6-7 6"/>
    <rect class="card" x="230" y="78" width="184" height="138" rx="9"/>
    <text class="t-sm txt" x="244" y="101">Deploy website</text>
    <rect class="card sel" x="242" y="112" width="160" height="25" rx="6"/>
    <circle class="ok-fill" cx="256" cy="124.5" r="4"/>
    <path class="tick" d="m254 124.5 1.5 1.5 2.8-3"/>
    <text class="t-xs txt" x="267" y="128">Build website</text>
    <rect class="card" x="242" y="142" width="160" height="25" rx="6"/>
    <circle class="ok-fill" cx="256" cy="154.5" r="4"/>
    <path class="tick" d="m254 154.5 1.5 1.5 2.8-3"/>
    <text class="t-xs txt" x="267" y="158">Upload artifact</text>
    <rect class="card sel" x="242" y="172" width="160" height="25" rx="6"/>
    <circle class="ok-fill" cx="256" cy="184.5" r="4"/>
    <path class="tick" d="m254 184.5 1.5 1.5 2.8-3"/>
    <text class="t-xs txt" x="267" y="188">Deploy to Pages</text>
    <text class="t-xs mut" x="244" y="209">pages-build-deployment · passed</text>
    <path class="drag" d="M417 147h20m-7-6 7 6-7 6"/>
    <rect class="card" x="442" y="78" width="160" height="138" rx="9"/>
    <rect class="win" x="450" y="86" width="144" height="21" rx="5"/>
    <circle class="dot red" cx="460" cy="96.5" r="2.5"/>
    <circle class="dot amber" cx="469" cy="96.5" r="2.5"/>
    <circle class="dot green" cx="478" cy="96.5" r="2.5"/>
    <text class="t-xs mut" x="485" y="100">yourname.github.io</text>
    <rect class="panel" x="450" y="112" width="144" height="96" rx="5"/>
    <circle class="sw alt" cx="522" cy="139" r="13"/>
    <circle class="sw" cx="522" cy="139" r="5"/>
    <text class="t-xs accent" x="522" y="168" text-anchor="middle">SPACE QUIZ</text>
    <text class="t-xs mut" x="522" y="184" text-anchor="middle">/space-quiz/</text>
    <rect class="chip sel" x="479" y="190" width="86" height="13" rx="6"/>
    <text class="t-xs ok" x="522" y="200" text-anchor="middle">SITE IS LIVE</text>
    <text class="t-xs ok" x="34" y="250">Merged PR</text>
    <path class="rule" d="M91 246h58"/>
    <text class="t-xs mut" x="160" y="250">workflow succeeds</text>
    <path class="rule" d="M270 246h58"/>
    <text class="t-xs mut" x="339" y="250">Pages URL reported</text>
  `),

  cliWorktree: () => svg(180, "Terminal output from the slash worktree command creating an isolated checkout", `
    ${chrome(20, 18, 600, "copilot — /worktree")}
    <rect class="panel" x="20" y="44" width="600" height="118"/>
    <g class="mono">
      <text class="t-sm accent" x="44" y="74">&gt;</text><text class="t-sm txt" x="60" y="74">/worktree</text>
      <text class="t-xs ok" x="44" y="100">✓ Created worktree ../space-quiz-13</text>
      <text class="t-xs mut" x="44" y="120">  branch: issue-13-review-screen</text>
      <text class="t-xs mut" x="44" y="140">  this session now works there; main is untouched</text>
    </g>
  `),

  vscodeInstructions: () => svg(280, "The copilot-instructions.md file open in VS Code", `
    ${chrome(20, 18, 600, "copilot-instructions.md — space-quiz")}
    <rect class="panel" x="20" y="44" width="600" height="218"/>
    <rect class="rail" x="20" y="44" width="176" height="218"/>
    <text class="t-xs mut" x="36" y="68">EXPLORER</text>
    <text class="t-sm mut" x="36" y="92">▾ .github</text>
    <rect class="card sel" x="44" y="100" width="144" height="22" rx="6"/>
    <text class="t-xs txt" x="56" y="115">copilot-instructions.md</text>
    <text class="t-sm mut" x="36" y="142">index.html</text>
    <rect class="tab sel" x="196" y="44" width="164" height="26"/>
    <text class="t-xs txt" x="212" y="61">copilot-instructions.md</text>
    <g>
      <text class="t-sm accent" x="212" y="96"># Space Quiz</text>
      <text class="t-xs mut" x="212" y="122">Single <tspan class="txt">index.html</tspan>. No dependencies, no build step.</text>
      <text class="t-xs mut" x="212" y="144">Every answer must be reachable by keyboard.</text>
      <text class="t-xs mut" x="212" y="166">Respect prefers-color-scheme in both themes.</text>
      <text class="t-sm accent" x="212" y="198">## How I like code written</text>
      <text class="t-xs mut" x="212" y="222">Small functions, early returns, no clever one-liners.</text>
      <text class="t-xs mut" x="212" y="244">Comment only what is genuinely surprising.</text>
    </g>
  `),
  vscodeCloud: () => svg(260, "The VS Code harness picker with Copilot selected and Cloud available", `
    ${chrome(20, 18, 600, "Copilot Chat")}
    <rect class="panel" x="20" y="44" width="600" height="198"/>
    <rect class="bubble" x="300" y="60" width="304" height="30" rx="10"/>
    <text class="t-sm txt" x="316" y="80">Add three new colour themes</text>
    <rect class="card" x="36" y="104" width="248" height="52" rx="10"/>
    <text class="t-sm txt" x="52" y="126">Copilot is selected</text>
    <text class="t-xs mut" x="52" y="146">Choose Cloud to delegate</text>
    <rect class="input" x="36" y="188" width="568" height="34" rx="9"/>
    <text class="t-sm mut" x="54" y="210">Ask Copilot</text>
    <rect class="chip sel" x="486" y="196" width="102" height="20" rx="10"/>
    <text class="t-xs accent" x="500" y="210">Copilot ⌄</text>
    <rect class="menu" x="396" y="60" width="192" height="126" rx="9"/>
    <rect class="card sel" x="404" y="66" width="176" height="20" rx="6"/>
    <text class="t-xs accent" x="418" y="80">Copilot</text>
    <text class="t-xs ok" x="568" y="80" text-anchor="end">✓</text>
    <text class="t-xs mut" x="418" y="102">Local</text>
    <text class="t-xs mut" x="418" y="124">Cloud</text>
    <path class="rule" d="M404 138h176"/>
    <text class="t-xs mut" x="418" y="156">Claude</text>
    <text class="t-xs mut" x="418" y="178">Codex</text>
  `)
};

export function art(name, caption) {
  const scene = scenes[name];
  if (!scene) return "";
  return `<figure class="art-figure">${scene()}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}
