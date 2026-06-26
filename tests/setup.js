// Mock global para funções de utilidade se necessário
global.esc = (str) => {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
};

global.fmt = (date) => new Date(date).toLocaleDateString();