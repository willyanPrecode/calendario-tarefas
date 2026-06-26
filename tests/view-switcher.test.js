import { renderListView, toggleView } from '../src/main.js';

describe('View Switcher Logic', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="calendar-view"></div>
      <div id="list-view" style="display: none;"></div>
      <button id="toggle-btn"></button>
    `;
  });

  test('deve alternar a visibilidade entre calendario e lista', () => {
    toggleView('list');
    expect(document.getElementById('calendar-view').style.display).toBe('none');
    expect(document.getElementById('list-view').style.display).toBe('block');
  });

  test('deve renderizar a estrutura da tabela com dados mockados', () => {
    const mockTasks = [{
      title: 'Tarefa Teste',
      responsible: 'Dev',
      start_date: '2023-10-27',
      priority: 'alta'
    }];
    
    renderListView(mockTasks);
    const table = document.querySelector('#list-view table');
    expect(table).not.toBeNull();
    expect(table.innerHTML).toContain('Tarefa Teste');
    expect(table.innerHTML).toContain('alta');
  });
});