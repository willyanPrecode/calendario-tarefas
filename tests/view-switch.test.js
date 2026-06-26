import { render, screen, fireEvent } from '@testing-library/dom';
import '@testing-library/jest-dom';
import { toggleView, state } from '../src/main.js';

describe('Alternância de Visualização', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="view-switch">
        <button data-view="calendar">Calendário</button>
        <button data-view="list">Lista</button>
      </div>
      <div id="cal-wrap"></div>
      <div id="listContainer" class="hidden"></div>
    `;
  });

  test('deve alternar a classe hidden entre calendário e lista ao trocar de view', () => {
    const listBtn = screen.getByText('Lista');
    fireEvent.click(listBtn);
    
    expect(document.getElementById('listContainer')).not.toHaveClass('hidden');
    expect(document.getElementById('cal-wrap')).toHaveClass('hidden');
  });
});