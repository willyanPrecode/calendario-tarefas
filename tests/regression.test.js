/**
 * Testes de regressão para garantir que o calendário original não foi quebrado
 */
describe('Regression: Calendar View', () => {
  test('calendario deve permanecer funcional após a adição da lista', () => {
    const calBtn = document.querySelector('button[data-view="calendar"]');
    calBtn.click();
    
    const calWrap = document.getElementById('cal-wrap');
    expect(calWrap.classList.contains('hidden')).toBe(false);
    
    // Verifica se a biblioteca de calendário ainda está inicializada (exemplo)
    expect(typeof window.calendarInstance).not.toBe('undefined');
  });
});