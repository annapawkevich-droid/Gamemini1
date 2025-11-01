const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Гравець
const player = { x: 180, y: 350, width: 40, height: 20, speed: 5 };

// Зірки
const stars = [];
let score = 0;

// Створюємо випадкові зірки
function createStar() {
  const x = Math.random() * (canvas.width - 20);
  stars.push({ x: x, y: 0, width: 20, height: 20, speed: 2 + Math.random() * 3 });
}

// Малюємо гравця
function drawPlayer() {
  ctx.fillStyle = 'lime';
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Малюємо зірки
function drawStars() {
  ctx.fillStyle = 'yellow';
  stars.forEach(star => ctx.fillRect(star.x, star.y, star.width, star.height));
}

// Рух зірок
function moveStars() {
  stars.forEach((star, index) => {
    star.y += star.speed;
    if (star.y > canvas.height) stars.splice(index, 1);
    // Перевірка на ловлю
    if (
      star.x < player.x + player.width &&
      star.x + star.width > player.x &&
      star.y < player.y + player.height &&
      star.y + star.height > player.y
    ) {
      stars.splice(index, 1);
      score += 1;
      document.getElementById('score').innerText = 'Рахунок: ' + score;
    }
  });
}

// Обробка клавіш
const keys = {};
document.addEventListener('keydown', e => keys[e.key] = true);
document.addEventListener('keyup', e => keys[e.key] = false);

function movePlayer() {
  if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
  if (keys['ArrowRight'] && player.x + player.width < canvas.width) player.x += player.speed;
}

// Основний цикл гри
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  movePlayer();
  moveStars();
  drawPlayer();
  drawStars();
  requestAnimationFrame(gameLoop);
}

// Створюємо зірки кожні 1,2 секунди
setInterval(createStar, 1200);

gameLoop();
