const music = document.getElementById("bgMusic");
const questions = [
{
question:"💗 Chip thích màu gì nhất?",
answers:["💗 Hồng","🤍 Trắng","🖤 Đen","💜 Khác"]
},
{
question:"🍔 Chip thích món gì nhất?",
answers:["🍗 Gà rán","🍕 Pizza","🍣 Sushi","🍲 Lẩu"]
},
{
question:"🧋 Chip thích uống gì?",
answers:["🧋 Trà sữa","☕ Cà phê","🥤 Nước ngọt","🧃 Nước ép"]
},
{
question:"🍰 Chip thích đồ ngọt không?",
answers:["😍 Rất thích","😊 Bình thường","🙈 Không thích","🍫 Chỉ socola"]
},
{
question:"🐱 Chip thích nuôi gì?",
answers:["🐱 Mèo","🐶 Chó","🐰 Thỏ","🐹 Hamster"]
},
{
question:"🌸 Loài hoa Chip thích nhất?",
answers:["🌹 Hoa hồng","🌻 Hướng dương","🌷 Tulip","🌼 Cúc"]
},
{
question:"🎵 Chip thích nghe nhạc gì?",
answers:["🎶 Ballad","🎧 Lofi","🎤 Pop","🎸 Acoustic"]
},
{
question:"🎬 Chip thích xem gì?",
answers:["❤️ Tình cảm","😂 Hài","👻 Kinh dị","🎥 Hoạt hình"]
},
{
question:"🌊 Chip thích đi đâu?",
answers:["🏖 Biển","⛰ Núi","🎡 Công viên","🏙 Thành phố"]
},
{
question:"🌙 Chip là người...",
answers:["🌞 Dậy sớm","🌙 Thức khuya","😴 Ngủ cả ngày","🤭 Tùy hôm"]
},
{
question:"🎁 Chip thích được tặng gì?",
answers:["🌸 Hoa","🧸 Gấu bông","🍫 Socola","💍 Bất ngờ"]
},
{
question:"🍟 Món Chip ăn hoài không chán?",
answers:["🍟 Khoai tây","🍜 Mì","🍗 Gà","🍣 Sushi"]
},
{
question:"✈️ Chip muốn đi du lịch ở đâu?",
answers:["🇯🇵 Nhật","🇰🇷 Hàn","🇫🇷 Pháp","🇻🇳 Đà Lạt"]
},
{
question:"❤️ Điều gì khiến Chip vui nhất?",
answers:["😊 Được quan tâm","🎁 Quà","🍔 Đồ ăn","🌸 Đi chơi"]
},
{
question:"🥺 Hôm nào Chip đi chơi với QTruong nhé?",
answers:["💖 Đồng ý nè","🥰 Tất nhiên rồi","💕 Khi nào cũng được","❤️ Đi thôi"]
}
];
let current = 0;

const container = document.querySelector(".container");
document.getElementById("startBtn").onclick = () => {

    music.play();

    showQuestion();

};

function showQuestion() {

    const q = questions[current];

    container.innerHTML = `
        <h1>Câu ${current + 1}/${questions.length}</h1>

        <p class="text">${q.question}</p>

        <div class="answers">
            ${q.answers.map(a =>
                `<button class="answer">${a}</button>`
            ).join("")}
        </div>
    `;

    document.querySelectorAll(".answer").forEach(btn => {

        btn.onclick = () => {

            current++;

            if(current < questions.length){

                showQuestion();

            }else{

                finish();

            }

        }

    });

}

function finish(){

    container.innerHTML = `

        <h1>💌 QTruong có điều muốn nói</h1>

        <p class="text">

            Chip đã trả lời hết rồi ❤️

            <br><br>

            Vậy...

            <br><br>

            <b>Hôm nào Chip đi chơi với QTruong nhé? 🥺❤️</b>

        </p>

        <br>

        <button id="yes">💖 Đi luôn nè</button>

        <button id="no">🙈 Để Chip suy nghĩ</button>

    `;

    const no = document.getElementById("no");

    no.onmouseover = () => {

        no.style.position = "absolute";

        no.style.left = Math.random()*80 + "%";

        no.style.top = Math.random()*80 + "%";

    }

    document.getElementById("yes").onclick = ()=>{

        container.innerHTML = `

        <h1>🥰 Yayyyy!!</h1>

        <p class="text">

            QTruong vui lắm luôn ❤️

            <br><br>

            Hứa sẽ chuẩn bị một buổi đi chơi thật vui dành cho Chip 🌸

        </p>

        `;

    }
    setInterval(createHeart,300);

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"%";

    heart.style.animationDuration=3+Math.random()*4+"s";

    heart.style.fontSize=15+Math.random()*25+"px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

}
const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = () => {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "🎵";
    } else {
        music.pause();
        musicBtn.innerHTML = "🔇";
    }

};