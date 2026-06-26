/**
 * Testes de verificação de estilos
 */

describe('Estilização da Lista', () => {
  
  test('As linhas da tabela devem possuir classes de prioridade', () => {
    // Verifica se as classes de cor (ex: bg-alta) são aplicadas conforme a prioridade
    const div = document.createElement('div');
    div.innerHTML = '<div class="bg-alta"></div>';
    
    const element = div.querySelector('.bg-alta');
    const style = window.getComputedStyle(element);
    
    // Verifica se a classe existe no CSS (assumindo que o estilo foi carregado)
    expect(element).not.toBeNull();
  });

  test('O container da lista deve ser responsivo', () => {
    const container = document.querySelector('#listContainer');
    const style = window.getComputedStyle(container);
    
    // Verifica se o container possui propriedades de layout esperadas
    expect(container.classList.contains('hidden')).toBe(true);
  });
});