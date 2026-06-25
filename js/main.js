import { PongGame } from './pong.js';

const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');
const game = new PongGame();

function gameLoop() {
  game.update();
  game.updateAI();
  
  // Renderização básica
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';
  ctx.fillRect(10, game.playerY, 10, 100);
  ctx.fillRect(780, game.aiY, 10, 100);
  ctx.fillRect(game.ball.x, game.ball.y, 10, 10);
  
  requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') game.playerY -= 20;
  if (e.key === 'ArrowDown') game.playerY += 20;
});

gameLoop();