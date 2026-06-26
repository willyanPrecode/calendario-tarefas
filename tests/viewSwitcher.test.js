import { renderList, toggleView } from '../src/main.js';

describe('View Switcher Logic', () => {
  document.body.innerHTML = `
    <div id="calendar-container"></div>
    <div id="list-view-container" class="hidden"></div>
  `;

  test('deve alternar a classe hidden entre containers', () => {
    const calendar = document.getElementById('calendar-container');
    const list = document.getElementById('list-view-container');
    
    toggleView('list');
    expect(calendar.classList.contains('hidden')).toBe(true);
    expect(list.classList.contains('hidden')).toBe(false);
  });
});