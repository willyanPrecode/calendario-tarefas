describe('Toggle View Integration', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <button id="toggle-view-btn">Ver Lista</button>
            <div id="calendar-view"></div>
            <div id="list-view" class="hidden"></div>
        `;
        require('../../src/main.js'); // Inicializa listeners
    });

    test('deve alternar visibilidade entre calendário e lista', () => {
        const btn = document.getElementById('toggle-view-btn');
        const cal = document.getElementById('calendar-view');
        const list = document.getElementById('list-view');

        btn.click();
        expect(list.classList.contains('hidden')).toBe(false);
        expect(cal.classList.contains('hidden')).toBe(true);
        expect(btn.textContent).toBe('Ver Calendário');

        btn.click();
        expect(list.classList.contains('hidden')).toBe(true);
        expect(cal.classList.contains('hidden')).toBe(false);
        expect(btn.textContent).toBe('Ver Lista');
    });
});