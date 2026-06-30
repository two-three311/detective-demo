const state = {
  playerName: localStorage.getItem("sk_playerName") || "",
  currentPage: "login",
  selectedScriptId: localStorage.getItem("sk_selectedScriptId") || "",
  roleId: localStorage.getItem("sk_roleId") || "",
  inventory: JSON.parse(localStorage.getItem("sk_inventory") || "[]")
};

const pageMap = {
  login: document.querySelector("#page-login"),
  script: document.querySelector("#page-script"),
  draw: document.querySelector("#page-draw"),
  story: document.querySelector("#page-story"),
  map: document.querySelector("#page-map"),
  inventory: document.querySelector("#page-inventory"),
  vote: document.querySelector("#page-vote")
};

function saveState() {
  localStorage.setItem("sk_playerName", state.playerName);
  localStorage.setItem("sk_selectedScriptId", state.selectedScriptId);
  localStorage.setItem("sk_roleId", state.roleId);
  localStorage.setItem("sk_inventory", JSON.stringify(state.inventory));
}

function goToPage(pageId) {
  state.currentPage = pageId;
  Object.entries(pageMap).forEach(([id, element]) => {
    element.classList.toggle("active", id === pageId);
  });
  renderProgress();

  if (pageId === "map") {
    window.startPhaserScene?.();
  }

  if (pageId === "inventory") {
    renderEvidenceBoard();
    renderInventory();
  }

  if (pageId === "vote") {
    renderVote();
  }
}

function renderProgress() {
  const nav = document.querySelector("#progressNav");
  nav.innerHTML = GameData.pages.map(page => `
    <button class="nav-item ${state.currentPage === page.id ? "active" : ""}" data-action="go" data-page="${page.id}">
      ${page.label}
    </button>
  `).join("");
}

function renderScripts() {
  const grid = document.querySelector("#scriptGrid");
  grid.innerHTML = GameData.scripts.map(script => `
    <article class="script-card ${script.featured ? "featured" : ""}">
      <p class="eyebrow">${script.tag}</p>
      <h3>${script.title}</h3>
      <p>${script.description}</p>
      <p>${script.players} · ${script.duration}</p>
      <button class="primary-btn" ${script.featured ? "" : "disabled"} data-action="select-script" data-id="${script.id}">
        ${script.featured ? "选择剧本" : "暂未开放"}
      </button>
    </article>
  `).join("");
}

function renderAgencyHome() {
  document.querySelector("#agencyBrief").textContent = GameData.agency.brief;
  document.querySelector("#agencyFeatures").innerHTML = GameData.agency.features.map(feature => `
    <span class="tag">${feature}</span>
  `).join("");
}

function renderTimeline() {
  const list = document.querySelector("#timelineList");
  list.innerHTML = GameData.timeline.map(item => `
    <div class="timeline-item">
      <div class="timeline-time">${item.time}</div>
      <div>
        <strong>${item.source}</strong>
        <p>${item.event}</p>
      </div>
    </div>
  `).join("");
}

function renderDiscussionRoom() {
  const list = document.querySelector("#discussionList");
  list.innerHTML = GameData.discussionPrompts.map(item => `
    <div class="voice-line">
      <strong>${item.speaker}</strong>
      <p>${item.text}</p>
    </div>
  `).join("");
}

function renderEvidenceBoard() {
  const board = document.querySelector("#evidenceBoard");
  board.innerHTML = GameData.evidenceBoard.map(item => {
    const unlocked = item.clueIds.some(clueId => state.inventory.includes(clueId));

    return `
      <article class="board-card ${unlocked ? "active" : ""}">
        <p class="eyebrow">${unlocked ? "已关联" : "推理方向"}</p>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `;
  }).join("");
}

function renderVictim() {
  const card = document.querySelector("#victimCard");
  card.innerHTML = `
    <p class="eyebrow">死者与案发现场</p>
    <h3>${GameData.victim.name}｜${GameData.victim.role}</h3>
    <p>${GameData.victim.background}</p>
    <p>${GameData.victim.crimeScene}</p>
  `;
}

function renderCharacterTimelines() {
  const list = document.querySelector("#characterTimelineList");
  list.innerHTML = GameData.characters.map(role => `
    <article class="character-card">
      <div class="avatar">${role.avatar}</div>
      <div>
        <p class="eyebrow">${role.role}</p>
        <h3>${role.name}</h3>
        <p>${role.background}</p>
        <p><strong>可能动机：</strong>${role.motive}</p>
        <div class="mini-timeline">
          ${role.dayTimeline.map(item => `
            <div class="mini-timeline-item">
              <span>${item.time}</span>
              <p>${item.event}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function drawRole() {
  const randomRole = GameData.characters[Math.floor(Math.random() * GameData.characters.length)];
  state.roleId = randomRole.id;
  saveState();
  document.querySelector("#blindBox").classList.add("open");
  renderCurrentRole();
  renderRoleResult(randomRole);
}

function renderRoleResult(role) {
  const result = document.querySelector("#roleResult");
  result.innerHTML = `
    <article class="role-card">
      <p class="eyebrow">你抽到了</p>
      <h3>${role.name}｜${role.role}</h3>
      <p>${role.publicInfo}</p>
      <p>${role.background}</p>
      <p><strong>可能动机：</strong>${role.motive}</p>
      <p><strong>秘密：</strong>${role.secret}</p>
      <button class="primary-btn" data-action="go" data-page="story">阅读剧本</button>
    </article>
  `;
}

function getCurrentRole() {
  return GameData.characters.find(role => role.id === state.roleId);
}

function renderCurrentRole() {
  const role = getCurrentRole();
  document.querySelector("#currentRoleName").textContent = role ? `${role.name}｜${role.role}` : "未抽取";
  document.querySelector("#currentRoleDesc").textContent = role ? role.publicInfo : "完成角色盲盒后解锁你的专属身份。";
}

function addClue(clueId) {
  if (!state.inventory.includes(clueId)) {
    state.inventory.push(clueId);
    saveState();
    updateClueCount();
  }
}

function updateClueCount() {
  document.querySelector("#clueCount").textContent = state.inventory.length;
  document.querySelector("#totalClueCount").textContent = GameData.clues.length;
}

function getClue(clueId) {
  return GameData.clues.find(clue => clue.id === clueId);
}

function showClueModal(clueId) {
  const clue = getClue(clueId);
  if (!clue) return;

  addClue(clueId);

  document.querySelector("#modalType").textContent = clue.type;
  document.querySelector("#modalTitle").textContent = clue.title;
  document.querySelector("#modalDesc").textContent = clue.description;
  document.querySelector("#modalMeta").innerHTML = `
    <span class="tag">位置：${clue.location}</span>
    <span class="tag">时间：${clue.time}</span>
    <span class="tag">${clue.isKeyClue ? "关键线索" : "普通线索"}</span>
  `;
  document.querySelector("#clueModal").classList.remove("hidden");
}

function closeClueModal() {
  document.querySelector("#clueModal").classList.add("hidden");
}

function renderInventory() {
  const grid = document.querySelector("#inventoryGrid");
  if (state.inventory.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>背包还是空的</h3>
        <p>进入 2D 地图，靠近可疑物品并按 E 调查。</p>
        <button class="primary-btn" data-action="go" data-page="map">去搜证</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = state.inventory.map(clueId => {
    const clue = getClue(clueId);
    return `
      <article class="clue-card">
        <p class="clue-type">${clue.type}</p>
        <h3>${clue.title}</h3>
        <p>${clue.description}</p>
        <div class="modal-meta">
          <span class="tag">${clue.location}</span>
          <span class="tag">${clue.time}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderVote() {
  const grid = document.querySelector("#voteGrid");
  grid.innerHTML = GameData.characters.map(role => `
    <button class="vote-card" data-action="vote" data-id="${role.id}">
      <p class="eyebrow">${role.role}</p>
      <h3>${role.name}</h3>
      <p>${role.publicInfo}</p>
    </button>
  `).join("");
}

function hasEnoughEvidence() {
  return GameData.requiredClues.every(id => state.inventory.includes(id));
}

function submitVote(roleId) {
  const card = document.querySelector("#endingCard");
  const chosen = GameData.characters.find(role => role.id === roleId);
  const isMurderer = roleId === GameData.murdererId;
  const enoughEvidence = hasEnoughEvidence();
  const ending = isMurderer && enoughEvidence
    ? GameData.endings.perfect
    : isMurderer
      ? GameData.endings.partial
      : GameData.endings.fail;

  card.classList.remove("hidden", "success", "fail");

  if (isMurderer && enoughEvidence) {
    card.classList.add("success");
  } else if (isMurderer) {
    card.classList.add("success");
  } else {
    card.classList.add("fail");
  }

  const voteLine = isMurderer
    ? `你的投票对象是 ${chosen.name}。`
    : `你的投票对象是 ${chosen.name}，但真正的凶手是陈屿。`;

  card.innerHTML = `
    <p class="eyebrow">${ending.subtitle}</p>
    <h2>${ending.title}</h2>
    <p>${voteLine}</p>
    ${ending.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join("")}
  `;
}

function handleClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const action = target.dataset.action;

  if (action === "go") {
    goToPage(target.dataset.page);
  }

  if (action === "select-script") {
    state.selectedScriptId = target.dataset.id;
    saveState();
    goToPage("draw");
  }

  if (action === "vote") {
    submitVote(target.dataset.id);
  }
}

function initApp() {
  document.addEventListener("click", handleClick);

  document.querySelector("#loginBtn").addEventListener("click", () => {
    const input = document.querySelector("#playerNameInput");
    state.playerName = input.value.trim() || "匿名侦探";
    saveState();
    goToPage("script");
  });

  document.querySelector("#drawRoleBtn").addEventListener("click", drawRole);
  document.querySelector("#closeModalBtn").addEventListener("click", closeClueModal);
  document.querySelector("#playerNameInput").value = state.playerName;

  renderProgress();
  renderAgencyHome();
  renderScripts();
  renderTimeline();
  renderDiscussionRoom();
  renderVictim();
  renderCharacterTimelines();
  renderCurrentRole();
  updateClueCount();

  const existingRole = getCurrentRole();
  if (existingRole) {
    document.querySelector("#blindBox").classList.add("open");
    renderRoleResult(existingRole);
  }
}

window.ScriptKill = {
  state,
  addClue,
  showClueModal,
  getClue
};

initApp();
