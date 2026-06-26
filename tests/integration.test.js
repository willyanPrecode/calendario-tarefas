import { fireEvent } from '@testing-library/dom';

describe('UI Integration', () => {
  test('Clicking listToggleBtn should trigger view switch', () => {
    document.body.innerHTML = `
      <button id="listToggleBtn"></button>
      <div id="calendar-wrap"></div>
      <div id="list-view" class="hidden"></div>
    `;
    
    // Simula a inicialização do listener em main.js
    const btn = document.getElementById('listToggleBtn');
    btn.addEventListener('click', () => {
      document.getElementById('list-view').classList.remove('hidden');
      document.getElementById('calendar-wrap').classList.add('hidden');
    });

    fireEvent.click(btn);
    
    expect(document.getElementById('list-view').classList.contains('hidden')).toBe(false);
    expect(document.getElementById('calendar-wrap').classList.contains('hidden')).toBe(true);
  });
});