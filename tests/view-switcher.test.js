import { renderList, toggleView } from '../src/main.js';

describe('View Switcher Logic', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="cal-wrap"></div>
      <section id="list-view-container" class="hidden"></section>
      <button id="view-toggle">Alternar</button>
    `;
    window.currentTasks = [
      { title: 'Task 1', responsible: 'User A', due_date: '2023-12-01', priority: 'High' }
    ];
  });

  test('deve alternar a visibilidade entre calendário e lista', () => {
    toggleView('list');
    expect(document.getElementById('cal-wrap').classList.contains('hidden')).toBe(true);
    expect(document.getElementById('list-view-container').classList.contains('hidden')).toBe(false);
  });

  test('renderList deve gerar HTML com dados das tarefas', () => {
    const container = document.getElementById('list-view-container');
    renderList();
    expect(container.innerHTML).toContain('Task 1');
    expect(container.innerHTML).toContain('User A');
    expect(container.querySelector('table')).not.toBeNull();
  });
});