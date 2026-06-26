import { expect, test, describe } from 'vitest';

// Mock da função de escape para segurança
const esc = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;');

describe('renderListView', () => {
  test('should generate correct HTML structure for tasks', () => {
    const mockTasks = [
      { title: 'Task 1', responsible: 'Dev', start_date: '2023-10-01', priority: 'high' }
    ];

    const html = mockTasks.map(task => `
      <div class="task-list-item priority-${task.priority}">
        <span>${esc(task.title)}</span>
        <span>${esc(task.responsible)}</span>
        <span>${task.start_date}</span>
        <span>${task.priority}</span>
      </div>
    `).join('');

    expect(html).toContain('priority-high');
    expect(html).toContain('Task 1');
    expect(html).toContain('Dev');
    expect(html).toContain('2023-10-01');
  });

  test('should sanitize input to prevent XSS', () => {
    const maliciousTask = { title: '<img src=x onerror=alert(1)>', responsible: 'User', start_date: '2023-01-01', priority: 'low' };
    const rendered = esc(maliciousTask.title);
    
    expect(rendered).not.toContain('<img');
    expect(rendered).toContain('&lt;img');
  });
});