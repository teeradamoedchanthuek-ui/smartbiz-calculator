
const questions = [
    {
        question: "ต้นทุนหมายถึงอะไร?",
        answers: [
            "เงินที่ใช้ในการผลิตสินค้า",
            "เงินที่ได้รับจากการขาย",
            "กำไรจากการขาย",
            "จำนวนสินค้าที่ขายได้"
        ],
        correct: 0
    },
    {
        question: "รายได้ของธุรกิจมาจากอะไร?",
        answers: [
            "การซื้อสินค้า",
            "การขายสินค้า",
            "ค่าใช้จ่าย",
            "ต้นทุนการผลิต"
        ],
        correct: 1
    },
    {
        question: "กำไรคำนวณจากสูตรใด?",
        answers: [
            "ต้นทุน + รายได้",
            "รายได้ - ต้นทุน",
            "ต้นทุน - รายได้",
            "ราคาขาย × ต้นทุน"
        ],
        correct: 1
    },
    {
        question: "ต้นทุนคงที่หมายถึงอะไร?",
        answers: [
            "ต้นทุนที่เปลี่ยนตามจำนวนสินค้า",
            "ต้นทุนที่ไม่เปลี่ยนตามจำนวนการผลิต",
            "รายได้จากการขาย",
            "กำไรสุทธิ"
        ],
        correct: 1
    },
    {
        question: "จุดคุ้มทุนหมายถึงอะไร?",
        answers: [
            "ขายสินค้าแล้วขาดทุน",
            "ขายสินค้าแล้วได้กำไรมากที่สุด",
            "รายได้เท่ากับต้นทุน",
            "ไม่มีต้นทุนในการผลิต"
        ],
        correct: 2
    }
];

// ------------------------------------
// ตัวแปรระบบ
// ------------------------------------

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let studentName = "";
let preTestScore = null;
let postTestScore = null;
let quizMode = "pre";

// ------------------------------------
// เปลี่ยนหน้า
// ------------------------------------

function hideAllPages() {
    const pages = [
        "loginBox",
        "quizBox",
        "homeBox",
        "calculatorBox",
        "contentBox"
    ];

    pages.forEach(id => {
        document.getElementById(id).style.display = "none";
    });
}

function goHome() {
    hideAllPages();
    document.getElementById("homeBox").style.display = "block";

    document.getElementById("welcomeName").textContent =
        `ยินดีต้อนรับคุณ ${studentName} เลือกเมนูที่ต้องการใช้งานได้เลย`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// ------------------------------------
// เริ่มต้นใช้งาน
// ------------------------------------

function startApp() {
    const first = document.getElementById("firstName").value.trim();
    const last = document.getElementById("lastName").value.trim();

    if (!first || !last) {
        alert("กรุณากรอกชื่อและนามสกุล");
        return;
    }

    studentName = `${first} ${last}`;
    startQuiz("pre");
}

// ------------------------------------
// แบบทดสอบก่อนเรียนและหลังเรียน
// ------------------------------------

function startQuiz(mode = "pre") {
    quizMode = mode;
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;

    hideAllPages();

    document.getElementById("quizBox").style.display = "block";

    document.getElementById("quizTitle").textContent =
        mode === "pre" ? "📝 แบบทดสอบก่อนเรียน" : "📝 แบบทดสอบหลังเรียน";

    document.getElementById("quizSpeech").textContent =
        mode === "pre" ? "มาลองวัดความรู้ก่อนเรียนกัน!" : "มาทดสอบความเข้าใจหลังเรียนกัน!";

    document.getElementById("nextButton").style.display = "block";
    document.getElementById("nextButton").textContent = "ข้อถัดไป";

    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `ข้อที่ ${currentQuestion + 1} จาก ${questions.length}`;

    document.getElementById("questionText").textContent = q.question;

    document.getElementById("quizProgress").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    const options = document.getElementById("answerOptions");
    options.innerHTML = "";

    selectedAnswer = null;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = `${index + 1}. ${answer}`;
        button.className = "option-button";

        button.onclick = () => {
            selectedAnswer = index;

            document.querySelectorAll(".option-button").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
        };

        options.appendChild(button);
    });

    document.getElementById("quizMessage").textContent = "";

    document.getElementById("nextButton").textContent =
        currentQuestion === questions.length - 1 ? "ส่งคำตอบ ✨" : "ข้อถัดไป";
}

function nextQuestion() {
    if (selectedAnswer === null) {
        alert("กรุณาเลือกคำตอบก่อน");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    if (quizMode === "pre") {
        preTestScore = score;
    } else {
        postTestScore = score;
    }

    document.getElementById("questionNumber").textContent =
        "ทำแบบทดสอบเสร็จแล้ว 🎉";

    document.getElementById("questionText").textContent =
        `คุณได้ ${score} คะแนน จาก ${questions.length} คะแนน`;

    document.getElementById("quizSpeech").textContent =
        score >= 4 ? "เก่งมากเลย! 🌟" : "เยี่ยมเลย! มาฝึกฝนกันต่อ 💙";

    document.getElementById("answerOptions").innerHTML = `
        <div class="result-panel">
            <h3>สรุปคะแนน</h3>
            <p>ชื่อผู้ทำแบบทดสอบ: ${escapeHTML(studentName)}</p>
            <p>คะแนนที่ได้: ${score}/${questions.length} คะแนน</p>
        </div>
    `;

    document.getElementById("quizProgress").style.width = "100%";
    document.getElementById("nextButton").style.display = "none";
    document.getElementById("quizMessage").textContent =
        quizMode === "pre"
            ? "แบบทดสอบก่อนเรียนเสร็จแล้ว ไปเรียนรู้กันต่อ!"
            : "แบบทดสอบหลังเรียนเสร็จแล้ว ดูผลคะแนนได้ที่หน้าหลัก!";
}

// ------------------------------------
// เมนูต่าง ๆ
// ------------------------------------

function openMenu(menu) {
    if (menu === "quiz") {
        startQuiz("post");
        return;
    }

    hideAllPages();

    if (menu === "calculator") {
        document.getElementById("calculatorBox").style.display = "block";
        document.getElementById("calculationResult").style.display = "none";
        return;
    }

    document.getElementById("contentBox").style.display = "block";

    const title = document.getElementById("contentTitle");
    const description = document.getElementById("contentDescription");
    const mascot = document.getElementById("contentMascot");
    const speech = document.getElementById("contentSpeech");

    if (menu === "example") {
        mascot.textContent = "🦊";
        speech.textContent = "มาดูตัวอย่างการคำนวณกัน!";
        title.textContent = "📖 ตัวอย่างการคำนวณธุรกิจ";

        description.innerHTML = `
            <div class="example-intro">
                <h3>ข้อมูลสำหรับตัวอย่าง</h3>
                <p>ต้นทุนคงที่ 500 บาท</p>
                <p>ต้นทุนผันแปรต่อชิ้น 20 บาท</p>
                <p>ราคาขายต่อชิ้น 50 บาท</p>
                <p>จำนวนสินค้าที่ขาย 30 ชิ้น</p>
            </div>

            <div class="example-grid">
                <div class="step-card">
                    <h3>ขั้นตอนที่ 1 · ต้นทุนรวม</h3>
                    <div class="formula">
                        ต้นทุนรวม = ต้นทุนคงที่ + (ต้นทุนผันแปร × จำนวนสินค้า)<br>
                        = 500 + (20 × 30)<br>
                        = <strong>1,100 บาท</strong>
                    </div>
                </div>

                <div class="step-card">
                    <h3>ขั้นตอนที่ 2 · รายได้รวม</h3>
                    <div class="formula">
                        รายได้รวม = ราคาขาย × จำนวนสินค้า<br>
                        = 50 × 30<br>
                        = <strong>1,500 บาท</strong>
                    </div>
                </div>

                <div class="step-card">
                    <h3>ขั้นตอนที่ 3 · กำไรหรือขาดทุน</h3>
                    <div class="formula">
                        ผลต่าง = รายได้รวม - ต้นทุนรวม<br>
                        = 1,500 - 1,100<br>
                        = <strong>กำไร 400 บาท</strong>
                    </div>
                </div>

                <div class="step-card">
                    <h3>ขั้นตอนที่ 4 · จุดคุ้มทุน</h3>
                    <div class="formula">
                        จุดคุ้มทุน = ต้นทุนคงที่ ÷ (ราคาขาย - ต้นทุนผันแปร)<br>
                        = 500 ÷ (50 - 20)<br>
                        = 16.67 หรือประมาณ <strong>17 ชิ้น</strong>
                    </div>
                </div>
            </div>

            <div class="example-summary">
                <h3>🎉 สรุปผลตัวอย่าง</h3>
                <p>ต้นทุนรวม 1,100 บาท</p>
                <p>รายได้รวม 1,500 บาท</p>
                <p>กำไร 400 บาท</p>
                <p>จุดคุ้มทุน 17 ชิ้น</p>
            </div>
        `;
    }

    if (menu === "result") {
        mascot.textContent = "🐻";
        speech.textContent = "มาดูพัฒนาการของตัวเองกัน!";
        title.textContent = "📊 ผลคะแนนและพัฒนาการ";

        if (preTestScore === null || postTestScore === null) {
            description.innerHTML = `
                <div class="example-summary">
                    <h3>ยังมีคะแนนไม่ครบ</h3>
                    <p>กรุณาทำแบบทดสอบก่อนเรียนและหลังเรียนให้เสร็จก่อน</p>
                    <p>คะแนนก่อนเรียน: ${preTestScore === null ? "-" : preTestScore + "/5"}</p>
                    <p>คะแนนหลังเรียน: ${postTestScore === null ? "-" : postTestScore + "/5"}</p>
                </div>
            `;
            return;
        }

        const difference = postTestScore - preTestScore;
        let changeText = "";
        let changeClass = "";

        if (preTestScore === 0) {
            changeText = "ไม่สามารถคำนวณร้อยละการเปลี่ยนแปลงได้ เนื่องจากคะแนนก่อนเรียนเป็น 0";
        } else {
            const percentageChange = (difference / preTestScore) * 100;

            if (percentageChange > 0) {
                changeText = `เพิ่มขึ้น ${percentageChange.toFixed(0)}%`;
                changeClass = "positive";
            } else if (percentageChange < 0) {
                changeText = `ลดลง ${Math.abs(percentageChange).toFixed(0)}%`;
                changeClass = "negative";
            } else {
                changeText = "คะแนนเท่าเดิม (0%)";
            }
        }

        let summaryText = "";

        if (difference > 0) {
            summaryText = `คะแนนหลังเรียนเพิ่มขึ้น ${difference} คะแนน`;
        } else if (difference < 0) {
            summaryText = `คะแนนหลังเรียนลดลง ${Math.abs(difference)} คะแนน`;
        } else {
            summaryText = "คะแนนก่อนเรียนและหลังเรียนเท่ากัน";
        }

        description.innerHTML = `
            <div class="example-summary">
                <h3>ผลการเรียนรู้ของ ${escapeHTML(studentName)}</h3>
                <p>คะแนนก่อนเรียน: <strong>${preTestScore}/5 คะแนน</strong></p>
                <p>คะแนนหลังเรียน: <strong>${postTestScore}/5 คะแนน</strong></p>
                <p>${summaryText}</p>
            </div>

            <div class="score-comparison">
                <h3>📊 กราฟเปรียบเทียบคะแนน</h3>

                <div class="score-row">
                    <div class="score-row-label">
                        <span>ก่อนเรียน</span>
                        <span>${preTestScore}/5 คะแนน</span>
                    </div>
                    <div class="score-track">
                        <div class="score-bar pre-bar"
                             style="width:${preTestScore / 5 * 100}%"></div>
                    </div>
                </div>

                <div class="score-row">
                    <div class="score-row-label">
                        <span>หลังเรียน</span>
                        <span>${postTestScore}/5 คะแนน</span>
                    </div>
                    <div class="score-track">
                        <div class="score-bar post-bar"
                             style="width:${postTestScore / 5 * 100}%"></div>
                    </div>
                </div>
            </div>

            <div class="change-result ${changeClass}">
                <h3>ร้อยละการเปลี่ยนแปลง</h3>
                <strong>${changeText}</strong>
                <p>${summaryText}</p>
            </div>
        `;
    }
}

// ------------------------------------
// เครื่องคำนวณธุรกิจ
// ------------------------------------

function calculateBusiness() {
    const fixedInput = document.getElementById("fixedCost").value.trim();
    const variableInput = document.getElementById("variableCost").value.trim();
    const priceInput = document.getElementById("salePrice").value.trim();
    const quantityInput = document.getElementById("quantity").value.trim();

    if ([fixedInput, variableInput, priceInput, quantityInput].some(v => v === "")) {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        return;
    }

    const fixed = Number(fixedInput);
    const variable = Number(variableInput);
    const price = Number(priceInput);
    const quantity = Number(quantityInput);

    if ([fixed, variable, price, quantity].some(n => !Number.isFinite(n) || n < 0)) {
        alert("กรุณากรอกตัวเลขที่ถูกต้องและไม่ติดลบ");
        return;
    }

    if (!Number.isInteger(quantity)) {
        alert("จำนวนสินค้าต้องเป็นจำนวนเต็ม");
        return;
    }

    const totalCost = fixed + (variable * quantity);
    const revenue = price * quantity;
    const difference = revenue - totalCost;

    const money = value =>
        value.toLocaleString("th-TH", {
            maximumFractionDigits: 2
        });

    document.getElementById("totalCost").textContent =
        `ต้นทุนรวม: ${money(totalCost)} บาท`;

    document.getElementById("totalRevenue").textContent =
        `รายได้รวม: ${money(revenue)} บาท`;

    const profitElement = document.getElementById("profit");
    profitElement.className = "profit-result";

    if (difference > 0) {
        profitElement.textContent = `🎉 กำไร: ${money(difference)} บาท`;
        profitElement.classList.add("profit-positive");
    } else if (difference < 0) {
        profitElement.textContent = `📉 ขาดทุน: ${money(Math.abs(difference))} บาท`;
        profitElement.classList.add("profit-negative");
    } else {
        profitElement.textContent = "⚖️ เท่าทุน: 0 บาท";
        profitElement.classList.add("profit-even");
    }

    const breakEvenElement = document.getElementById("breakEven");
    const contribution = price - variable;

    if (contribution > 0) {
        const breakEven = Math.ceil(fixed / contribution);

        breakEvenElement.textContent =
            `จุดคุ้มทุน: ${breakEven.toLocaleString("th-TH")} ชิ้น`;
    } else {
        breakEvenElement.textContent =
            "จุดคุ้มทุน: ไม่สามารถถึงจุดคุ้มทุนได้ เพราะราคาขายไม่สูงกว่าต้นทุนผันแปร";
    }

    const advice = document.getElementById("businessAdvice");

    if (difference > 0) {
        advice.textContent = "ยอดขายสูงกว่าต้นทุน ธุรกิจมีกำไร 🎉";
    } else if (difference < 0) {
        advice.textContent = "ต้นทุนสูงกว่ารายได้ ควรทบทวนราคาขายหรือค่าใช้จ่าย 📌";
    } else {
        advice.textContent = "รายได้เท่ากับต้นทุน ธุรกิจอยู่ในจุดคุ้มทุน ⚖️";
    }

    document.getElementById("calculationResult").style.display = "block";
}

function clearCalculator() {
    ["fixedCost", "variableCost", "salePrice", "quantity"].forEach(id => {
        document.getElementById(id).value = "";
    });

    document.getElementById("calculationResult").style.display = "none";
}

// ------------------------------------
// เพลงบรรเลงต้นฉบับ สร้างด้วย Web Audio
// ------------------------------------

let audioContext = null;
let masterGain = null;
let musicTimer = null;
let musicPlaying = false;
let musicVolume = 0.25;
let noteIndex = 0;

const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 783.99, 698.46,
    523.25, 587.33, 659.25, 587.33,
    493.88, 587.33, 659.25, 523.25
];

function playNote(frequency) {
    if (!audioContext || !masterGain || !musicPlaying) return;

    const oscillator = audioContext.createOscillator();
    const noteGain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    noteGain.gain.setValueAtTime(0, audioContext.currentTime);
    noteGain.gain.linearRampToValueAtTime(0.16, audioContext.currentTime + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.30);

    oscillator.connect(noteGain);
    noteGain.connect(masterGain);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.32);
}

function playNextNote() {
    if (!musicPlaying) return;

    playNote(melody[noteIndex]);
    noteIndex = (noteIndex + 1) % melody.length;

    musicTimer = setTimeout(playNextNote, 340);
}

async function toggleMusic() {
    const button = document.getElementById("musicButton");

    if (!musicPlaying) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            alert("เบราว์เซอร์นี้ไม่รองรับระบบเสียง");
            return;
        }

        if (!audioContext) {
            audioContext = new AudioContextClass();
            masterGain = audioContext.createGain();
            masterGain.gain.value = musicVolume;
            masterGain.connect(audioContext.destination);
        }

        await audioContext.resume();

        musicPlaying = true;
        noteIndex = 0;
        button.textContent = "🔇 ปิดเพลง";
        playNextNote();
    } else {
        musicPlaying = false;
        clearTimeout(musicTimer);
        button.textContent = "🎵 เปิดเพลง";
    }
}

function changeVolume(value) {
    musicVolume = Number(value) / 100;

    if (masterGain && audioContext) {
        masterGain.gain.setTargetAtTime(
            musicVolume,
            audioContext.currentTime,
            0.05
        );
    }
}
