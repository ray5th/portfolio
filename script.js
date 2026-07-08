const portfolioItems = [
  {
    title: "Lean 4 Proof Assistant",
    repoName: "ray5th/lean4-helper",
    type: "Formal Methods AI",
    category: "AI / Formal Methods",
    owner: "Personal",
    summary:
      "AI proof assistant for Lean 4 that retrieves Mathlib premises, drafts proofs with an LLM, and verifies candidates through the Lean compiler loop.",
    stack: ["Python", "Lean 4", "LangGraph", "FAISS", "Gradio"],
    progress: 96,
    demoUrl: "https://lean4-helper.vercel.app",
    repoUrl: "https://github.com/ray5th/lean4-helper",
    repoStatus: "PUBLIC"
  },
  {
    title: "Blackjack Probability Simulator",
    repoName: "ray5th/blackjack-probability",
    type: "Simulation",
    category: "Probability",
    owner: "Personal",
    summary:
      "Blackjack probability project for beginners that uses simulations to explore card-game odds and decision-making.",
    stack: ["Python", "Simulation", "Probability"],
    progress: 72,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/blackjack-probability",
    repoStatus: "PUBLIC"
  },
  {
    title: "Probabilistic Transaction Optimization System",
    repoName: "ray5th/Probabilistic-Transaction-Optimization-System",
    type: "ML Payments System",
    category: "ML Systems",
    owner: "Personal",
    summary:
      "End-to-end payment approval optimization system with PySpark ETL, NLP features, XGBoost ensemble modeling, Bayesian calibration, FastAPI, and drift monitoring.",
    stack: ["PySpark", "XGBoost", "FastAPI", "Docker", "MLflow"],
    progress: 95,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/Probabilistic-Transaction-Optimization-System",
    repoStatus: "PUBLIC"
  },
  {
    title: "BioLLM",
    repoName: "ray5th/BioLLM",
    type: "Bio AI",
    category: "Bioinformatics",
    owner: "Personal",
    summary:
      "Biology and LLM project slot. The provided GitHub repo is currently private, renamed, or unavailable, so this entry is marked pending until the repository is public.",
    stack: ["LLM", "Bioinformatics", "Python"],
    progress: 40,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/BioLLM",
    repoStatus: "PENDING"
  },
  {
    title: "Asset-Based Lending Credit Analysis",
    repoName: "ray5th/Asset-Based-Lending-Credit-Analysis",
    type: "Credit Analysis",
    category: "Finance Analytics",
    owner: "Personal",
    summary:
      "Interview-ready ABL case study using public SEC financials to build a borrowing-base model, cash-flow stress tests, and lender-style credit memo.",
    stack: ["Python", "Excel", "SEC API", "Financial Modeling"],
    progress: 91,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/Asset-Based-Lending-Credit-Analysis",
    repoStatus: "PUBLIC"
  },
  {
    title: "Risk Management Dashboard",
    repoName: "ray5th/Risk-Management-Dashboard",
    type: "Credit Dashboard",
    category: "Finance Analytics",
    owner: "Personal",
    summary:
      "Python and Excel ABL monitoring tool for receivables aging, inventory eligibility, concentration reserves, availability, and exception reporting.",
    stack: ["Python", "Excel", "pytest", "CLI"],
    progress: 90,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/Risk-Management-Dashboard",
    repoStatus: "PUBLIC"
  },
  {
    title: "Risk-Aware RL Trading Agent",
    repoName: "ray5th/Risk-Aware-RL-Trading-Agent",
    type: "Reinforcement Learning",
    category: "Quant / RL",
    owner: "Personal",
    summary:
      "Risk-aware PPO trading agent trained with Sharpe-oriented rewards, drawdown penalties, transaction costs, and walk-forward validation.",
    stack: ["Python", "PPO", "RL", "Backtesting"],
    progress: 88,
    demoUrl: "#",
    repoUrl: "https://github.com/ray5th/Risk-Aware-RL-Trading-Agent",
    repoStatus: "PUBLIC"
  },
  {
    title: "Elastic Autograder",
    repoName: "app0cal/ElasticAutograder",
    type: "Distributed Systems",
    category: "Education Infrastructure",
    owner: "Group",
    summary:
      "Open-source grading platform with a Spring Boot API, React UI, Redis-backed queue, Postgres job state, Docker, and Kubernetes grader execution.",
    stack: ["Java", "Spring Boot", "React", "Redis", "Kubernetes"],
    progress: 92,
    demoUrl: "#",
    repoUrl: "https://github.com/app0cal/ElasticAutograder",
    repoStatus: "PUBLIC"
  },
  {
    title: "Graph-Based Fraud Detection Network",
    repoName: "vrks5331/Graph-Based-Fraud-Detection-Network",
    type: "Graph ML",
    category: "Fraud Detection",
    owner: "Group",
    summary:
      "Datathon AML system combining GNN node classification, Louvain community detection, BFS explainability, FastAPI, and Streamlit/Pyvis visualization.",
    stack: ["Python", "PyTorch Geometric", "FastAPI", "Streamlit", "NetworkX"],
    progress: 94,
    demoUrl: "#",
    repoUrl: "https://github.com/vrks5331/Graph-Based-Fraud-Detection-Network",
    repoStatus: "PUBLIC"
  }
];

const skills = [
  "Python",
  "JavaScript",
  "React",
  "Java",
  "Spring Boot",
  "FastAPI",
  "Docker",
  "Kubernetes",
  "PySpark",
  "XGBoost",
  "PyTorch",
  "PyTorch Geometric",
  "Reinforcement Learning",
  "Financial Modeling",
  "Excel",
  "Lean 4",
  "LangGraph",
  "FAISS",
  "Data Visualization",
  "GitHub"
];

const terminalOutput = document.querySelector("#terminalOutput");
const terminalForm = document.querySelector("#terminalForm");
const terminalInput = document.querySelector("#terminalInput");
const quickCommands = document.querySelectorAll("[data-command]");

const promptText = "rayyan@applications:~$";
const personalProjects = portfolioItems.filter((item) => item.owner === "Personal");
const groupProjects = portfolioItems.filter((item) => item.owner === "Group");
const publicRepoCount = portfolioItems.filter((item) => item.repoStatus === "PUBLIC").length;
const learnedStacks = [...new Set([...skills, ...portfolioItems.flatMap((item) => item.stack)])].sort();

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function scrollToBottom() {
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function appendCommand(command) {
  terminalOutput.insertAdjacentHTML(
    "beforeend",
    `<p class="line command"><span class="prompt">${promptText}</span> ${escapeHtml(command)}</p>`
  );
}

function appendOutput(html) {
  terminalOutput.insertAdjacentHTML("beforeend", `<div class="output-block">${html}</div>`);
  scrollToBottom();
}

function progressBar(value, width = 16) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const filled = Math.round((safeValue / 100) * width);
  const empty = width - filled;
  return `[${"|".repeat(filled)}${".".repeat(empty)}] ${safeValue}%`;
}

function formatLink(url, label) {
  if (url === "#") {
    return `<span class="muted">${label}: add_link</span>`;
  }

  return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${label}</a>`;
}

function formatRepoLink(item) {
  const status = item.repoStatus === "PENDING" ? ' <span class="error">[PENDING]</span>' : "";
  return `${formatLink(item.repoUrl, "source")}${status}`;
}

function formatOpenLink(item, projectNumber) {
  const pendingLabel = item.repoStatus === "PENDING" ? ' <span class="error">[PENDING]</span>' : "";

  return `
    <span class="command-cell">
      <a class="open-link" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noreferrer">[ OPEN ]</a>
      <span class="command-hint">cmd: open ${projectNumber}</span>
      ${pendingLabel}
    </span>
  `;
}

function renderIntro() {
  return `
    <section class="intro-block">
      <p class="muted">[OK] running intro.sh</p>
      <h2 class="intro-name">Rayyan Noushad</h2>
      <p class="intro-role">AI systems / finance analytics / formal methods / risk engineering</p>
      <p class="success">[STACKS_LOADED] tools and stacks I have worked with:</p>
      <div class="tag-list">
        ${learnedStacks.map((stack) => `<span>${escapeHtml(stack)}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderProjectTable(items = portfolioItems) {
  const rows = items
    .map((item) => {
      const projectNumber = portfolioItems.indexOf(item) + 1;

      return `
        <tr>
          <td data-label="#">${projectNumber}</td>
          <td data-label="PROJECT">${escapeHtml(item.title)}</td>
          <td data-label="OWNER">${escapeHtml(item.owner)}</td>
          <td data-label="TYPE">${escapeHtml(item.type)}</td>
          <td data-label="STACK">${item.stack.map(escapeHtml).join(", ")}</td>
          <td data-label="STATUS">${progressBar(item.progress, 12)}</td>
          <td data-label="OPEN">${formatOpenLink(item, projectNumber)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <table class="terminal-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Project</th>
          <th>Owner</th>
          <th>Type</th>
          <th>Stack</th>
          <th>Status</th>
          <th>Open</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderDemoTable(items = portfolioItems) {
  const rows = items
    .map((item) => {
      const projectNumber = portfolioItems.indexOf(item) + 1;

      return `
        <tr>
          <td data-label="#">${projectNumber}</td>
          <td data-label="PROJECT">${escapeHtml(item.title)}</td>
          <td data-label="OWNER">${escapeHtml(item.owner)}</td>
          <td data-label="DEMO">${formatLink(item.demoUrl, "demo")}</td>
          <td data-label="CODE">${formatRepoLink(item)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <table class="terminal-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Project</th>
          <th>Owner</th>
          <th>Demo</th>
          <th>Code</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderProjectDetail(projectNumber) {
  const item = portfolioItems[projectNumber - 1];

  if (!item) {
    return `<p class="error">[ERR] project not found. run <strong>projects</strong> for valid ids.</p>`;
  }

  const pendingNote =
    item.repoStatus === "PENDING"
      ? '<p class="error">[WARN] repo link is currently private, renamed, or unavailable.</p>'
      : "";

  return `
    <article class="project-detail">
      <p class="muted">[OK] project/${projectNumber} // ${escapeHtml(item.repoName)}</p>
      <h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.summary)}</p>
      <p><span class="secondary">OWNER:</span> ${escapeHtml(item.owner)}</p>
      <p><span class="secondary">TYPE:</span> ${escapeHtml(item.type)} // ${escapeHtml(item.category)}</p>
      <p><span class="secondary">STATUS:</span> ${progressBar(item.progress)}</p>
      <p><span class="secondary">LINKS:</span> ${formatLink(item.demoUrl, "demo")} // ${formatRepoLink(item)}</p>
      ${pendingNote}
      <div class="tag-list">
        ${item.stack.map((tool) => `<span>${escapeHtml(tool)}</span>`).join("")}
      </div>
    </article>
  `;
}

function renderSkills() {
  return `
    <p class="muted">[OK] installed skill modules</p>
    <div class="tag-list">
      ${skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}
    </div>
  `;
}

function renderStatus() {
  return `
    <p><span class="secondary">TOTAL_PROJECTS</span> ${progressBar(100)} ${portfolioItems.length}/${portfolioItems.length}</p>
    <p><span class="secondary">PERSONAL</span> ${progressBar(Math.round((personalProjects.length / portfolioItems.length) * 100))} ${personalProjects.length}</p>
    <p><span class="secondary">GROUP</span> ${progressBar(Math.round((groupProjects.length / portfolioItems.length) * 100))} ${groupProjects.length}</p>
    <p><span class="secondary">PUBLIC_REPOS</span> ${progressBar(Math.round((publicRepoCount / portfolioItems.length) * 100))} ${publicRepoCount}/${portfolioItems.length}</p>
    <p><span class="secondary">PENDING_REPOS</span> ${portfolioItems.length - publicRepoCount}</p>
    <p class="success">[OK] project index loaded with personal/group grouping</p>
  `;
}

function renderContact() {
  return `
    <p><span class="secondary">EMAIL:</span> <a href="mailto:your.email@example.com">your.email@example.com</a></p>
    <p><span class="secondary">GITHUB:</span> <a href="https://github.com/ray5th" target="_blank" rel="noreferrer">github.com/ray5th</a></p>
    <p><span class="secondary">GROUP_REPOS:</span> <a href="https://github.com/app0cal/ElasticAutograder" target="_blank" rel="noreferrer">ElasticAutograder</a> // <a href="https://github.com/vrks5331/Graph-Based-Fraud-Detection-Network" target="_blank" rel="noreferrer">Graph-Based-Fraud-Detection-Network</a></p>
    <p><span class="secondary">LINKEDIN:</span> add your LinkedIn URL when ready</p>
  `;
}

function renderResume() {
  return `
    <p><span class="secondary">RESUME:</span> add a PDF link or local file path in <code>index.html</code></p>
    <p><span class="secondary">APPLICATION_ANGLE:</span> AI + finance + risk + distributed systems project portfolio</p>
    <p><span class="secondary">CERTIFICATES:</span> add certificates, awards, or supplemental application materials</p>
  `;
}

function renderHelp() {
  return `
    <p class="success">[OK] available commands</p>
    <p><span class="secondary">intro</span> - print the opening introduction</p>
    <p><span class="secondary">projects</span> - list every project</p>
    <p><span class="secondary">personal</span> - list personal ray5th projects</p>
    <p><span class="secondary">group</span> - list group projects</p>
    <p><span class="secondary">demos</span> - list demo and source links</p>
    <p><span class="secondary">open 1</span> - inspect a project by id</p>
    <p><span class="secondary">status</span> - print portfolio readiness bars</p>
    <p><span class="secondary">skills</span> - print technical skills</p>
    <p><span class="secondary">contact</span> - print contact routes</p>
    <p><span class="secondary">resume</span> - print application material slots</p>
    <p><span class="secondary">clear</span> - reset the terminal</p>
  `;
}

function runCommand(rawCommand, options = { echo: true }) {
  const command = rawCommand.trim().toLowerCase();

  if (!command) {
    return;
  }

  if (options.echo) {
    appendCommand(rawCommand);
  }

  if (command === "clear") {
    terminalOutput.innerHTML = "";
    return;
  }

  if (command === "intro" || command === "whoami" || command === "about") {
    appendOutput(renderIntro());
    return;
  }

  if (command === "projects" || command === "ls projects") {
    appendOutput(renderProjectTable());
    return;
  }

  if (command === "personal" || command === "solo" || command === "ls personal") {
    appendOutput(renderProjectTable(personalProjects));
    return;
  }

  if (command === "group" || command === "groups" || command === "ls group") {
    appendOutput(renderProjectTable(groupProjects));
    return;
  }

  if (command === "demos" || command === "repos" || command === "ls demos") {
    appendOutput(renderDemoTable());
    return;
  }

  if (command.startsWith("open ")) {
    const projectNumber = Number(command.replace("open ", ""));
    appendOutput(renderProjectDetail(projectNumber));
    return;
  }

  if (command === "status") {
    appendOutput(renderStatus());
    return;
  }

  if (command === "skills") {
    appendOutput(renderSkills());
    return;
  }

  if (command === "contact") {
    appendOutput(renderContact());
    return;
  }

  if (command === "resume") {
    appendOutput(renderResume());
    return;
  }

  if (command === "help" || command === "--help" || command === "?") {
    appendOutput(renderHelp());
    return;
  }

  appendOutput(`
    <p class="error">[ERR] command not found: ${escapeHtml(rawCommand)}</p>
    <p class="muted">run <strong>--help</strong> for available commands.</p>
  `);
}

function bootTerminal() {
  appendOutput('<p class="success">[OK] portfolio shell initialized</p>');
  appendCommand("intro");
  runCommand("intro", { echo: false });
  appendCommand("projects");
  runCommand("projects", { echo: false });
  appendCommand("group");
  runCommand("group", { echo: false });
  appendOutput('<p class="muted">TIP: run <strong>open 1</strong>, <strong>personal</strong>, <strong>demos</strong>, or <strong>--help</strong>.</p>');
}

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runCommand(terminalInput.value);
  terminalInput.value = "";
});

quickCommands.forEach((button) => {
  button.addEventListener("click", () => {
    const command = button.dataset.command;
    terminalInput.focus();
    runCommand(command);
  });
});

bootTerminal();
