// Mock para garantir que o estado de tarefas seja simulado corretamente nos testes
export const mockTasks = [
    { id: 1, title: 'Tarefa A', responsible: 'Dev', start_date: '2023-12-01', priority: 'alta' },
    { id: 2, title: 'Tarefa B', responsible: 'QA', start_date: '2023-12-05', priority: 'baixa' }
];

export const mockSupabase = {
    from: () => ({
        select: () => Promise.resolve({ data: mockTasks, error: null })
    })
};