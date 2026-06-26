import { renderListView } from '../../src/main.js';

describe('renderListView', () => {
    test('deve renderizar a tabela com os dados fornecidos', () => {
        const tasks = [{ title: 'Tarefa 1', responsible: 'User', start_date: '2023-10-01', priority: 'alta' }];
        document.body.innerHTML = '<div id="list-view"></div>';
        
        renderListView(tasks);
        
        const table = document.querySelector('table');
        expect(table).not.toBeNull();
        expect(table.innerHTML).toContain('Tarefa 1');
        expect(table.innerHTML).toContain('priority-alta');
    });

    test('deve sanitizar entradas para evitar XSS', () => {
        const maliciousTasks = [{ title: '<script>alert(1)</script>', responsible: 'User', start_date: '2023-10-01', priority: 'baixa' }];
        document.body.innerHTML = '<div id="list-view"></div>';
        
        renderListView(maliciousTasks);
        
        const cell = document.querySelector('td');
        expect(cell.innerHTML).not.toContain('<script>');
        expect(cell.innerHTML).toContain('&lt;script&gt;');
    });
});