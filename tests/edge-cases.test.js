import { renderList } from '../src/main.js';

describe('Casos de Borda - Lista de Tarefas', () => {
  test('deve renderizar mensagem de lista vazia quando não houver tarefas', () => {
    document.body.innerHTML = '<div id="listContainer"></div>';
    renderList([]);
    
    const container = document.getElementById('listContainer');
    expect(container.innerHTML).toContain('Nenhuma tarefa encontrada');
  });

  test('deve sanitizar entradas de texto para prevenir XSS', () => {
    const maliciousTask = [{ 
      id: 2, 
      title: '<img src=x onerror=alert(1)>', 
      assigned_to: 'User', 
      due_date: '2023-01-01', 
      priority: 'low' 
    }];
    
    renderList(maliciousTask);
    const container = document.getElementById('listContainer');
    expect(container.innerHTML).not.toContain('onerror=alert(1)');
  });
});