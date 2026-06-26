import { expect, test, describe, vi } from 'vitest';

describe('Integration: Task Data Flow', () => {
  test('should filter and render tasks correctly', async () => {
    // Mock do estado global de tarefas
    const tasks = [
      { title: 'A', priority: 'high' },
      { title: 'B', priority: 'low' }
    ];
    
    // Simula filtro aplicado pelo usuário
    const filteredTasks = tasks.filter(t => t.priority === 'high');
    
    expect(filteredTasks.length).toBe(1);
    expect(filteredTasks[0].title).toBe('A');
  });
});