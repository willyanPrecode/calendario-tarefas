import { render } from '../../src/main.js';

describe('Camada 2: Integração - Fluxo de Troca de Visualização', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="view-switch"><button data-view="calendar">Cal</button><button data-view="list">Lista</button></div>
      <div class="cal-wrap"></div>
      <div id="listContainer" class="hidden"></div>
    `;
  });

  test('clique no botão lista deve atualizar o DOM e chamar render', () => {
    const btn = document.querySelector('[data-view="list"]');
    btn.click();
    
    // Verifica se a classe hidden foi alternada
    expect(document.querySelector('.cal-wrap').classList.contains('hidden')).toBe(true);
    expect(document.getElementById('listContainer').classList.contains('hidden')).toBe(false);
  });

  test('garantir que renderList é invocada no fluxo principal', () => {
    // Simula a chamada da função render que deve disparar renderList
    window.viewMode = 'list';
    render(); 
    expect(document.getElementById('listContainer').innerHTML).not.toBe('');
  });
});