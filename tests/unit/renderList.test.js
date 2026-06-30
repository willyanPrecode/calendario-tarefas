import { renderList } from '../../src/main.js';

describe('Camada 1: Unidade - renderList()', () => {
  document.body.innerHTML = '<div id="listContainer"></div>';
  const mockTasks = [
    { title: 'Tarefa 1', responsible: 'João', start_date: '2023-10-01', priority: 'alta', recurrence: null },
    { title: 'Tarefa 2', responsible: 'Maria', start_date: '2023-10-02', priority: 'baixa', recurrence: 'diaria' }
  ];

  test('deve injetar elementos no DOM com base nas tarefas', () => {
    renderList(mockTasks);
    const container = document.getElementById('listContainer');
    expect(container.querySelectorAll('tr').length).toBeGreaterThan(0);
    expect(container.innerHTML).toContain('Tarefa 1');
  });

  test('deve lidar com array vazio sem exceções', () => {
    expect(() => renderList([])).not.toThrow();
    expect(document.getElementById('listContainer').innerHTML).toBe('');
  });
});