/**
 * @jest-environment jsdom
 */
import fs from 'fs';
import path from 'path';

describe('Estrutura HTML e DOM', () => {
  beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
    document.documentElement.innerHTML = html;
  });

  test('deve conter o elemento canvas para o jogo', () => {
    const canvas = document.getElementById('pongCanvas');
    expect(canvas).not.toBeNull();
    expect(canvas.tagName).toBe('CANVAS');
  });

  test('deve carregar os scripts necessários', () => {
    const scripts = Array.from(document.querySelectorAll('script'));
    const hasPongScript = scripts.some(s => s.src.includes('pong.js'));
    const hasMainScript = scripts.some(s => s.src.includes('main.js'));
    expect(hasPongScript).toBe(true);
    expect(hasMainScript).toBe(true);
  });
});