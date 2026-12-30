
const sets = {
  pre: [
    {
      q: "ข้อใดเป็นตัวอย่างของต้นทุนคงที่?",
      a: ["ค่าเช่าร้านรายเดือน", "วัตถุดิบที่ใช้ต่อชิ้น", "ถุงบรรจุสินค้าต่อชิ้น", "ค่าจัดส่งตามจำนวนออเดอร์"],
      c: 0,
      w: "ค่าเช่าร้านมักไม่เปลี่ยนตามจำนวนสินค้าที่ผลิตหรือขาย"
    },
    {
      q: "ต้นทุนผันแปรมีลักษณะอย่างไร?",
      a: ["เท่ากันทุกเดือนเสมอ", "เปลี่ยนแปลงตามจำนวนสินค้าที่ผลิต", "ไม่เกี่ยวข้องกับการผลิต", "เป็นรายรับจากการขาย"],
      c: 1,
      w: "ต้นทุนผันแปรเพิ่มหรือลดตามจำนวนสินค้าที่ผลิต"
    },
    {
      q: "สูตรต้นทุนรวมคือข้อใด?",
      a: ["ราคาขาย × จำนวนสินค้า", "รายรับรวม − ต้นทุนรวม", "ต้นทุนคงที่ + (ต้นทุนผันแปร × จำนวนสินค้า)", "ต้นทุนคงที่ ÷ ราคาขาย"],
      c: 2,
      w: "นำต้นทุนคงที่บวกกับต้นทุนผันแปรต่อชิ้นคูณจำนวนสินค้า"
    },
    {
      q: "รายรับรวมคำนวณได้อย่างไร?",
      a: ["ต้นทุนคงที่ + ต้นทุนผันแปร", "ราคาขายต่อชิ้น × จำนวนสินค้าที่ขายได้", "ต้นทุนรวม − กำไร", "กำไร ÷ จำนวนสินค้า"],
      c: 1,
      w: "รายรับรวมเท่ากับราคาขายต่อชิ้นคูณจำนวนที่ขายได้"
    },
    {
      q: "หากรายรับรวมมากกว่าต้นทุนรวม จะเกิดผลอย่างไร?",
      a: ["ขาดทุน", "เท่าทุน", "ไม่มีรายรับ", "กำไร"],
      c: 3,
      w: "เมื่อรายรับมากกว่าต้นทุน ส่วนต่างคือกำไร"
    }
  ],

  post: [
    {
      q: "ข้อใดเป็นตัวอย่างของต้นทุนผันแปร?",
      a: ["ค่าเช่าร้านรายเดือน", "ค่าวัตถุดิบที่ใช้ทำสินค้าแต่ละชิ้น", "ค่าประกันรายปี", "ค่าเช่าพื้นที่รายเดือน"],
      c: 1,
      w: "ค่าวัตถุดิบเพิ่มขึ้นเมื่อผลิตสินค้ามากขึ้น"
    },
    {
      q: "ร้านค้าผลิตสินค้าเพิ่มขึ้น โดยราคาวัตถุดิบต่อชิ้นเท่าเดิม ต้นทุนผันแปรรวมจะเป็นอย่างไร?",
      a: ["เพิ่มขึ้น", "ลดลงเสมอ", "คงที่เสมอ", "กลายเป็นต้นทุนคงที่"],
      c: 0,
      w: "เมื่อจำนวนสินค้าที่ผลิตเพิ่ม ต้นทุนผันแปรรวมก็เพิ่มตาม"
    },
    {
      q: "ผลิตสินค้า 10 ชิ้น มีต้นทุนคงที่ 300 บาท และต้นทุนผันแปร 20 บาทต่อชิ้น ต้นทุนรวมเท่าไร?",
      a: ["200 บาท", "320 บาท", "500 บาท", "600 บาท"],
      c: 2,
      w: "300 + (20 × 10) = 500 บาท"
    },
    {
      q: "ขายสินค้าได้ 12 ชิ้น ราคาชิ้นละ 40 บาท รายรับรวมเท่าไร?",
      a: ["120 บาท", "400 บาท", "480 บาท", "520 บาท"],
      c: 2,
      w: "40 × 12 = 480 บาท"
    },
    {
      q: "ต้นทุนคงที่ 400 บาท ราคาขาย 50 บาท และต้นทุนผันแปร 30 บาทต่อชิ้น ต้องขายอย่างน้อยกี่ชิ้นจึงถึงจุดคุ้มทุน?",
      a: ["10 ชิ้น", "15 ชิ้น", "20 ชิ้น", "25 ชิ้น"],
      c: 2,
      w: "400 ÷ (50 − 30) = 20 ชิ้น"
    }
  ]
};

const practice = [
  {
    q: "ต้นทุนคงที่ 200 บาท ต้นทุนผันแปร 10 บาทต่อชิ้น ผลิต 20 ชิ้น ต้นทุนรวมเท่าไร?",
    a: 400,
    unit: "บาท"
  },
  {
    q: "ขายสินค้า 15 ชิ้น ราคาชิ้นละ 30 บาท รายรับรวมเท่าไร?",
    a: 450,
    unit: "บาท"
  },
  {
    q: "รายรับรวม 900 บาท ต้นทุนรวม 650 บาท จะได้กำไรหรือขาดทุนเท่าไร? (ตอบเป็นจำนวนเงินบวก)",
    a: 250,
    unit: "บาท"
  },
  {
    q: "ต้นทุนคงที่ 300 บาท ราคาขาย 50 บาท ต้นทุนผันแปร 20 บาทต่อชิ้น ต้องขายกี่ชิ้นจึงคุ้มทุน?",
    a: 10,
    unit: "ชิ้น"
  },
  {
    q: "ต้นทุนคงที่ 500 บาท ต้นทุนผันแปร 15 บาทต่อชิ้น ขายชิ้นละ 40 บาท หากขายได้ 30 ชิ้น จะมีกำไรเท่าไร?",
    a: 250,
    unit: "บาท"
  }
];

let user = null;
let mode = "pre";
let idx = 0;
let answers = [];
let practiceIdx = 0;
let practiceAnswers = [];

let records = [];

try {
  records = JSON.parse(localStorage.getItem("smartbizRecords") || "[]");
  if (!Array.isArray(records)) records = [];
} catch (error) {
  records = [];
}

function show(id) {
  document.querySelectorAll("main section").forEach(section => {
    section.classList.add("hidden");
  });

  const page = document.getElementById(id);

  if (page) {
    page.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function startApp() {
  const name = document.getElementById("fullName").value.trim();
  const cls = document.getElementById("className").value.trim();
  const num = document.getElementById("number").value.trim();

  if (!name || !cls || !num) {
    alert("กรุณากรอกชื่อ-นามสกุล ชั้นเรียน และเลขที่ให้ครบ");
    return;
  }

  user = { name, cls, num };

  localStorage.setItem("smartbizProfile", JSON.stringify(user));

  show("preIntro");
}

function beginQuiz(m) {
  mode = m;
  idx = 0;
  answers = Array(5).fill(null);

  document.getElementById("quizLabel").textContent =
    m === "pre" ? "แบบทดสอบก่อนเรียน" : "แบบทดสอบหลังเรียน";

  show("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = sets[mode][idx];

  document.getElementById("qCount").textContent =
    `ข้อที่ ${idx + 1} / 5`;

  document.getElementById("bar").style.width =
    ((idx + 1) * 20) + "%";

  document.getElementById("question").textContent = q.q;

  document.getElementById("choices").innerHTML = q.a.map((answer, i) => `
    <label class="choice ${answers[idx] === i ? "selected" : ""}">
      <input
        type="radio"
        name="answer"
        value="${i}"
        ${answers[idx] === i ? "checked" : ""}
      >
      ${answer}
    </label>
  `).join("");

  document.getElementById("prevBtn").classList.toggle("hidden", idx === 0);

  document.getElementById("nextBtn").textContent =
    idx === 4 ? "ส่งคำตอบ ✓" : "ถัดไป ➜";
}

function saveCurrent() {
  const selected = document.querySelector('input[name="answer"]:checked');

  if (selected) {
    answers[idx] = Number(selected.value);
  }
}

function prevQuestion() {
  saveCurrent();

  if (idx > 0) {
    idx--;
    renderQuestion();
  }
}

function nextQuestion() {
  saveCurrent();

  if (answers[idx] === null) {
    alert("กรุณาเลือกคำตอบก่อน");
    return;
  }

  if (idx < 4) {
    idx++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const qs = sets[mode];

  const score = answers.reduce((total, answer, i) => {
    return total + (answer === qs[i].c ? 1 : 0);
  }, 0);

  const key = user.name + "|" + user.cls + "|" + user.num;

  let rec = records.find(item => item.key === key);

  if (!rec) {
    rec = {
      key,
      name: user.name,
      cls: user.cls,
      num: user.num,
      pre: null,
      post: null
    };

    records.push(rec);
  }

  rec[mode] = score;

  saveRecords();

  document.getElementById("resultTitle").textContent =
    mode === "pre" ? "ผลแบบทดสอบก่อนเรียน" : "ผลแบบทดสอบหลังเรียน";

  document.getElementById("resultScore").textContent =
    score + " / 5 คะแนน";

  document.getElementById("resultMessage").textContent =
    score >= 4
      ? "ทำได้ดีมาก!"
      : score >= 3
        ? "ทำได้ดี ลองทบทวนข้อที่ยังไม่ถูกนะ"
        : "ลองอ่านเฉลยและเรียนรู้ต่อได้เลย";

  document.getElementById("answerReview").innerHTML =
    qs.map((q, i) => `
      <div class="formula">
        <b>ข้อ ${i + 1}. ${q.q}</b>
        <div class="answer-key">ข้อที่ถูกต้อง: ${q.a[q.c]}</div>
        <p class="small answer-explain">💡 ${q.w}</p>
      </div>
    `).join("");

  document.getElementById("resultContinue").textContent =
    mode === "pre" ? "เข้าสู่เมนูการเรียนรู้" : "ดูผลเปรียบเทียบ";

  show("quizResult");
}

function continueAfterQuiz() {
  if (mode === "pre") {
    document.getElementById("welcome").textContent =
      `${user.name} · ${user.cls} · เลขที่ ${user.num}`;

    show("menu");
  } else {
    renderCompare();
  }
}

function goHome() {
  if (user) {
    document.getElementById("welcome").textContent =
      `${user.name} · ${user.cls} · เลขที่ ${user.num}`;

    show("menu");
  } else {
    show("login");
  }
}

function renderCompare() {
  const key = user.name + "|" + user.cls + "|" + user.num;
  const rec = records.find(item => item.key === key);

  const pre = rec?.pre;
  const post = rec?.post;

  document.getElementById("preScore").textContent =
    (pre ?? "-") + " / 5";

  document.getElementById("postScore").textContent =
    (post ?? "-") + " / 5";

  const diff =
    pre === null || pre === undefined ||
    post === null || post === undefined
      ? null
      : post - pre;

  document.getElementById("scoreDiff").textContent =
    diff === null ? "-" : (diff > 0 ? "+" : "") + diff + " คะแนน";

  document.getElementById("compareText").textContent =
    diff === null
      ? "ยังไม่มีคะแนนครบทั้งสองแบบทดสอบ"
      : diff > 0
        ? "คะแนนหลังเรียนเพิ่มขึ้น แสดงว่ามีความเข้าใจเนื้อหามากขึ้น"
        : diff === 0
          ? "คะแนนเท่าเดิม ลองทบทวนเนื้อหาเพิ่มเติมนะ"
          : "คะแนนหลังเรียนลดลง ลองทบทวนเนื้อหาอีกครั้งนะ";

  show("compare");
}

function calculate() {
  const ids = ["fixed", "variable", "price", "quantity"];

  const values = ids.map(id =>
    document.getElementById(id).value.trim()
  );

  if (values.some(value => value === "")) {
    alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
    return;
  }

  const [fixed, variable, price, quantity] = values.map(Number);

  if ([fixed, variable, price, quantity].some(value =>
    !Number.isFinite(value) || value < 0
  )) {
    alert("กรุณากรอกจำนวนตั้งแต่ 0 ขึ้นไป");
    return;
  }

  if (price <= variable) {
    alert("ราคาขายต้องมากกว่าต้นทุนผันแปรต่อชิ้น");
    return;
  }

  const cost = fixed + variable * quantity;
  const revenue = price * quantity;
  const profit = revenue - cost;
  const breakEven = Math.ceil(fixed / (price - variable));

  const result = document.getElementById("calcResult");

  result.classList.remove("hidden");

  result.innerHTML = `
    <div class="calc-result-card">
      <h3 class="center">สรุปผลการคำนวณ ✨</h3>

      <div class="grid2">
        <div class="stat">
          🧾 ต้นทุนรวม
          <strong>${cost.toLocaleString("th-TH")} บาท</strong>
        </div>

        <div class="stat">
          💰 รายรับรวม
          <strong>${revenue.toLocaleString("th-TH")} บาท</strong>
        </div>

        <div class="stat ${profit >= 0 ? "green" : ""}">
          ${profit >= 0 ? "🌱 กำไร" : "🍊 ขาดทุน"}
          <strong>${Math.abs(profit).toLocaleString("th-TH")} บาท</strong>
        </div>

        <div class="stat">
          🎯 จุดคุ้มทุน
          <strong>${breakEven.toLocaleString("th-TH")} ชิ้น</strong>
        </div>
      </div>

      <div class="resultbox" style="margin-top:14px">
        <b>💡 คำแนะนำ</b>
        <p>
          ${profit >= 0
            ? `ขณะนี้มีกำไร ${profit.toLocaleString("th-TH")} บาท`
            : `ขณะนี้ขาดทุน ${Math.abs(profit).toLocaleString("th-TH")} บาท`
          }
          ควรขายสินค้าอย่างน้อย ${breakEven} ชิ้นจึงจะคุ้มทุน
          หากขายได้มากกว่านี้ก็จะเริ่มมีกำไร
          อย่าลืมวางแผนต้นทุนและราคาขายให้เหมาะสม
          เพื่อสร้างรายได้เสริมระหว่างเรียน 💙
        </p>
      </div>

      <div class="actions">
        <button class="btn secondary" onclick="clearCalc()">คำนวณใหม่</button>
      </div>
    </div>
  `;
}

function clearCalc() {
  ["fixed", "variable", "price", "quantity"].forEach(id => {
    document.getElementById(id).value = "";
  });

  document.getElementById("calcResult").classList.add("hidden");
}

function startPractice() {
  practiceIdx = 0;
  practiceAnswers = Array(5).fill("");

  document.getElementById("practiceNext").onclick =
    function () {
      practiceMove(1);
    };

  renderPractice();
}

function renderPractice() {
  const q = practice[practiceIdx];

  document.getElementById("practiceCount").textContent =
    `ข้อที่ ${practiceIdx + 1} / 5`;

  document.getElementById("practiceQuestion").textContent = q.q;

  document.getElementById("practiceAnswer").value =
    practiceAnswers[practiceIdx];

  document.getElementById("practicePrev").classList.toggle(
    "hidden",
    practiceIdx === 0
  );

  document.getElementById("practiceNext").textContent =
    practiceIdx === 4 ? "ตรวจคำตอบ" : "ถัดไป";

  document.getElementById("practiceResult").classList.add("hidden");
}

function practiceMove(direction) {
  const input = document.getElementById("practiceAnswer");

  practiceAnswers[practiceIdx] = input.value.trim();

  if (direction < 0) {
    practiceIdx--;
    renderPractice();
    return;
  }

  if (practiceIdx < 4) {
    practiceIdx++;
    renderPractice();
    return;
  }

  const score = practice.reduce((total, q, i) => {
    return total + (Number(practiceAnswers[i]) === q.a ? 1 : 0);
  }, 0);

  const result = document.getElementById("practiceResult");

  result.classList.remove("hidden");

  result.innerHTML = `
    <h3>ผลแบบฝึกหัด: ${score} / 5 คะแนน</h3>
    ${practice.map((q, i) => `
      <div class="formula">
        <b>ข้อ ${i + 1}</b>
        <div class="answer-key">
          ข้อที่ถูกต้อง: ${q.a} ${q.unit}
        </div>
        <p class="small answer-explain">
          ${Number(practiceAnswers[i]) === q.a
            ? "✅ ตอบถูกต้อง เก่งมาก!"
            : "💡 ลองทบทวนวิธีคำนวณจากคำตอบที่ถูกต้องนะ"
          }
        </p>
      </div>
    `).join("")}
  `;

  document.getElementById("practiceNext").textContent =
    "ทำแบบฝึกอีกครั้ง";

  document.getElementById("practiceNext").onclick = startPractice;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function renderTeacher() {
  document.getElementById("reportRows").innerHTML =
    records.map(record => `
      <tr>
        <td>${esc(record.name)}</td>
        <td>${esc(record.cls)}</td>
        <td>${esc(record.num)}</td>
        <td>${record.pre ?? "-"}</td>
        <td>${record.post ?? "-"}</td>
      </tr>
    `).join("") ||
    '<tr><td colspan="5">ยังไม่มีคะแนน</td></tr>';
}

function saveRecords() {
  localStorage.setItem("smartbizRecords", JSON.stringify(records));
}

// เพลงประกอบ: วางไฟล์เพลงชื่อ music.mp3 ไว้ในโฟลเดอร์เดียวกับ index.html
let musicAudio = null;
let musicOn = false;

function initMusic() {
  musicAudio = new Audio("music.mp3");
  musicAudio.loop = true;
  musicAudio.preload = "auto";
  musicAudio.volume = 0.34;

  const button = document.getElementById("musicToggle");

  button.textContent = "🎵 เปิดเพลง";
  button.setAttribute("aria-pressed", "false");
}

async function toggleMusic() {
  const button = document.getElementById("musicToggle");

  if (!musicAudio) {
    initMusic();
  }

  if (!musicOn) {
    try {
      await musicAudio.play();

      musicOn = true;
      button.textContent = "🔊 ปิดเพลง";
      button.setAttribute("aria-pressed", "true");
    } catch (error) {
      alert("ยังเปิดเพลงไม่ได้ กรุณาตรวจสอบไฟล์ music.mp3");
    }
  } else {
    musicAudio.pause();
    musicAudio.currentTime = 0;

    musicOn = false;
    button.textContent = "🎵 เปิดเพลง";
    button.setAttribute("aria-pressed", "false");
  }
}

(function init() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("smartbizProfile") || "null"
    );

    if (profile) {
      user = profile;

      document.getElementById("fullName").value = profile.name || "";
      document.getElementById("className").value = profile.cls || "";
      document.getElementById("number").value = profile.num || "";
    }
  } catch (error) {
    user = null;
  }

  const params = new URLSearchParams(location.search);

  if (params.get("teacher") === "1") {
    show("teacher");
    renderTeacher();
  }

  initMusic();
})();
