import { sanitize } from './utils.js';

let tasksArray = [];

/**
 * Alterna a visualização entre Calendário e Lista
 */
export function toggleView(viewType) {
  const calendarView = document.getElementById('calendar-view');
  const listView = document.getElementById('list-view');

  if (viewType === 'list') {
    calendarView.style.display = 'none';
    listView.style.display = 'block';
    renderListView(tasksArray);
  } else {
    calendarView.style.display = 'block';
    listView.style.display = 'none';
  }
}

/**
 * Renderiza a lista de tarefas no DOM
 */
export function renderListView(tasks) {
  const container = document.getElementById('list-view');
  
  if (!tasks || tasks.length === 0) {
    container.innerHTML = '<p class="empty-state">Nenhuma tarefa encontrada</p>';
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
    html += `
      <tr>
        <td>${sanitize(task.title)}</td>
        <td>${sanitize(task.responsible || '-')}</td>
        <td>${sanitize(task.start_date || '-')}</td>
        <td>${sanitize(task.priority || '-')}</td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

// Inicialização de estado global
export function setTasks(tasks) {
  tasksArray = tasks;
}