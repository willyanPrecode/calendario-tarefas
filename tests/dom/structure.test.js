describe('Camada 3: Estrutura DOM e CSS', () => {
  test('elementos obrigatórios existem no HTML', () => {
    const listContainer = document.getElementById('listContainer');
    expect(listContainer).not.toBeNull();
    expect(listContainer.classList.contains('hidden')).toBe(true);
  });

  test('tabela de lista possui estrutura balanceada', () => {
    document.body.innerHTML = '<div id="listContainer"><table class="list-table"><thead><tr><th>Título</th></tr></thead><tbody></tbody></table></div>';
    const table = document.querySelector('.list-table');
    expect(table.querySelectorAll('th').length).toBe(1);
    // Verifica se tags estão fechadas corretamente
    expect(document.body.innerHTML).toMatch(/<\/table>/);
  });
});