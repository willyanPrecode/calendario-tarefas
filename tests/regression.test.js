// REGRESSÃO: Garantir que o que não deveria mudar, permaneça intacto.
describe('Regressão de Funcionalidades Existentes', () => {
    test('loadTasks deve continuar populando a variável global tasks', async () => {
        const initialTasksCount = window.tasks.length;
        await loadTasks();
        expect(window.tasks.length).toBeGreaterThanOrEqual(initialTasksCount);
    });

    test('cálculo de recorrência não deve ser afetado pela nova view', () => {
        const task = { start_date: '2023-01-01', recurrence: 'daily' };
        const nextDate = calculateNextOccurrence(task);
        expect(nextDate).toBeDefined();
        // Verifica se a função de cálculo ainda retorna o formato esperado
        expect(typeof nextDate).toBe('string');
    });

    test('o calendário deve ser a visualização padrão', () => {
        expect(window.viewMode).toBe('calendar');
        expect(document.querySelector('.cal-wrap').classList.contains('hidden')).toBe(false);
    });
});