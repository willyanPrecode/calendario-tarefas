import { renderListView } from '../src/main.js';

describe('Casos de Borda', () => {
  test('deve renderizar mensagem de lista vazia quando não houver tarefas', () => {
    document.body.innerHTML = '<div id="list-view"></div>';
    renderListView([]);
    
    const listView = document.getElementById('list-view');
    expect(listView.innerHTML).toContain('Nenhuma tarefa encontrada');
  });

  test('deve sanitizar entradas para evitar XSS no título da tarefa', () => {
    const maliciousTask = [{
      title: '<script>alert("xss")</script>',
      responsible: 'User',
      start_date: '2023-10-27',
      priority: 'baixa'
    }];
    
    renderListView(maliciousTask);
    const listView = document.getElementById('list-view');
    expect(listView.innerHTML).not.toContain('<script>');
    expect(listView.innerHTML).toContain('&lt;script&gt;');
  });
});