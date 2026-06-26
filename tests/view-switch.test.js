// CAMADA 1: UNIDADE
describe('Lógica de Visualização', () => {
    test('setView deve atualizar a variável global viewMode', () => {
        setView('list');
        expect(window.viewMode).toBe('list');
        setView('calendar');
        expect(window.viewMode).toBe('calendar');
    });

    test('renderList deve processar tarefas e aplicar esc()', () => {
        const mockTasks = [{ title: '<script>alert(1)</script>', priority: 'alta', start_date: '2023-10-01' }];
        const html = renderList(mockTasks);
        expect(html).not.toContain('<script>');
        expect(html).toContain('&lt;script&gt;');
    });
});

// CAMADA 2: INTEGRAÇÃO
describe('Fluxo de Troca de Visualização', () => {
    test('clicar no botão Lista deve ocultar calendário e mostrar list-view', () => {
        document.querySelector('button[onclick="setView(\'list\')"]').click();
        
        const calWrap = document.querySelector('.cal-wrap');
        const listView = document.querySelector('#list-view');
        
        expect(calWrap.classList.contains('hidden')).toBe(true);
        expect(listView.classList.contains('hidden')).toBe(false);
    });
});

// CAMADA 3: DOM
describe('Estrutura DOM', () => {
    test('elementos obrigatórios devem existir no carregamento inicial', () => {
        expect(document.querySelector('#list-view')).not.toBeNull();
        expect(document.querySelector('#list-view').classList.contains('hidden')).toBe(true);
    });

    test('botão de alternância deve estar presente no .view-switch', () => {
        const btn = document.querySelector('.view-switch button[onclick="setView(\'list\')"]');
        expect(btn).not.toBeNull();
        expect(btn.textContent).toBe('Lista');
    });
});