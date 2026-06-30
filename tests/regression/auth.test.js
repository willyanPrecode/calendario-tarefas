import { supabase } from '../../src/supabaseClient.js';

describe('Regressão: Funcionalidades Existentes', () => {
  test('supabaseClient deve permanecer intacto', () => {
    // Verifica se o objeto de conexão ainda existe e não foi modificado
    expect(supabase).toBeDefined();
    expect(typeof supabase.from).toBe('function');
  });

  test('calendário deve ser a visualização padrão inicial', () => {
    // Verifica se o estado inicial não foi alterado para quebrar o layout antigo
    const calWrap = document.querySelector('.cal-wrap');
    expect(calWrap).not.toBeNull();
    expect(calWrap.classList.contains('hidden')).toBe(false);
  });
});