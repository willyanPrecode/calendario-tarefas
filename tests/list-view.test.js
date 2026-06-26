import { renderListView, toggleView } from '../src/main.js';

describe('List View Logic', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="calendar-wrap"></div>
      <div id="list-view" class="hidden"></div>
      <button id="listToggleBtn"></button>
    `;
  });

  test('renderListView should inject tasks into #list-view', () => {
    const mockTasks = [
      { id: 1, title: 'Tarefa 1', responsible: 'User A', due_date: '2023-10-01', priority: 'High' }
    ];
    renderListView(mockTasks);
    const listView = document.getElementById('list-view');
    expect(listView.innerHTML).toContain('Tarefa 1');
    expect(listView.innerHTML).toContain('User A');
  });

  test('renderListView should escape HTML to prevent XSS', () => {
    const maliciousTasks = [
      { id: 2, title: '<img src=x onerror=alert(1)>', responsible: 'Hacker', due_date: '2023-10-01', priority: 'Low' }
    ];
    renderListView(maliciousTasks);
    const listView = document.getElementById('list-view');
    expect(listView.innerHTML).not.toContain('<img');
    expect(listView.innerHTML).toContain('&lt;img');
  });

  test('toggleView should switch visibility between calendar and list', () => {
    const calendar = document.getElementById('calendar-wrap');
    const listView = document.getElementById('list-view');
    
    toggleView('list');
    expect(listView.classList.contains('hidden')).toBe(false);
    expect(calendar.classList.contains('hidden')).toBe(true);
    
    toggleView('calendar');
    expect(listView.classList.contains('hidden')).toBe(true);
    expect(calendar.classList.contains('hidden')).toBe(false);
  });
});