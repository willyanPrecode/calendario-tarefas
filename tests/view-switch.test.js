/**
 * Testes de integração para o seletor de visualização
 */
describe('View Switcher', () => {
  test('deve alternar a visibilidade entre calendario e lista', () => {
    const calWrap = document.getElementById('cal-wrap');
    const listView = document.getElementById('list-view');
    const listBtn = document.querySelector('button[data-view="list"]');
    
    // Simula clique no botão de lista
    listBtn.click();
    expect(listView.classList.contains('hidden')).toBe(false);
    expect(calWrap.classList.contains('hidden')).toBe(true);
  });

  test('deve manter o estado dos filtros ao trocar de view', () => {
    // Simula filtro aplicado
    const filterInput = document.querySelector('#filter-input');
    filterInput.value = 'Tarefa Teste';
    
    document.querySelector('button[data-view="list"]').click();
    
    // Verifica se a lista renderizada contém apenas o item filtrado
    const listItems = document.querySelectorAll('.list-row');
    listItems.forEach(item => {
      expect(item.textContent).toContain('Tarefa Teste');
    });
  });
});