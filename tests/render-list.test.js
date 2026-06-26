/**
 * Testes para a função renderList e segurança
 */
describe('Render List Logic', () => {
  test('deve renderizar as tarefas com as classes de prioridade corretas', () => {
    const mockTasks = [{ title: 'Teste', priority: 'high', dueDate: '2023-10-10' }];
    renderList(mockTasks);
    
    const row = document.querySelector('.list-row');
    expect(row.classList.contains('priority-high')).toBe(true);
  });

  test('deve prevenir ataques XSS via esc()', () => {
    const maliciousTask = [{ title: '<script>alert("xss")</script>', priority: 'low' }];
    renderList(maliciousTask);
    
    const container = document.getElementById('list-view');
    expect(container.innerHTML).not.toContain('<script>');
    expect(container.textContent).toContain('<script>');
  });

  test('deve exibir campos obrigatórios: titulo, responsavel, data e prioridade', () => {
    const task = { title: 'Tarefa', assigned_to: 'User', dueDate: '2023-12-01', priority: 'low' };
    renderList([task]);
    
    const row = document.getElementById('list-view').innerHTML;
    expect(row).toContain('Tarefa');
    expect(row).toContain('User');
    expect(row).toContain('2023-12-01');
  });
});