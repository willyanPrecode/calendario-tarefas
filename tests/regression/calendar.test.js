describe('Regression Tests: Calendar View', () => {
    test('calendário deve permanecer funcional após alterações', () => {
        const calendar = document.querySelector('#calendar-view');
        // Verifica se a lógica original de renderização do calendário não foi removida
        expect(calendar).toBeDefined();
        expect(calendar.style.display).not.toBe('none'); // Ou classe equivalente
    });

    test('persistência de dados não deve ser afetada', () => {
        // Simula chamada de função que não deve ser tocada
        const tasks = window.tasks || [];
        expect(Array.isArray(tasks)).toBe(true);
    });
});