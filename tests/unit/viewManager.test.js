import { toggleView, renderListView } from '../../src/main.js';

describe('View Manager Unit Tests', () => {
    test('toggleView deve alternar o estado global currentView', () => {
        let currentView = 'calendar';
        const result = toggleView(); // Deve retornar 'list'
        expect(result).toBe('list');
    });

    test('renderListView deve gerar HTML com base em tasks', () => {
        const mockTasks = [{ title: 'Tarefa 1', priority: 'high', start_date: '2023-10-01' }];
        const html = renderListView(mockTasks);
        expect(html).toContain('Tarefa 1');
        expect(html).toContain('high');
    });

    test('renderListView deve tratar array vazio sem erro', () => {
        expect(() => renderListView([])).not.toThrow();
    });
});