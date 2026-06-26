import { renderList } from '../src/main.js';

describe('Security - XSS Prevention', () => {
  test('renderList deve sanitizar entradas de texto', () => {
    window.currentTasks = [{ 
      title: '<script>alert("xss")</script>', 
      responsible: 'User', 
      due_date: '2023-01-01', 
      priority: 'Low' 
    }];
    
    document.body.innerHTML = '<section id="list-view-container"></section>';
    renderList();
    
    const container = document.getElementById('list-view-container');
    expect(container.innerHTML).not.toContain('<script>');
    expect(container.innerHTML).toContain('&lt;script&gt;');
  });
});