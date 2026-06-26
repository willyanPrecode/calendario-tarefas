/**
 * Teste de integração simulando o fluxo completo de renderização
 * baseado no estado global currentTasks.
 */
describe('Integration - Rendering Flow', () => {
  test('render() deve atualizar a UI conforme estado currentView', () => {
    window.currentView = 'list';
    // Simula chamada da função principal de renderização
    const render = require('../src/main.js').render;
    
    render();
    
    const listContainer = document.getElementById('list-view-container');
    const calContainer = document.getElementById('cal-wrap');
    
    expect(listContainer.style.display).not.toBe('none');
    expect(calContainer.classList.contains('hidden')).toBe(true);
  });
});