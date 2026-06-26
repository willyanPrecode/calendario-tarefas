describe('Regressão: Funcionalidades Existentes', () => {
    test('loadTasks deve continuar funcionando sem alterações', () => {
        // Verifica se a função global de carregamento ainda existe e é invocável
        expect(typeof window.loadTasks).toBe('function');
    });

    test('calendário deve ser a visualização padrão', () => {
        const cal = document.getElementById('cal-wrap');
        const list = document.getElementById('listContainer');
        expect(cal.classList.contains('hidden')).toBe(false);
        expect(list.classList.contains('hidden')).toBe(true);
    });
});