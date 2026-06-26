/**
 * Serviço de API para interação com Supabase
 */
export async function fetchTasks(workspaceId, supabaseClient) {
  try {
    const { data, error } = await supabaseClient
      .from('tasks')
      .select('*')
      .eq('workspace_id', workspaceId);

    if (error) {
      console.error('Erro ao buscar tarefas:', error);
      return null;
    }

    return data;
  } catch (err) {
    console.error('Erro inesperado na requisição:', err);
    return null;
  }
}