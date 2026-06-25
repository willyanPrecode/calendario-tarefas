import { checkCollision } from '../js/pong.js';

describe('Cálculo de Colisão', () => {
  test('deve retornar verdadeiro quando bola atinge raquete', () => {
    const ball = { x: 10, y: 50, width: 10, height: 10 };
    const paddle = { x: 0, y: 40, width: 10, height: 50 };
    
    expect(checkCollision(ball, paddle)).toBe(true);
  });

  test('deve retornar falso quando bola está longe da raquete', () => {
    const ball = { x: 100, y: 100, width: 10, height: 10 };
    const paddle = { x: 0, y: 0, width: 10, height: 50 };
    
    expect(checkCollision(ball, paddle)).toBe(false);
  });
});