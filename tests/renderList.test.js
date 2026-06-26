import { renderList } from '../src/main.js';

describe('renderList Function', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="list-view-container"></div>';
  });

  test('deve renderizar tarefas com segurança (XSS protection)', () => {
    const mockTasks = [{
      title: '<img src=x onerror=alert(1)>',
      responsible: 'Dev',
      start_date: '2023-10-27',
      priority: 'high'
    }];
    
    renderList(mockTasks);
    const container = document.getElementById('list-view-container');
    
    // Verifica se o script malicioso foi escapado ou não injetado como tag ativa
    expect(container.innerHTML).not.toContain('<img src=x');
    expect(container.innerHTML).toContain('&lt;img');
  });

  test('deve criar uma tabela com as colunas esperadas', () => {
    const mockTasks = [{
      title: 'Tarefa Teste',
      responsible: 'User',
      start_date: '2023-12-01',
      priority: 'medium'
    }];

    renderList(mockTasks);
    const table = document.querySelector('.task-list-table');
    expect(table).not.toBeNull();
    expect(table.innerHTML).toContain('Tarefa Teste');
    expect(table.innerHTML).toContain('User');
  });
});