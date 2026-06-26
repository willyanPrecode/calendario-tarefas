import { fireEvent } from '@testing-library/dom';

describe('Integração de UI - Alternância de Views', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div class="view-switch">
                <button class="view-btn" data-view="month">Mês</button>
                <button class="view-btn" data-view="list">Lista</button>
            </div>
            <div id="cal-wrap"></div>
            <div id="listContainer" class="hidden"></div>
        `;
        // Simula o carregamento do script principal
        require('../src/main.js');
    });

    test('clicar no botão Lista deve esconder calendário e mostrar lista', () => {
        const listBtn = document.querySelector('[data-view="list"]');
        const calWrap = document.getElementById('cal-wrap');
        const listContainer = document.getElementById('listContainer');

        fireEvent.click(listBtn);

        expect(calWrap.classList.contains('hidden')).toBe(true);
        expect(listContainer.classList.contains('hidden')).toBe(false);
    });
});