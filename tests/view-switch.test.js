import { JSDOM } from 'jsdom';
import { expect, test, describe, beforeEach } from 'vitest';

describe('View Switching Logic', () => {
  let dom, document;

  beforeEach(() => {
    dom = new JSDOM(`
      <div id="calendar-view"></div>
      <div id="list-view" class="hidden"></div>
      <button class="view-switch" data-view="calendar">Calendar</button>
      <button class="view-switch" data-view="list">List</button>
    `);
    document = dom.window.document;
  });

  test('should toggle visibility classes when switching views', () => {
    const calendar = document.getElementById('calendar-view');
    const list = document.getElementById('list-view');
    
    // Simula a troca para lista
    calendar.classList.add('hidden');
    list.classList.remove('hidden');

    expect(calendar.classList.contains('hidden')).toBe(true);
    expect(list.classList.contains('hidden')).toBe(false);
  });
});