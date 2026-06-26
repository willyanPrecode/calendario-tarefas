/**
 * Testes de integração para a funcionalidade de alternância de visualização
 */

describe('Alternância de Visualização (Calendário vs Lista)', () => {
  
  test('Deve alternar a visibilidade entre calendário e lista ao clicar nos botões', () => {
    const calendarView = document.querySelector('#calendarContainer');
    const listView = document.querySelector('#listContainer');
    const listBtn = document.querySelector('button[data-view="list"]');
    const calBtn = document.querySelector('button[data-view="calendar"]');

    // Estado inicial: Calendário visível
    expect(calendarView.classList.contains('hidden')).toBe(false);
    expect(listView.classList.contains('hidden')).toBe(true);

    // Ação: Trocar para lista
    listBtn.click();
    expect(listView.classList.contains('hidden')).toBe(false);
    expect(calendarView.classList.contains('hidden')).toBe(true);
    expect(listBtn.classList.contains('active')).toBe(true);
  });

  test('A função renderList deve renderizar as tarefas com dados corretos', () => {
    const mockTasks = [
      { title: 'Tarefa Teste', responsible: 'João', start_date: '2023-10-27', priority: 'alta' }
    ];
    
    renderList(mockTasks);
    
    const table = document.querySelector('.task-list-table');
    expect(table).not.toBeNull();
    expect(table.innerHTML).toContain('Tarefa Teste');
    expect(table.innerHTML).toContain('João');
    expect(table.innerHTML).toContain('alta');
  });

  test('Segurança: Deve sanitizar títulos de tarefas para evitar XSS', () => {
    const maliciousTask = [{ title: '<script>alert("xss")</script>', responsible: 'Hacker', start_date: '2023-10-27', priority: 'baixa' }];
    
    renderList(maliciousTask);
    
    const table = document.querySelector('.task-list-table');
    expect(table.innerHTML).not.toContain('<script>');
    expect(table.innerHTML).toContain('&lt;script&gt;');
  });

  test('Regressão: A lógica de renderização do calendário não deve ser afetada', () => {
    // Verifica se funções críticas de layout do calendário permanecem intactas
    expect(typeof assignLanes).toBe('function');
    const lanes = assignLanes([]);
    expect(Array.isArray(lanes)).toBe(true);
  });
});