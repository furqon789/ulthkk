const pageOne = document.querySelector('#page-one');
const pageTwo = document.querySelector('#page-two');
const openButton = document.querySelector('#btn-open');
const treatButton = document.querySelector('#btn-treat');
const giftButton = document.querySelector('#btn-gift');
const treatResponse = document.querySelector('#treat-response');
const giftResponse = document.querySelector('#gift-response');
const canvas = document.querySelector('#confetti-canvas');
const context = canvas.getContext('2d');

openButton.addEventListener('click', () => {
  pageOne.classList.add('leaving');
  pageOne.hidden = true;
  pageTwo.hidden = false;
  pageTwo.classList.add('reveal');
  resizeCanvas();
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.28, 90);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

treatButton.addEventListener('click', () => {
  treatResponse.hidden = false;
  giftResponse.hidden = true;
  burstConfetti(window.innerWidth / 2, window.innerHeight * 0.75, 45);
});

giftButton.addEventListener('click', () => {
  giftResponse.hidden = false;
  treatResponse.hidden = true;
  giftResponse.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

let width = 0;
let height = 0;
let pieces = [];
let frame = 0;
const colors = ['#b9f27c', '#b7a2ff', '#f3d783', '#f3f0e9'];

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function burstConfetti(x, y, amount) {
  for (let i = 0; i < amount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    pieces.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 3 + Math.random() * 5,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.22,
      life: 65 + Math.random() * 40,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  if (!frame) animateConfetti();
}

function animateConfetti() {
  context.clearRect(0, 0, width, height);
  pieces = pieces.filter(piece => piece.life > 0 && piece.y < height + 20);
  pieces.forEach(piece => {
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.vy += 0.11;
    piece.vx *= 0.99;
    piece.rotation += piece.spin;
    piece.life -= 1;
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);
    context.globalAlpha = Math.min(1, piece.life / 20);
    context.fillStyle = piece.color;
    context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
    context.restore();
  });
  if (pieces.length) {
    frame = requestAnimationFrame(animateConfetti);
  } else {
    context.clearRect(0, 0, width, height);
    frame = 0;
  }
}
