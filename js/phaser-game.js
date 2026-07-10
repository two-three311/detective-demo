let phaserGame = null;
let gameStarted = false;

function startPhaserScene() {
  if (gameStarted || typeof Phaser === "undefined") return;
  gameStarted = true;

  const config = {
    type: Phaser.AUTO,
    parent: "gameCanvas",
    width: 920,
    height: 560,
    backgroundColor: "#171326",
    physics: {
      default: "arcade",
      arcade: {
        debug: false
      }
    },
    scene: {
      preload,
      create,
      update
    }
  };

  phaserGame = new Phaser.Game(config);
}

function preload() {
}

function create() {
  this.cameras.main.setBackgroundColor("#171326");
  this.speed = 220;
  this.nearbyObject = null;

  drawRooms(this);
  createInvestigateObjects(this);
  createPlayer(this);
  createControls(this);
  createLabels(this);
}

function drawRooms(scene) {
  const graphics = scene.add.graphics();

  const rooms = [
    { name: "客厅", x: 40, y: 40, w: 400, h: 230, color: 0x2d2143 },
    { name: "厨房", x: 480, y: 40, w: 400, h: 230, color: 0x20384a },
    { name: "书房", x: 40, y: 310, w: 400, h: 210, color: 0x3a2737 },
    { name: "卧室", x: 480, y: 310, w: 400, h: 210, color: 0x24384a }
  ];

  rooms.forEach(room => {
    graphics.fillStyle(room.color, 1);
    graphics.fillRoundedRect(room.x, room.y, room.w, room.h, 18);
    graphics.lineStyle(2, 0xffffff, 0.16);
    graphics.strokeRoundedRect(room.x, room.y, room.w, room.h, 18);

    scene.add.text(room.x + 18, room.y + 16, room.name, {
      fontFamily: "Microsoft YaHei",
      fontSize: "20px",
      color: "#ffd166",
      fontStyle: "bold"
    });
  });

  graphics.fillStyle(0x0f0b18, 1);
  graphics.fillRect(440, 135, 40, 40);
  graphics.fillRect(440, 410, 40, 40);

  graphics.lineStyle(3, 0xff5c6c, 0.8);
  graphics.strokeRoundedRect(112, 385, 118, 92, 14);
  scene.add.text(118, 482, "案发现场", {
    fontFamily: "Microsoft YaHei",
    fontSize: "13px",
    color: "#ff9aaa"
  });
}

function createPlayer(scene) {
  const body = scene.add.circle(0, 0, 18, 0xff6b9a);
  const face = scene.add.circle(0, -13, 13, 0xffd6e6);
  const hair = scene.add.arc(0, -16, 14, 14, 180, 360, false, 0x43324f);
  const eyeLeft = scene.add.circle(-5, -15, 2, 0x120d1c);
  const eyeRight = scene.add.circle(5, -15, 2, 0x120d1c);
  const name = scene.add.text(0, 26, "侦探", {
    fontFamily: "Microsoft YaHei",
    fontSize: "13px",
    color: "#ffffff"
  }).setOrigin(0.5);

  scene.player = scene.add.container(220, 210, [body, face, hair, eyeLeft, eyeRight, name]);
  scene.physics.add.existing(scene.player);
  scene.player.body.setCircle(18);
  scene.player.body.setCollideWorldBounds(true);
}

function createInvestigateObjects(scene) {
  scene.objectGroup = scene.add.group();

  const style = {
    table: { color: 0x8b5e3c, w: 72, h: 42 },
    sofa: { color: 0x7c5cff, w: 86, h: 38 },
    lin_npc: { color: 0xff9f7c, w: 42, h: 54 },
    trash: { color: 0x4f5a62, w: 48, h: 52 },
    sink: { color: 0x9bd7ff, w: 78, h: 36 },
    fridge: { color: 0xe9f4ff, w: 50, h: 82 },
    body: { color: 0xff5c6c, w: 86, h: 34 },
    bookcase: { color: 0x7a4d2d, w: 86, h: 40 },
    desk: { color: 0x6f4a30, w: 82, h: 46 },
    recorder: { color: 0x22202d, w: 42, h: 26 },
    su_npc: { color: 0x84a9ff, w: 42, h: 54 },
    gao_npc: { color: 0xb184ff, w: 42, h: 54 }
  };

  GameData.clueObjects.forEach(item => {
    const itemStyle = style[item.id] || { color: 0xffffff, w: 58, h: 42 };
    const rect = scene.add.rectangle(item.x, item.y, itemStyle.w, itemStyle.h, itemStyle.color, 0.92);
    rect.setStrokeStyle(2, 0xffffff, 0.24);
    rect.setData("clueObject", item);

    if (item.kind === "npc") {
      scene.add.circle(item.x, item.y - 22, 18, 0xffd6e6).setStrokeStyle(2, 0xffffff, 0.2);
      scene.add.circle(item.x - 6, item.y - 25, 2, 0x120d1c);
      scene.add.circle(item.x + 6, item.y - 25, 2, 0x120d1c);
    }

    if (item.kind === "body") {
      scene.add.rectangle(item.x + 18, item.y - 16, 34, 22, 0xffd6e6, 0.9);
      scene.add.text(item.x - 52, item.y - 44, "死者", {
        fontFamily: "Microsoft YaHei",
        fontSize: "13px",
        color: "#ff9aaa"
      });
    }

    const label = scene.add.text(item.x, item.y + itemStyle.h / 2 + 8, item.name, {
      fontFamily: "Microsoft YaHei",
      fontSize: "13px",
      color: "#f8f3ff"
    }).setOrigin(0.5, 0);

    scene.objectGroup.add(rect);
    scene.objectGroup.add(label);
  });
}

function createControls(scene) {
  scene.cursors = scene.input.keyboard.createCursorKeys();
  scene.keys = scene.input.keyboard.addKeys({
    up: Phaser.Input.Keyboard.KeyCodes.W,
    down: Phaser.Input.Keyboard.KeyCodes.S,
    left: Phaser.Input.Keyboard.KeyCodes.A,
    right: Phaser.Input.Keyboard.KeyCodes.D,
    investigate: Phaser.Input.Keyboard.KeyCodes.E
  });

  scene.input.keyboard.on("keydown-E", () => {
    if (!scene.nearbyObject) return;

    const clueObject = scene.nearbyObject.getData("clueObject");
    const clue = GameData.clues.find(item => item.id === clueObject.clueId);
    const alreadyFound = window.ScriptKill.state.inventory.includes(clue.id);
    const actionText = clueObject.kind === "npc" ? "对话获得" : "调查获得";

    window.ScriptKill.showClueModal(clue.id);
    updateNearbyHint(alreadyFound ? `你再次查看了「${clue.title}」。` : `${actionText}线索「${clue.title}」。`);
  });
}

function createLabels(scene) {
  scene.add.text(24, 530, "提示：靠近家具、垃圾桶、死者或 NPC 后按 E。搜齐关键线索再投票可触发完美结局。", {
    fontFamily: "Microsoft YaHei",
    fontSize: "15px",
    color: "#b7a9cf"
  });
}

function update() {
  const body = this.player.body;
  body.setVelocity(0);

  const left = this.cursors.left.isDown || this.keys.left.isDown;
  const right = this.cursors.right.isDown || this.keys.right.isDown;
  const up = this.cursors.up.isDown || this.keys.up.isDown;
  const down = this.cursors.down.isDown || this.keys.down.isDown;

  if (left) body.setVelocityX(-this.speed);
  if (right) body.setVelocityX(this.speed);
  if (up) body.setVelocityY(-this.speed);
  if (down) body.setVelocityY(this.speed);
  body.velocity.normalize().scale(this.speed);

  this.nearbyObject = findNearbyObject(this);

  if (this.nearbyObject) {
    const item = this.nearbyObject.getData("clueObject");
    const clue = GameData.clues.find(clueItem => clueItem.id === item.clueId);
    const found = window.ScriptKill.state.inventory.includes(clue.id);
    const action = item.kind === "npc" ? "对话" : item.kind === "body" ? "检查" : "调查";
    updateNearbyHint(`靠近了${item.room}的「${item.name}」，按 E ${found ? "再次查看" : action}。`);
    this.nearbyObject.setStrokeStyle(3, 0xffd166, 1);
  } else {
    updateNearbyHint("靠近桌子、垃圾桶、死者、NPC 等对象后按 E。");
  }

  this.objectGroup.getChildren().forEach(child => {
    if (child.type === "Rectangle" && child !== this.nearbyObject) {
      child.setStrokeStyle(2, 0xffffff, 0.24);
    }
  });
}

function findNearbyObject(scene) {
  const rectangles = scene.objectGroup.getChildren().filter(child => child.type === "Rectangle");
  let nearest = null;
  let nearestDistance = Infinity;

  rectangles.forEach(rect => {
    const distance = Phaser.Math.Distance.Between(scene.player.x, scene.player.y, rect.x, rect.y);
    if (distance < 78 && distance < nearestDistance) {
      nearest = rect;
      nearestDistance = distance;
    }
  });

  return nearest;
}

function updateNearbyHint(text) {
  const hint = document.querySelector("#nearbyHint");
  if (hint && hint.textContent !== text) {
    hint.textContent = text;
  }
}

window.startPhaserScene = startPhaserScene;
