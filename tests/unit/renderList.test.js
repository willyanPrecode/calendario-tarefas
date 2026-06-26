import { renderList } from '../../src/main.js';

describe('Camada 1: Unidade - renderList', () => {
    test('deve processar tarefas e retornar string HTML válida', () => {
        const mockTasks = [{ title: 'Tarefa 1', responsible: 'User', end_date: '2023-10-01', priority: 'alta', recurrence: { type: 'none' } }];
        const html = renderList(mockTasks);
        expect(html).toContain('Tarefa 1');
        expect(html).toContain('alta');
    });

    test('deve tratar recurrence.type diferente de none', () => {
        const mockTasks = [{ title: 'Recorrente', responsible: 'User', end_date: '2023-10-01', priority: 'baixa', recurrence: { type: 'daily' } }];
        const html = renderList(mockTasks);
        expect(html).toContain('Diária');
    });

    test('deve sanitizar títulos usando esc()', () => {
        const mockTasks = [{ title: '<script>alert(1)</script>', responsible: 'User', end_date: '2023-10-01', priority: 'baixa', recurrence: { type: 'none' } }];
        const html = renderList(mockTasks);
        expect(html).not.toContain('<script>');
    });
});