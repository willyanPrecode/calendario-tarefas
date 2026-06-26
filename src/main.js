import { sanitize } from './utils.js';

let tasksArray = [];

// PRECODE: início
document.addEventListener('DOMContentLoaded', () => {
  const listToggleBtn = document.getElementById('listToggleBtn');
  if (listToggleBtn) {
    listToggleBtn.addEventListener('click', () => {
      const isListVisible = !document.getElementById('list-view').classList.contains('hidden');
      toggleView(isListVisible ? 'calendar' : 'list');
    });
  }
});

export function toggleView(viewType) {
  const calendarView = document.getElementById('calendar-view');
  const listView = document.getElementById('list-view');
  const listToggleBtn = document.getElementById('listToggleBtn');

  if (viewType === 'list') {
    calendarView.classList.add('hidden');
    listView.classList.remove('hidden');
    listToggleBtn.textContent = 'Ver Calendário';
    renderListView(tasksArray);
  } else {
    calendarView.classList.remove('hidden');
    listView.classList.add('hidden');
    listToggleBtn.textContent = 'Ver Lista';
  }
}

export function renderListView(tasks) {
  const container = document.getElementById('list-view');
  
  if (!tasks || tasks.length === 0) {
    container.innerHTML = '<p style="padding:20px; text-align:center; color:var(--muted)">Nenhuma tarefa encontrada</p>';
    return;
  }

  let html = `
    <table class="task-table">
      <thead>
        <tr>
          <th>Título</th>
          <th>Responsável</th>
          <th>Data</th>
          <th>Prioridade</th>
        </tr>
      </thead>
      <tbody>
  `;

  tasks.forEach(task => {
    const priorityClass = `priority-${task.priority || 'baixa'}`;
    html += `
      <tr>
        <td>${sanitize(task.title)}</td>
        <td>${sanitize(task.responsible || '-')}</td>
        <td>${task.start_date ? fmt(task.start_date) : '-'}</td>
        <td><span class="legend-chip ${priorityClass}"></span> ${sanitize(task.priority || '-')}</td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}
// PRECODE: fim

export function setTasks(tasks) {
  tasksArray = tasks;
}