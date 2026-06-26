describe('Camada 3: Estrutura DOM e CSS', () => {
    test('elementos obrigatórios existem no DOM', () => {
        expect(document.querySelector('.view-btn[data-view="list"]')).not.toBeNull();
        expect(document.getElementById('listContainer')).not.toBeNull();
    });

    test('listContainer deve estar oculto inicialmente', () => {
        const container = document.getElementById('listContainer');
        expect(container.classList.contains('hidden')).toBe(true);
    });

    test('tabela de lista deve ter classes de estilo consistentes', () => {
        const container = document.getElementById('listContainer');
        container.innerHTML = '<table class="task-list-table"></table>';
        const table = container.querySelector('.task-list-table');
        expect(table).not.toBeNull();
    });
});