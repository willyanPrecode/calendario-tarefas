import { PongGame } from '../js/pong.js';

describe('Lógica do Jogo Pong', () => {
  let game;

  beforeEach(() => {
    game = new PongGame();
  });

  test('deve inicializar com o estado padrão', () => {
    expect(game.score.player).toBe(0);
    expect(game.score.ai).toBe(0);
    expect(game.ball.x).toBeDefined();
  });

  test('deve detectar colisão com as paredes superior/inferior', () => {
    game.ball.y = -1;
    game.ball.speedY = -5;
    game.update();
    expect(game.ball.speedY).toBeGreaterThan(0);
  });

  test('deve incrementar placar ao passar da raquete', () => {
    game.ball.x = -10;
    game.update();
    expect(game.score.ai).toBe(1);
  });

  test('IA deve mover-se em direção à bola', () => {
    game.ball.y = 100;
    game.aiY = 50;
    game.updateAI();
    expect(game.aiY).toBeGreaterThan(50);
  });
});