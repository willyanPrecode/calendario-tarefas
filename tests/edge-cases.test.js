import { renderListView } from '../src/main.js';

describe('Edge Cases', () => {
    test('deve lidar com array de tarefas vazio sem quebrar o layout', () => {
        document.body.innerHTML = '<div id="list-view"></div>';
        renderListView([]);
        
        const table = document.querySelector('table');
        expect(table.rows.length).toBe(1); // Apenas o header
    });

    test('deve exibir label de recorrência se a tarefa possuir propriedade de repetição', () => {
        const tasks = [{ title: 'Recorrente', responsible: 'User', start_date: '2023-10-01', priority: 'media', recurrence: true }];
        document.body.innerHTML = '<div id="list-view"></div>';
        
        renderListView(tasks);
        
        expect(document.body.innerHTML).toContain('class="recurrence-icon"');
    });
});