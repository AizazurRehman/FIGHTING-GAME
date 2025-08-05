const player1 = document.getElementById('player1');
const player2 = document.getElementById('player2');

// Initial positions
let p1 = { x: 100, y: 100 };
let p2 = { x: window.innerWidth - 200, y: 100 };

const moveAmount = 10;

document.addEventListener('keydown', (e) => {
  // Player 1 - W A S D
  if (e.key === 'w') p1.y += moveAmount;
  if (e.key === 's') p1.y -= moveAmount;
  if (e.key === 'a') p1.x -= moveAmount;
  if (e.key === 'd') p1.x += moveAmount;

  // Player 2 - Arrow Keys
  if (e.key === 'ArrowUp') p2.y += moveAmount;
  if (e.key === 'ArrowDown') p2.y -= moveAmount;
  if (e.key === 'ArrowLeft') p2.x -= moveAmount;
  if (e.key === 'ArrowRight') p2.x += moveAmount;

  updatePositions();
});

function updatePositions() {
  player1.style.left = p1.x + 'px';
  player1.style.bottom = p1.y + 'px';

  player2.style.right = (window.innerWidth - p2.x - 100) + 'px';
  player2.style.bottom = p2.y + 'px';
}
