import { PongGame } from './pong.js';

document.addEventListener('DOMContentLoaded', () => {
  const game = new PongGame('pongCanvas', 'player-score', 'opponent-score');
  if (game.canvas) {
    game.start();
  }
});