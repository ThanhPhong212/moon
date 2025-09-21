// Sao rơi
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 150; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        dy: Math.random() * 0.5 + 0.2,
    });
}
function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();
        star.y += star.dy;
        if (star.y > canvas.height) star.y = 0;
    });
    requestAnimationFrame(animateStars);
}
animateStars();

// Intro mở rèm
const openBtn = document.getElementById("openGift");
openBtn.addEventListener("click", () => {
    document.querySelector(".curtain.left").style.left = "-50%";
    document.querySelector(".curtain.right").style.right = "-50%";
    setTimeout(() => {
        document.getElementById("intro").classList.add("hidden");
    }, 2000);
});

// Fade-in khi scroll
const sections = document.querySelectorAll(".fade-in");
window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            sec.classList.add("visible");
        }
    });
});

// Nút trái tim
const loveBtn = document.getElementById("loveBtn");
const secretMessage = document.getElementById("secretMessage");
if (loveBtn) {
    loveBtn.addEventListener("click", () => {
        secretMessage.style.display = "block";
        for (let i = 0; i < 10; i++) setTimeout(() => spawnHeart(), i * 200);
    });
}

// Hiệu ứng tim rơi
function spawnHeart(x = Math.random() * window.innerWidth, y = -30) {
    const heart = document.createElement("div");
    heart.innerText = "💖";
    heart.style.position = "fixed";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.fontSize = "2rem";
    document.body.appendChild(heart);

    let pos = y;
    const fall = setInterval(() => {
        pos += 3;
        heart.style.top = pos + "px";
        if (pos > window.innerHeight) {
            clearInterval(fall);
            heart.remove();
        }
    }, 30);
}

// Album slider
const albumImages = [
    "./public/album/photo1.jpg",
    "./public/album/photo2.jpg",
    "./public/album/photo3.jpg"
];
let currentIndex = 0;
const albumImg = document.getElementById("albumImage");
const prevBtn = document.querySelector(".album-slider .prev");
const nextBtn = document.querySelector(".album-slider .next");

function showImage(index) {
    albumImg.style.opacity = 0;
    setTimeout(() => {
        albumImg.src = albumImages[index];
        albumImg.style.opacity = 1;
    }, 300);
}

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + albumImages.length) % albumImages.length;
    showImage(currentIndex);
});
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % albumImages.length;
    showImage(currentIndex);
});
setInterval(() => {
    currentIndex = (currentIndex + 1) % albumImages.length;
    showImage(currentIndex);
}, 4000);

// Click bất cứ đâu -> tim rơi
document.body.addEventListener("click", (e) => {
    spawnHeart(e.clientX, e.clientY);
});



// Intro mở rèm + phát nhạc
const bgMusic = document.getElementById("bgMusic");

openBtn.addEventListener("click", () => {
    document.querySelector(".curtain.left").style.left = "-50%";
    document.querySelector(".curtain.right").style.right = "-50%";
    setTimeout(() => {
        document.getElementById("intro").classList.add("hidden");
        // phát nhạc
        bgMusic.play().catch(() => {
            console.log("Browser chặn autoplay, user cần click thêm lần nữa");
        });
    }, 2000);
});
