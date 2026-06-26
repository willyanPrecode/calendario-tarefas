import { renderList } from '../src/main.js';

describe('Renderização da Lista de Tarefas', () => {
  const mockTasks = [
    { id: 1, title: 'Tarefa Teste', assigned_to: 'João', due_date: '2023-12-01', priority: 'high' }
  ];

  beforeEach(() => {
    document.body.innerHTML = '<div id="listContainer"></div>';
  });

  test('deve gerar o HTML da tabela com os dados das tarefas', () => {
    renderList(mockTasks);
    const container = document.getElementById('listContainer');
    
    expect(container.innerHTML).toContain('Tarefa Teste');
    expect(container.innerHTML).toContain('João');
    expect(container.innerHTML).toContain('high');
  });

  test('deve disparar evento de clique para abrir modal ao clicar na linha', () => {
    renderList(mockTasks);
    const row = document.querySelector('tr[data-id="1"]');
    const spy = jest.spyOn(window, 'openTaskModal'); // Assumindo função global existente
    
    row.click();
    expect(spy).toHaveBeenCalledWith(1);
  });
});