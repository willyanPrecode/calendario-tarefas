import { renderList } from '../src/main.js';

describe('Visualização em Lista - Lógica de Renderização', () => {
    let container;

    beforeEach(() => {
        document.body.innerHTML = '<div id="listContainer"></div>';
        container = document.getElementById('listContainer');
    });

    test('renderList deve popular o container com tarefas formatadas', () => {
        const mockTasks = [
            { id: 1, title: 'Tarefa Teste', assignee: 'Dev', due_date: '2023-10-27', priority: 'alta' },
            { id: 2, title: 'Tarefa Secundária', assignee: 'QA', due_date: '2023-10-28', priority: 'baixa' }
        ];

        renderList(mockTasks);

        const items = container.querySelectorAll('.list-item');
        expect(items.length).toBe(2);
        expect(container.innerHTML).toContain('Tarefa Teste');
        expect(container.innerHTML).toContain('priority-alta');
    });

    test('renderList deve tratar array vazio', () => {
        renderList([]);
        expect(container.innerHTML).toContain('Nenhuma tarefa encontrada');
    });
});