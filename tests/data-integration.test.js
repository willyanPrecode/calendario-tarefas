import { fetchTasks } from '../src/api.js';

describe('Integração de Dados', () => {
  test('deve retornar tarefas do workspace ativo', async () => {
    // Mock do Supabase client
    const mockSupabase = {
      from: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockResolvedValue({
        data: [{ id: 1, title: 'Tarefa 1' }],
        error: null
      })
    };

    const result = await fetchTasks('workspace-123', mockSupabase);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Tarefa 1');
  });

  test('deve lidar com erro de conexão do Supabase', async () => {
    const mockSupabase = {
      from: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      eq: jest.fn().mockResolvedValue({ data: null, error: 'Erro de rede' })
    };

    const result = await fetchTasks('workspace-123', mockSupabase);
    expect(result).toBeNull();
  });
});