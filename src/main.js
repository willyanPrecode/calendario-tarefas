// Função de escape para segurança (XSS)
const esc = (str) => {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
};

// Renderização da lista
function renderListView(tasks) {
  const container = document.getElementById('list-view');
  container.innerHTML = tasks.map(task => `
    <div class="task-list-item priority-${task.priority}">
      <span>${esc(task.title)}</span>
      <span>${esc(task.responsible || 'N/A')}</span>
      <span>${task.start_date}</span>
      <span>${task.priority}</span>
    </div>
  `).join('');
}

// Gerenciamento de troca de view
document.querySelectorAll('.view-switch button').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const view = e.target.dataset.view;
    
    // UI Toggle
    document.getElementById('calendar-view').classList.toggle('hidden', view !== 'calendar');
    document.getElementById('list-view').classList.toggle('hidden', view !== 'list');
    
    // Atualiza estado e re-renderiza se necessário
    if (view === 'list') {
      renderListView(window.currentFilteredTasks);
    }
  });
});