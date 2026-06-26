import { applyFilters } from '../src/main.js';

describe('Integration: Filter to List View', () => {
  test('deve manter o estado do filtro ao renderizar a lista', () => {
    const allTasks = [
      { title: 'A', priority: 'high' },
      { title: 'B', priority: 'low' }
    ];
    
    // Simula filtro de prioridade alta
    const filtered = applyFilters(allTasks, { priority: 'high' });
    
    // Verifica se a lista resultante contém apenas o item filtrado
    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe('A');
  });
});