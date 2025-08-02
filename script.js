
function blowCandles() {
  document.querySelectorAll('.flame').forEach(f => f.classList.add('hidden'));
  setTimeout(() => {
    const cake = document.getElementById('cake-container');
    cake.style.display = 'none';
    document.getElementById('gift-box').classList.remove('hidden');
  }, 1000);
}

function showNote() {
  document.getElementById('gift-box').classList.add('hidden');
  document.getElementById('note').classList.remove('hidden');
  setTimeout(() => {
    document.getElementById('surprise').classList.remove('hidden');
  }, 1500);
}

// Kalp animasyonu
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];
for (let i = 0; i < 100; i++) {
  hearts.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 4 + 1,
    speed: Math.random() * 1 + 0.5
  });
}

function drawHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "red";
  hearts.forEach((heart) => {
    ctx.beginPath();
    ctx.moveTo(heart.x, heart.y);
    ctx.bezierCurveTo(heart.x + heart.size / 2, heart.y - heart.size,
                      heart.x + heart.size * 2, heart.y + heart.size / 2,
                      heart.x, heart.y + heart.size * 2);
    ctx.bezierCurveTo(heart.x - heart.size * 2, heart.y + heart.size / 2,
                      heart.x - heart.size / 2, heart.y - heart.size,
                      heart.x, heart.y);
    ctx.fill();
    heart.y -= heart.speed;
    if (heart.y < -5) {
      heart.y = canvas.height + 5;
    }
  });
  requestAnimationFrame(drawHearts);
}
drawHearts();
