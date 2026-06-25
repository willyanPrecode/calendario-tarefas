export class PongGame {
  constructor(canvasId, playerScoreId, opponentScoreId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.playerScoreElem = document.getElementById(playerScoreId);
    this.opponentScoreElem = document.getElementById(opponentScoreId);

    this.width = this.canvas.width;
    this.height = this.canvas.height;

    // Configurações do Jogo
    this.ball = {
      x: this.width / 2,
      y: this.height / 2,
      vx: 4,
      vy: 2,
      radius: 8,
      speed: 4
    };

    this.player = {
      x: 20,
      y: 200,
      width: 12,
      height: 80,
      score: 0,
      speed: 6
    };

    this.opponent = {
      x: this.width - 32,
      y: 200,
      width: 12,
      height: 80,
      score: 0,
      speed: 3.8 // Velocidade ligeiramente menor para permitir vitória do jogador
    };

    this.keysPressed = {};
    this.setupInput();
  }

  setupInput() {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'w', 's'].includes(key)) {
        this.keysPressed[key] = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'w', 's'].includes(key)) {
        this.keysPressed[key] = false;
      }
    });
  }

  updatePlayer() {
    if (this.keysPressed['arrowup'] || this.keysPressed['w']) {
      this.player.y -= this.player.speed;
    }
    if (this.keysPressed['arrowdown'] || this.keysPressed['s']) {
      this.player.y += this.player.speed;
    }

    // Limites da raquete do jogador
    if (this.player.y < 0) this.player.y = 0;
    if (this.player.y + this.player.height > this.height) {
      this.player.y = this.height - this.player.height;
    }
  }

  updateAI() {
    const targetY = this.ball.y - this.opponent.height / 2;
    if (this.opponent.y < targetY) {
      this.opponent.y += Math.min(this.opponent.speed, targetY - this.opponent.y);
    } else if (this.opponent.y > targetY) {
      this.opponent.y -= Math.min(this.opponent.speed, this.opponent.y - targetY);
    }

    // Limites da raquete da IA
    if (this.opponent.y < 0) this.opponent.y = 0;
    if (this.opponent.y + this.opponent.height > this.height) {
      this.opponent.y = this.height - this.opponent.height;
    }
  }

  updatePhysics() {
    // Movimentação da bola
    this.ball.x += this.ball.vx;
    this.ball.y += this.ball.vy;

    // Colisão com teto e chão
    if (this.ball.y - this.ball.radius <= 0) {
      this.ball.y = this.ball.radius;
      this.ball.vy = -this.ball.vy;
    } else if (this.ball.y + this.ball.radius >= this.height) {
      this.ball.y = this.height - this.ball.radius;
      this.ball.vy = -this.ball.vy;
    }

    // Colisão com a raquete do jogador (AABB)
    if (
      this.ball.x - this.ball.radius <= this.player.x + this.player.width &&
      this.ball.x + this.ball.radius >= this.player.x &&
      this.ball.y >= this.player.y &&
      this.ball.y <= this.player.y + this.player.height
    ) {
      this.ball.vx = -this.ball.vx;
      this.ball.vx *= 1.1; // Incremento de velocidade
      this.ball.vy *= 1.05;
      this.ball.x = this.player.x + this.player.width + this.ball.radius; // Desgruda
    }

    // Colisão com a raquete do oponente (AABB)
    if (
      this.ball.x + this.ball.radius >= this.opponent.x &&
      this.ball.x - this.ball.radius <= this.opponent.x + this.opponent.width &&
      this.ball.y >= this.opponent.y &&
      this.ball.y <= this.opponent.y + this.opponent.height
    ) {
      this.ball.vx = -this.ball.vx;
      this.ball.vx *= 1.1;
      this.ball.vy *= 1.05;
      this.ball.x = this.opponent.x - this.ball.radius; // Desgruda
    }

    // Detecção de Ponto (Lado Esquerdo / Direito)
    if (this.ball.x < 0) {
      this.opponent.score++;
      this.updateScoreboard();
      this.resetBall();
    } else if (this.ball.x > this.width) {
      this.player.score++;
      this.updateScoreboard();
      this.resetBall();
    }
  }

  resetBall() {
    this.ball.x = this.width / 2;
    this.ball.y = this.height / 2;
    // Inverte direção horizontal e reseta velocidades base
    this.ball.vx = -this.ball.vx > 0 ? 4 : -4;
    this.ball.vy = (Math.random() > 0.5 ? 2 : -2);
  }

  updateScoreboard() {
    if (this.playerScoreElem) this.playerScoreElem.textContent = this.player.score;
    if (this.opponentScoreElem) this.opponentScoreElem.textContent = this.opponent.score;
  }

  draw() {
    // Limpa o canvas com um leve rastro para efeito neon/glitch
    this.ctx.fillStyle = 'rgba(5, 5, 8, 0.3)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Linha divisória central estilizada
    this.ctx.strokeStyle = 'rgba(57, 255, 20, 0.15)';
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([10, 15]);
    this.ctx.beginPath();
    this.ctx.moveTo(this.width / 2, 0);
    this.ctx.lineTo(this.width / 2, this.height);
    this.ctx.stroke();
    this.ctx.setLineDash([]);

    // Desenha jogador (Neon Verde)
    this.ctx.fillStyle = '#39ff14';
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = '#39ff14';
    this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);

    // Desenha oponente (Neon Rosa)
    this.ctx.fillStyle = '#ff007f';
    this.ctx.shadowColor = '#ff007f';
    this.ctx.fillRect(this.opponent.x, this.opponent.y, this.opponent.width, this.opponent.height);

    // Desenha bola (Neon Azul)
    this.ctx.fillStyle = '#00f0ff';
    this.ctx.shadowColor = '#00f0ff';
    this.ctx.beginPath();
    this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
    this.ctx.fill();

    // Reseta sombras para performance
    this.ctx.shadowBlur = 0;
  }

  loop() {
    this.updatePlayer();
    this.updateAI();
    this.updatePhysics();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }

  start() {
    this.loop();
  }
}