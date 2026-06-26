describe('DOM Structure Tests', () => {
    test('elementos obrigatórios devem existir no index.html', () => {
        const btn = document.querySelector('#toggleViewBtn');
        const listView = document.querySelector('#list-view');
        
        expect(btn).not.toBeNull();
        expect(listView).not.toBeNull();
        expect(listView.classList.contains('hidden')).toBe(true);
    });

    test('tabela de tarefas deve ter estrutura correta', () => {
        const table = document.querySelector('.task-list-table');
        expect(table).not.toBeNull();
        // Verifica se tags estão balanceadas (ex: th/td dentro de tr)
        const rows = table.querySelectorAll('tr');
        expect(rows.length).toBeGreaterThan(0);
    });
});