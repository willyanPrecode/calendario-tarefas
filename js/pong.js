export function checkCollision(ball, paddle) {
  return (
    ball.x < paddle.x + paddle.width &&
    ball.x + ball.width > paddle.x &&
    ball.y < paddle.y + paddle.height &&
    ball.y + ball.height > paddle.y
  );
}

export class PongGame {
  constructor() {
    this.score = { player: 0, ai: 0 };
    this.ball = { x: 400, y: 300, width: 10, height: 10, speedX: 5, speedY: 5 };
    this.playerY = 250;
    this.aiY = 250;
    this.paddleHeight = 100;
  }

  update() {
    // Movimento bola
    this.ball.x += this.ball.speedX;
    this.ball.y += this.ball.speedY;

    // Colisão paredes Y
    if (this.ball.y <= 0 || this.ball.y >= 590) this.ball.speedY *= -1;

    // Pontuação
    if (this.ball.x < 0) { this.score.ai++; this.resetBall(); }
    if (this.ball.x > 800) { this.score.player++; this.resetBall(); }
  }

  updateAI() {
    if (this.aiY + this.paddleHeight / 2 < this.ball.y) this.aiY += 4;
    else this.aiY -= 4;
  }

  resetBall() {
    this.ball.x = 400;
    this.ball.y = 300;
    this.ball.speedX *= -1;
  }
}