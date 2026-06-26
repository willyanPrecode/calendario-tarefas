import { renderList } from '../src/main.js';

describe('Segurança - Sanitização de Dados', () => {
    test('renderList deve prevenir XSS em títulos de tarefas', () => {
        const maliciousTasks = [
            { 
                id: 1, 
                title: '<img src=x onerror=alert(1)>', 
                assignee: 'User', 
                due_date: '2023-01-01', 
                priority: 'normal' 
            }
        ];

        document.body.innerHTML = '<div id="listContainer"></div>';
        renderList(maliciousTasks);

        const container = document.getElementById('listContainer');
        expect(container.innerHTML).not.toContain('<img src=x');
        expect(container.innerHTML).toContain('&lt;img');
    });
});