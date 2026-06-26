// Estado global
window.currentView = 'calendar'; // 'calendar' | 'list'

// Função de escape para prevenir XSS
function esc(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Alternar visualização
window.toggleView = function() {
  currentView = currentView === 'calendar' ? 'list' : 'calendar';
  render();
};

// Renderizar lista
export function renderList() {
  const container = document.getElementById('list-body');
  container.innerHTML = window.currentTasks.map(task => `
    <tr>
      <td>${esc(task.title)}</td>
      <td>${esc(task.responsible || 'N/A')}</td>
      <td>${esc(task.due_date)}</td>
      <td>${esc(task.priority)}</td>
    </tr>
  `).join('');
}

// Função principal de renderização
export function render() {
  const calWrap = document.getElementById('cal-wrap');
  const listWrap = document.getElementById('list-view-container');
  const btn = document.getElementById('view-toggle');

  if (currentView === 'list') {
    calWrap.classList.add('hidden');
    listWrap.classList.remove('hidden');
    btn.textContent = 'Ver Calendário';
    renderList();
  } else {
    calWrap.classList.remove('hidden');
    listWrap.classList.add('hidden');
    btn.textContent = 'Ver Lista';
    // Lógica existente de renderização de calendário...
  }
}