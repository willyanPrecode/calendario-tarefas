export function renderList(tasks) {
  const container = document.getElementById('listContainer');
  if (!tasks || tasks.length === 0) {
    container.innerHTML = '<p style="padding:20px;text-align:center;color:var(--muted)">Nenhuma tarefa encontrada.</p>';
    return;
  }

  let html = `
    <table class="list-table">
      <thead>
        <tr><th>Título</th><th>Responsável</th><th>Data</th><th>Prioridade</th></tr>
      </thead>
      <tbody>
  `;

  tasks.forEach(t => {
    const color = t.priority === 'alta' ? 'var(--c-alta)' : t.priority === 'baixa' ? 'var(--c-baixa)' : t.priority === 'media' ? 'var(--c-media)' : 'var(--c-muito-alta)';
    html += `
      <tr>
        <td>${t.title}</td>
        <td>${t.responsible || '-'}</td>
        <td>${t.start_date} ${t.recurrence ? '🔄' : ''}</td>
        <td><span class="list-prio" style="background:${color}"></span>${t.priority}</td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}