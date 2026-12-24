
console.log("星芽島遊戲程式已啟動！");
// ==========================================
// 星芽島日記：Three.js 3D Anime Life Game
// ==========================================

import * as THREE from "three";

// 1. 建立 3D 場景
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd6e8);
scene.fog = new THREE.Fog(0x9bd6e8, 28, 95);

const camera = new THREE.PerspectiveCamera(
  58, innerWidth / innerHeight, 0.1, 180
);

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

document.querySelector("#game").appendChild(renderer.domElement);

// 2. 光線
scene.add(new THREE.HemisphereLight(0xe7f8ff, 0x68834d, 2));

const sun = new THREE.DirectionalLight(0xffedc5, 2.2);
sun.position.set(-18, 30, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -45;
sun.shadow.camera.right = 45;
sun.shadow.camera.top = 45;
sun.shadow.camera.bottom = -45;
scene.add(sun);

// 3. 材質
const mat = (color, roughness = 0.9) =>
  new THREE.MeshStandardMaterial({ color, roughness });

const M = {
  grass: mat(0x83bd72),
  grass2: mat(0x97cb7e),
  path: mat(0xe8d5a0),
  water: new THREE.MeshStandardMaterial({
    color: 0x53b8cf,
    roughness: 0.25
  }),
  wood: mat(0x9b6848),
  roof: mat(0xc96e58),
  wall: mat(0xffe5bd),
  leaf: mat(0x4f985e),
  leaf2: mat(0x70b96a),
  white: mat(0xffffff),
  dark: mat(0x34434b),
  flower: mat(0xe98cb4),
  gold: mat(0xf3c96c)
};

// 4. 地面
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(120, 120),
  M.grass
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// 5. 建立立體物件
function box(parent, x, y, z, w, h, d, material) {
  const object = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    material
  );

  object.position.set(x, y, z);
  object.castShadow = true;
  object.receiveShadow = true;

  parent.add(object);
  return object;
}

function sphere(parent, x, y, z, r, material, scale = [1, 1, 1]) {
  const object = new THREE.Mesh(
    new THREE.SphereGeometry(r, 18, 14),
    material
  );

  object.position.set(x, y, z);
  object.scale.set(...scale);
  object.castShadow = true;

  parent.add(object);
  return object;
}

// 6. 樹木
function tree(x, z, size = 1) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  scene.add(group);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.18 * size,
      0.27 * size,
      1.7 * size,
      8
    ),
    M.wood
  );

  trunk.position.y = 0.85 * size;
  trunk.castShadow = true;
  group.add(trunk);

  sphere(group, 0, 2 * size, 0, 1.05 * size, M.leaf);
  sphere(group, -0.55 * size, 2.15 * size, 0.1 * size, 0.68 * size, M.leaf2);
  sphere(group, 0.55 * size, 2.2 * size, -0.08 * size, 0.68 * size, M.leaf2);

  return group;
}

// 7. 房屋
function house(x, z, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.scale.setScalar(scale);
  scene.add(group);

  const wallH = 2.7;
  const wallW = 5;
  const wallD = 4;
  const frontZ = wallD / 2;
  const doorW = 1.25;
  const sideW = (wallW - doorW) / 2;

  box(group, -wallW / 2 + 0.12, wallH / 2, 0, 0.24, wallH, wallD, M.wall);
  box(group, wallW / 2 - 0.12, wallH / 2, 0, 0.24, wallH, wallD, M.wall);
  box(group, 0, wallH / 2, -wallD / 2 + 0.12, wallW, wallH, 0.24, M.wall);

  box(group, -doorW / 2 - sideW / 2, wallH / 2, frontZ, sideW, wallH, 0.24, M.wall);
  box(group, doorW / 2 + sideW / 2, wallH / 2, frontZ, sideW, wallH, 0.24, M.wall);

  box(group, 0, 2.35, frontZ, doorW, 0.7, 0.24, M.wall);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.8, 1.8, 4),
    M.roof
  );

  roof.position.set(0, 3.55, 0);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  box(group, -doorW / 2 - 0.07, 0.95, frontZ - 0.04, 0.12, 1.9, 0.16, M.wood);
  box(group, doorW / 2 + 0.07, 0.95, frontZ - 0.04, 0.12, 1.9, 0.16, M.wood);
  box(group, 0, 1.88, frontZ - 0.04, doorW + 0.26, 0.12, 0.16, M.wood);
  box(group, 0, 0.92, frontZ - 0.13, doorW - 0.12, 1.78, 0.12, M.wood);

  box(group, -1.65, 1.65, frontZ + 0.14, 0.82, 0.78, 0.08, mat(0x8fd1e0));
  box(group, 1.65, 1.65, frontZ + 0.14, 0.82, 0.78, 0.08, mat(0x8fd1e0));

  return group;
}

// 8. 島嶼道路與池塘
const path = new THREE.Mesh(
  new THREE.PlaneGeometry(7, 48),
  M.path
);

path.rotation.x = -Math.PI / 2;
path.position.set(0, 0.015, 1);
scene.add(path);

const cross = new THREE.Mesh(
  new THREE.PlaneGeometry(35, 5),
  M.path
);

cross.rotation.x = -Math.PI / 2;
cross.position.set(0, 0.02, -7);
scene.add(cross);

const pond = new THREE.Mesh(
  new THREE.CircleGeometry(7, 48),
  M.water
);

pond.rotation.x = -Math.PI / 2;
pond.position.set(-12, 0.04, -8);
pond.scale.set(1.3, 1, 0.8);
scene.add(pond);

for (let i = 0; i < 34; i++) {
  const x = (Math.random() - 0.5) * 82;
  const z = (Math.random() - 0.5) * 76;

  if (
    Math.abs(x) > 5 &&
    Math.abs(z) > 7 &&
    Math.hypot(x + 12, z + 8) > 10
  ) {
    tree(x, z, 0.7 + Math.random() * 0.55);
  }
}

house(0, -12, 1.15);
house(15, -8, 0.8);

// 9. 花朵
for (let i = 0; i < 28; i++) {
  const flower = new THREE.Group();

  const x = (Math.random() - 0.5) * 34;
  const z = (Math.random() - 0.5) * 30;

  if (Math.abs(x) < 4 && Math.abs(z) < 5) continue;

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.35, 6),
    M.leaf
  );

  stem.position.y = 0.18;
  flower.add(stem);

  sphere(flower, 0, 0.4, 0, 0.16, M.flower, [1, 0.65, 1]);

  flower.position.set(x, 0, z);
  scene.add(flower);
}

// 10. 玩家動漫角色
let avatar;

let avatarConfig = {
  name: "星芽",
  hair: "#49332e",
  eyes: "#4b91b5",
  skin: "#f2c6a5",
  cloth: "#e98cae",
  style: "long"
};

function makeAvatar() {
  if (avatar) scene.remove(avatar);

  avatar = new THREE.Group();
  avatar.position.set(0, 0, 5);
  scene.add(avatar);

  const skin = mat(avatarConfig.skin);
  const hair = mat(avatarConfig.hair);
  const cloth = mat(avatarConfig.cloth);
  const eye = mat(avatarConfig.eyes);
  const shoe = mat(0x55485a);

  box(avatar, -0.23, 0.42, 0, 0.28, 0.8, 0.32, cloth);
  box(avatar, 0.23, 0.42, 0, 0.28, 0.8, 0.32, cloth);

  sphere(avatar, -0.23, 0.08, 0.08, 0.2, shoe, [1, 0.55, 1]);
  sphere(avatar, 0.23, 0.08, 0.08, 0.2, shoe, [1, 0.55, 1]);

  sphere(avatar, 0, 1.15, 0, 0.48, cloth, [0.85, 1.05, 0.65]);
  sphere(avatar, 0, 2.05, 0, 0.73, skin, [0.88, 1, 0.8]);
  sphere(avatar, 0, 2.43, -0.08, 0.76, hair, [1, 0.62, 0.9]);

  if (avatarConfig.style === "long") {
    sphere(avatar, -0.57, 1.95, -0.12, 0.25, hair, [0.8, 1.8, 0.8]);
    sphere(avatar, 0.57, 1.95, -0.12, 0.25, hair, [0.8, 1.8, 0.8]);
  } else if (avatarConfig.style === "twin") {
    sphere(avatar, -0.77, 2.25, -0.02, 0.28, hair, [0.8, 1.15, 0.8]);
    sphere(avatar, 0.77, 2.25, -0.02, 0.28, hair, [0.8, 1.15, 0.8]);
  } else {
    sphere(avatar, 0, 2.48, 0.48, 0.5, hair, [1, 0.28, 0.45]);
  }

  sphere(avatar, -0.24, 2.38, 0.52, 0.27, hair, [1, 0.48, 0.55]);
  sphere(avatar, 0.22, 2.39, 0.52, 0.27, hair, [1, 0.48, 0.55]);

  sphere(avatar, -0.27, 2.08, 0.625, 0.105, M.white, [1, 1, 0.35]);
  sphere(avatar, 0.27, 2.08, 0.625, 0.105, M.white, [1, 1, 0.35]);

  sphere(avatar, -0.27, 2.07, 0.67, 0.065, eye, [1, 1, 0.4]);
  sphere(avatar, 0.27, 2.07, 0.67, 0.065, eye, [1, 1, 0.4]);

  sphere(avatar, -0.27, 2.07, 0.7, 0.027, M.dark);
  sphere(avatar, 0.27, 2.07, 0.7, 0.027, M.dark);

  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(0.07, 0.018, 6, 16, Math.PI),
    mat(0x9b5554)
  );

  mouth.position.set(0, 1.86, 0.65);
  mouth.rotation.z = Math.PI;
  avatar.add(mouth);

  const armL = box(avatar, -0.52, 1.22, 0, 0.2, 0.75, 0.22, skin);
  armL.rotation.z = -0.18;

  const armR = box(avatar, 0.52, 1.22, 0, 0.2, 0.75, 0.22, skin);
  armR.rotation.z = 0.18;
}

makeAvatar();

// 11. 三位 NPC
const npcs = [
  { id: "1", name: "小鹿米米", x: -7, z: 1, color: 0xe5a178 },
  { id: "2", name: "熊熊阿木", x: 8, z: -2, color: 0xa77a58 },
  { id: "3", name: "兔兔露露", x: 5, z: 10, color: 0xe6a8c0 }
];

const npcMeshes = [];

function createNPC(data) {
  const group = new THREE.Group();

  group.position.set(data.x, 0, data.z);
  scene.add(group);

  sphere(group, 0, 1.05, 0, 0.48, mat(data.color), [0.9, 1, 0.75]);
  sphere(group, 0, 2, 0, 0.67, mat(data.color), [0.9, 1, 0.78]);

  sphere(group, -0.35, 2.58, 0, 0.2, mat(data.color), [0.65, 1.7, 0.6]);
  sphere(group, 0.35, 2.58, 0, 0.2, mat(data.color), [0.65, 1.7, 0.6]);

  sphere(group, -0.24, 2.08, 0.57, 0.09, M.white);
  sphere(group, 0.24, 2.08, 0.57, 0.09, M.white);

  sphere(group, -0.24, 2.08, 0.61, 0.045, M.dark);
  sphere(group, 0.24, 2.08, 0.61, 0.045, M.dark);

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fff4d9";
  ctx.roundRect(5, 5, 246, 54, 18);
  ctx.fill();

  ctx.fillStyle = "#365247";
  ctx.font = "bold 26px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(data.name, 128, 41);

  const texture = new THREE.CanvasTexture(canvas);

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true
    })
  );

  sprite.position.y = 3.1;
  sprite.scale.set(2.4, 0.6, 1);

  group.add(sprite);

  return group;
}

npcs.forEach(n => npcMeshes.push(createNPC(n)));

// 12. 房屋室內
let inside = false;
let furnitureMode = false;

const furniture = [];
const interior = new THREE.Group();

scene.add(interior);
interior.visible = false;

function makeFurniture(type, x, y, z, color) {
  const group = new THREE.Group();
  group.position.set(x, y, z);

  const material = mat(color);

  if (type === "沙發") {
    box(group, 0, 0.35, 0, 2.2, 0.65, 0.9, material);
    box(group, 0, 0.85, -0.35, 2.2, 0.65, 0.25, material);
  } else if (type === "桌子") {
    box(group, 0, 0.65, 0, 1.7, 0.18, 1.1, material);

    for (const sx of [-0.7, 0.7]) {
      for (const sz of [-0.4, 0.4]) {
        box(group, sx, 0.3, sz, 0.12, 0.6, 0.12, M.wood);
      }
    }
  } else {
    box(group, 0, 0.35, 0, 2.2, 0.45, 1.5, material);
    box(group, 0, 0.68, -0.55, 2.2, 0.35, 0.35, M.white);
  }

  interior.add(group);
  return group;
}

function buildInterior() {
  box(interior, 0, -0.12, 0, 13, 0.25, 11, mat(0xc99b70));

  box(interior, 0, 1.5, -5.4, 13, 3, 0.25, mat(0xffe7c9));
  box(interior, -6.4, 1.5, 0, 0.25, 3, 11, mat(0xffe7c9));
  box(interior, 6.4, 1.5, 0, 0.25, 3, 11, mat(0xffe7c9));
  box(interior, 0, 3, 0, 13, 0.2, 11, mat(0xf4d8ad));

  furniture.push(makeFurniture("沙發", -3, 0.3, -1, 0x6e9db4));
  furniture.push(makeFurniture("桌子", 1, 0.3, -1, 0x9b6848));
  furniture.push(makeFurniture("床", 3, 0.3, 2, 0xe9a7b7));
}

buildInterior();

// 13. 題庫
let questions = [];

const fallback = [
  {id:"Q1",npc:"1",question:"植物利用陽光製造養分的過程稱為？",a:"光合作用",b:"蒸發",c:"凝結",d:"呼吸作用",answer:"A",hint:"植物葉片會吸收陽光。",explain:"光合作用利用陽光、水和二氧化碳製造養分。"},
  {id:"Q2",npc:"1",question:"食物鏈中通常誰是生產者？",a:"老虎",b:"綠色植物",c:"兔子",d:"細菌",answer:"B",hint:"誰能自己製造養分？",explain:"綠色植物能行光合作用，是生產者。"},
  {id:"Q3",npc:"1",question:"蝴蝶和花之間常見的互動是？",a:"競爭陽光",b:"蝴蝶幫花傳粉",c:"花吃掉蝴蝶",d:"彼此無關",answer:"B",hint:"蝴蝶會在花朵間吸食花蜜。",explain:"蝴蝶訪花時可能幫助植物傳粉。"},
  {id:"Q4",npc:"2",question:"哪個行為有助減少海洋塑膠污染？",a:"垃圾丟海裡",b:"多用一次性塑膠",c:"自備環保餐具",d:"焚燒塑膠",answer:"C",hint:"減少一次性用品。",explain:"自備餐具可減少塑膠垃圾。"},
  {id:"Q5",npc:"2",question:"食物鏈中的能量最初主要來自哪裡？",a:"月亮",b:"太陽",c:"土壤",d:"岩石",answer:"B",hint:"白天提供光和熱。",explain:"太陽是多數生態系能量的主要來源。"},
  {id:"Q6",npc:"2",question:"哪一種能源屬於再生能源？",a:"煤炭",b:"石油",c:"天然氣",d:"太陽能",answer:"D",hint:"晴天時能看見它的光。",explain:"太陽能屬於再生能源。"},
  {id:"Q7",npc:"3",question:"落葉分解後能幫助什麼？",a:"土壤增加養分",b:"河流變鹹",c:"阻止植物生長",d:"製造塑膠",answer:"A",hint:"落葉會慢慢變成腐植質。",explain:"分解者讓養分回到土壤。"},
  {id:"Q8",npc:"3",question:"哪種行為最節約水資源？",a:"刷牙一直開水",b:"洗澡超過一小時",c:"洗菜水澆花",d:"水龍頭開最大",answer:"C",hint:"哪些水可以再利用？",explain:"適當回收洗菜水可減少用水浪費。"},
  {id:"Q9",npc:"3",question:"生物多樣性代表什麼？",a:"生物種類的豐富程度",b:"只有動物數量",c:"只有森林面積",d:"天氣變化次數",answer:"A",hint:"想想不同種類的生物。",explain:"生物多樣性包含生態系、物種及基因多樣性。"},
  {id:"Q10",npc:"3",question:"發現野生幼鳥掉地上，較適當做法？",a:"帶回家養",b:"餵人類零食",c:"遠距觀察並聯絡專業單位",d:"大聲驅趕",answer:"C",hint:"避免任意碰觸或餵食。",explain:"遠距觀察並聯絡野生動物救援單位較安全。"}
];

async function loadQuestions() {
  try {
    const response = await fetch("data/questions.csv");

    if (!response.ok) throw new Error("CSV not found");

    const raw = await response.text();
    const rows = raw.trim().replace(/^\uFEFF/, "").split(/\r?\n/);
    const headers = rows.shift().split(",");

    questions = rows.map(line => {
      const values = line.split(",");
      const obj = {};

      headers.forEach((h, i) => {
        obj[h] = values[i] || "";
      });

      return obj;
    });

    if (!questions.length) questions = fallback;
  } catch (error) {
    questions = fallback;
  }
}

loadQuestions();

// 14. UI 及問答系統
const $ = selector => document.querySelector(selector);

function toast(message) {
  const element = $("#toast");

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2200);
}

function modal(title, html) {
  $("#panel").innerHTML = `
    <h2>${title}</h2>
    ${html}
    <div class="actions">
      <button id="modalClose">知道了</button>
    </div>
  `;

  $("#modal").classList.remove("hidden");

  $("#modalClose").onclick = () => {
    $("#modal").classList.add("hidden");
  };
}

let asked = {};
let score = 0;
let coins = 20;
let debt = 120;
let correct = 0;
let wrong = 0;
let answered = 0;

function showQuestion(q, npc) {
  $("#panel").innerHTML = `
    <h2>${npc.name} 想考考你！</h2>
    <p>${q.question}</p>

    <div class="answers">
      ${["A","B","C","D"].map(k =>
        `<button data-answer="${k}">
          ${k}. ${q[k.toLowerCase()]}
        </button>`
      ).join("")}
    </div>

    <p>需要提示時，關閉題目後按 H。</p>
  `;

  $("#modal").classList.remove("hidden");

  $("#panel").querySelectorAll("[data-answer]").forEach(button => {
    button.onclick = () => answer(q, button.dataset.answer);
  });
}

function answer(q, choice) {
  const ok = choice === q.answer;

  if (ok) {
    score += 10;
    coins += 8;
    correct++;

    modal(
      "🎉 答對了！",
      `<p>獲得 10 分及 8 枚星幣。</p>
       <p>${q.explain}</p>`
    );

    beep(true);
  } else {
    wrong++;
    coins = Math.max(0, coins - 2);

    modal(
      "💦 再接再厲！",
      `<p>正確答案：${q.answer}。扣除 2 枚星幣。</p>
       <p>${q.explain}</p>`
    );

    beep(false);
  }

  answered++;
  updateStats();

  if (answered >= 6) {
    setTimeout(() => {
      modal(
        correct >= 4 ? "🌟 島嶼守護小達人！" : "🌱 繼續加油！",
        `<p>答對 ${correct} 題、答錯 ${wrong} 題。你可以繼續在島上探索！</p>`
      );
    }, 250);
  }
}

function beep(good) {
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.frequency.value = good ? 850 : 190;
    oscillator.connect(gain);
    gain.connect(context.destination);

    gain.gain.value = 0.06;

    oscillator.start();
    oscillator.stop(context.currentTime + 0.15);
  } catch (error) {}
}

function updateStats() {
  $("#coins").textContent = `🪙 ${coins}`;
  $("#debt").textContent = `🏡 房貸 ${debt}`;
  $("#score").textContent = `⭐ ${score}`;
}

// 15. 提示精靈
function hint() {
  const q = window.activeQuestion;

  if (q) {
    modal("🦉 咕咕的提示", `<p>${q.hint}</p>`);
  } else {
    modal(
      "🦉 提示精靈咕咕",
      "<p>靠近小鹿米米、熊熊阿木或兔兔露露，按 E 開始問答。記得也能採集資源、布置家園！</p>"
    );
  }
}

// 16. NPC 互動
function interact() {
  if (inside) {
    toast("你在自己的家裡，按「離開房子」回到島上。");
    return;
  }

  let nearest = null;
  let best = 3.2;

  npcs.forEach(n => {
    const distance = Math.hypot(
      player.position.x - n.x,
      player.position.z - n.z
    );

    if (distance < best) {
      best = distance;
      nearest = n;
    }
  });

  if (nearest) {
    const pool = questions.filter(q =>
      q.npc === nearest.id && !asked[q.id]
    );

    if (!pool.length) {
      modal(
        nearest.name,
        "<p>今天的題目都挑戰過了！謝謝你陪我聊天。</p>"
      );
      return;
    }

    const q = pool[Math.floor(Math.random() * pool.length)];

    asked[q.id] = true;
    window.activeQuestion = q;

    showQuestion(q, nearest);
    return;
  }

  const item = pickups.find(p =>
    !p.taken &&
    Math.hypot(
      player.position.x - p.x,
      player.position.z - p.z
    ) < 2.2
  );

  if (item) {
    item.taken = true;
    coins += 5;
    score += 2;

    updateStats();

    toast(`採集到${item.label}！+5星幣`);

    item.mesh.visible = false;
    return;
  }

  toast("再靠近居民或資源一點，就能互動。");
}

// 17. 進入房屋
function enterHouse() {
  inside = !inside;

  interior.visible = inside;
  worldObjects.visible = !inside;

  npcs.forEach((n, i) => {
    npcMeshes[i].visible = !inside;
  });

  if (inside) {
    player.position.set(0, 0, 3.7);
    toast("歡迎回家！選擇家具模式可以擺設家具。");
  } else {
    player.position.set(0, 0, -7.8);
    toast("回到星芽島！");
  }
}

// 18. 房貸
function repay() {
  if (debt <= 0) {
    modal("🏡 房貸還清！", "<p>恭喜你，這間房子完全屬於你了！</p>");
    return;
  }

  if (coins < 10) {
    toast("星幣不足：需要 10 枚星幣還款。");
    return;
  }

  coins -= 10;
  debt = Math.max(0, debt - 10);

  updateStats();
  toast("已償還 10 點房貸！");
}

// 19. 家具模式
function toggleFurniture() {
  if (!inside) {
    toast("請先進入自己的房子，再使用家具模式。");
    return;
  }

  furnitureMode = !furnitureMode;
  furnitureDragging = false;
  dragging = false;
  clearFurnitureSelection();

  toast(
    furnitureMode
      ? "家具模式：按住家具拖曳即可自由擺放，點空白處可取消選取。"
      : "已離開家具模式。"
  );
}

// 20. 採集物品
const worldObjects = new THREE.Group();
scene.add(worldObjects);

const pickups = [];

[
  ["🐟", -10, 3, "魚"],
  ["🦋", 11, 4, "昆蟲"],
  ["🦴", -8, 11, "化石"],
  ["🪵", 12, 11, "木材"],
  ["🐚", -15, 4, "貝殼"]
].forEach(([emoji, x, z, label], i) => {
  const group = new THREE.Group();

  group.position.set(x, 0.5, z);
  worldObjects.add(group);

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 16, 12),
    [
      mat(0x6dc5d4),
      mat(0xf2c76d),
      mat(0xe8d9c1),
      mat(0x9a6848),
      mat(0xf2e2cf)
    ][i]
  );

  group.add(orb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.04, 8, 24),
    M.gold
  );

  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.25;
  group.add(ring);

  pickups.push({
    x,
    z,
    label,
    mesh: group,
    taken: false
  });
});

// 21. 玩家控制及鏡頭
const player = {
  position: new THREE.Vector3(0, 0, 5),
  rotation: 0
};

const houseBounds = [
  { x: 0, z: -12, scale: 1.15 },
  { x: 15, z: -8, scale: 0.8 }
];

function isHouseBlocked(x, z) {
  const radius = 0.42;

  return houseBounds.some(h => {
    const halfW = 2.5 * h.scale;
    const halfD = 2.0 * h.scale;
    const dx = x - h.x;
    const dz = z - h.z;
    const doorHalf = 0.72 * h.scale;

    const withinX = Math.abs(dx) < halfW + radius;
    const withinZ = Math.abs(dz) < halfD + radius;

    if (!withinX || !withinZ) return false;

    const nearSide = Math.abs(Math.abs(dx) - halfW) < radius;
    if (nearSide && Math.abs(dz) < halfD) return true;

    const nearBack = Math.abs(dz + halfD) < radius;
    if (nearBack && Math.abs(dx) < halfW) return true;

    const nearFront = Math.abs(dz - halfD) < radius;
    if (nearFront && Math.abs(dx) < halfW && Math.abs(dx) > doorHalf) return true;

    const insideFootprint =
      Math.abs(dx) < halfW - radius &&
      Math.abs(dz) < halfD - radius;

    return insideFootprint;
  });
}

const keys = {};

let yaw = 0;
let zoom = 7;
let dragging = false;
let lastX = 0;

// 家具拖曳系統
const furnitureRaycaster = new THREE.Raycaster();
const furniturePointer = new THREE.Vector2();

const furnitureDragPlane = new THREE.Plane(
  new THREE.Vector3(0, 1, 0),
  -0.3
);

const furnitureHitPoint = new THREE.Vector3();

let selectedFurniture = null;
let furnitureDragging = false;

const furnitureDragOffset = new THREE.Vector3();
const furnitureTargetPosition = new THREE.Vector3();

let furnitureOutline = null;

addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;

  if (e.key.toLowerCase() === "e") interact();
  if (e.key.toLowerCase() === "h") hint();

  if (e.key === "Escape") {
    $("#modal").classList.add("hidden");
  }
});

addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

function setFurniturePointer(e) {
  const rect = renderer.domElement.getBoundingClientRect();

  furniturePointer.x =
    ((e.clientX - rect.left) / rect.width) * 2 - 1;

  furniturePointer.y =
    -((e.clientY - rect.top) / rect.height) * 2 + 1;

  furnitureRaycaster.setFromCamera(furniturePointer, camera);
}

function findFurnitureRoot(object) {
  let current = object;

  while (current && current.parent !== interior) {
    current = current.parent;
  }

  return current && furniture.includes(current)
    ? current
    : null;
}

function clearFurnitureSelection() {
  if (furnitureOutline) {
    scene.remove(furnitureOutline);

    furnitureOutline.geometry.dispose();
    furnitureOutline.material.dispose();

    furnitureOutline = null;
  }

  selectedFurniture = null;
}

renderer.domElement.style.touchAction = "none";

renderer.domElement.addEventListener("pointerdown", e => {
  if (inside && furnitureMode) {
    setFurniturePointer(e);

    const hits = furnitureRaycaster.intersectObjects(
      furniture,
      true
    );

    const root = hits.length
      ? findFurnitureRoot(hits[0].object)
      : null;

    if (root) {
      clearFurnitureSelection();

      selectedFurniture = root;

      furnitureOutline = new THREE.BoxHelper(
        root,
        0xffd36b
      );

      furnitureOutline.material.depthTest = false;
      furnitureOutline.material.transparent = true;
      furnitureOutline.material.opacity = 0.95;

      scene.add(furnitureOutline);

      if (
        furnitureRaycaster.ray.intersectPlane(
          furnitureDragPlane,
          furnitureHitPoint
        )
      ) {
        furnitureDragOffset.copy(root.position).sub(furnitureHitPoint);
        furnitureTargetPosition.copy(root.position);
        furnitureDragging = true;

        renderer.domElement.setPointerCapture(e.pointerId);
      }

      e.preventDefault();
    } else {
      clearFurnitureSelection();
    }

    dragging = false;
    return;
  }

  dragging = true;
  lastX = e.clientX;

  renderer.domElement.setPointerCapture(e.pointerId);
});

renderer.domElement.addEventListener("pointerup", () => {
  dragging = false;
  furnitureDragging = false;
});

renderer.domElement.addEventListener("pointercancel", () => {
  dragging = false;
  furnitureDragging = false;
});

renderer.domElement.addEventListener("pointermove", e => {
  if (furnitureDragging && selectedFurniture) {
    setFurniturePointer(e);

    if (
      furnitureRaycaster.ray.intersectPlane(
        furnitureDragPlane,
        furnitureHitPoint
      )
    ) {
      furnitureTargetPosition.x = THREE.MathUtils.clamp(
        furnitureHitPoint.x + furnitureDragOffset.x,
        -4.8,
        4.8
      );

      furnitureTargetPosition.z = THREE.MathUtils.clamp(
        furnitureHitPoint.z + furnitureDragOffset.z,
        -3.8,
        3.8
      );
    }

    e.preventDefault();
    return;
  }

  if (!dragging) return;

  const dx = e.clientX - lastX;

  yaw -= dx * 0.006;
  lastX = e.clientX;
});

// 滾輪縮放
renderer.domElement.addEventListener("wheel", e => {
  zoom = THREE.MathUtils.clamp(
    zoom + e.deltaY * 0.008,
    4,
    11
  );
});

// 手機觸控方向鍵
document.querySelectorAll("[data-key]").forEach(button => {
  const key = button.dataset.key;

  button.addEventListener("pointerdown", () => {
    keys[key] = true;
  });

  ["pointerup", "pointerleave", "pointercancel"].forEach(event => {
    button.addEventListener(event, () => {
      keys[key] = false;
    });
  });
});

// 22. UI 按鈕
$("#talkBtn").onclick = interact;
$("#hintBtn").onclick = hint;
$("#houseBtn").onclick = enterHouse;
$("#decorateBtn").onclick = toggleFurniture;
$("#repayBtn").onclick = repay;

$("#customBtn").onclick = () => {
  $("#customPanel").classList.remove("hidden");
};

document.querySelectorAll(".closeModal").forEach(button => {
  button.onclick = () => {
    $("#customPanel").classList.add("hidden");
  };
});

// 23. 捏角色
$("#saveAvatar").onclick = () => {
  avatarConfig = {
    name: $("#avatarName").value || "星芽",
    hair: $("#hairColor").value,
    eyes: $("#eyeColor").value,
    skin: $("#skinColor").value,
    cloth: $("#clothColor").value,
    style: $("#hairStyle").value
  };

  makeAvatar();

  $("#customPanel").classList.add("hidden");
  toast("角色外觀已更新！");
};

// 24. 家具模式
// 家具模式現在是直接點選並平滑拖曳。

// 25. 真實時間及日夜
function updateClock() {
  const date = new Date();

  $("#clock").textContent =
    "🕒 " + date.toLocaleTimeString("zh-TW", {
      hour: "2-digit",
      minute: "2-digit"
    });

  const hour = date.getHours();
  const day = hour >= 6 && hour < 18;

  scene.background.set(
    day ? 0x9bd6e8 : 0x263d60
  );

  scene.fog.color.copy(scene.background);
  sun.intensity = day ? 2.2 : 0.35;

  const seasons = [
    "冬", "冬", "春", "春",
    "夏", "夏", "夏", "秋",
    "秋", "秋", "冬", "冬"
  ];

  $("#weatherLabel").textContent =
    day
      ? "☀️ " + seasons[date.getMonth()] + "季"
      : "🌙 星芽島夜晚";
}

// 26. 遊戲動畫及鏡頭跟隨
const clock = new THREE.Clock();

let walkTime = 0;

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);

  // 家具平滑移動
  if (furnitureDragging && selectedFurniture) {
    const smooth = 1 - Math.exp(-24 * dt);

    selectedFurniture.position.x = THREE.MathUtils.lerp(
      selectedFurniture.position.x,
      furnitureTargetPosition.x,
      smooth
    );

    selectedFurniture.position.z = THREE.MathUtils.lerp(
      selectedFurniture.position.z,
      furnitureTargetPosition.z,
      smooth
    );

    if (furnitureOutline) {
      furnitureOutline.update();
    }
  }

  const blocked =
    !$("#modal").classList.contains("hidden") ||
    !$("#customPanel").classList.contains("hidden");

  if (!blocked) {
    let forward = 0;
    let side = 0;

    if (keys.w || keys.arrowup) forward++;
    if (keys.s || keys.arrowdown) forward--;

    if (keys.a || keys.arrowleft) side--;
    if (keys.d || keys.arrowright) side++;

    const moving = Math.abs(forward) + Math.abs(side) > 0;

    if (moving) {
      const direction = new THREE.Vector3(
        side, 0, -forward
      );

      direction.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        yaw
      );

      direction.normalize();

      const step = dt * 5;

      const nextX = THREE.MathUtils.clamp(
        player.position.x + direction.x * step,
        -24,
        24
      );

      const nextZ = THREE.MathUtils.clamp(
        player.position.z + direction.z * step,
        -22,
        22
      );

      if (!isHouseBlocked(nextX, player.position.z)) {
        player.position.x = nextX;
      }

      if (!isHouseBlocked(player.position.x, nextZ)) {
        player.position.z = nextZ;
      }

      avatar.rotation.y = Math.atan2(
        direction.x,
        direction.z
      );

      walkTime += dt * 10;

      avatar.position.y =
        Math.abs(Math.sin(walkTime)) * 0.07;
    } else {
      avatar.position.y = 0;
    }

    avatar.position.x = player.position.x;
    avatar.position.z = player.position.z;
  }

  // NPC 待機動畫
  npcMeshes.forEach((npc, i) => {
    npc.position.y =
      0.04 + Math.sin(performance.now() * 0.0015 + i) * 0.035;

    npc.rotation.y =
      Math.sin(performance.now() * 0.0005 + i) * 0.12;
  });

  // 越肩式跟隨鏡頭
  const behind = new THREE.Vector3(
    Math.sin(yaw) * zoom,
    4.1,
    Math.cos(yaw) * zoom
  );

  const target = player.position.clone().add(
    new THREE.Vector3(0, 1.35, 0)
  );

  const desired = target.clone().add(behind);

  camera.position.lerp(desired, 0.12);

  camera.lookAt(
    target.clone().add(new THREE.Vector3(0, 0.2, -2))
  );

  updateClock();

  renderer.render(scene, camera);
}

animate();

// 27. 畫面大小自動調整
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(innerWidth, innerHeight);
});
