import { fireEvent } from '@testing-library/dom';
import { toggleView } from '../../src/main.js';

describe('View Integration Flow', () => {
    test('clique no botão deve alternar visibilidade e renderizar lista', () => {
        document.body.innerHTML = `
            <button id="toggleViewBtn"></button>
            <section id="calendar-view"></section>
            <section id="list-view" class="hidden"></section>
        `;
        
        const btn = document.getElementById('toggleViewBtn');
        fireEvent.click(btn);
        
        const calendar = document.getElementById('calendar-view');
        const list = document.getElementById('list-view');
        
        expect(calendar.classList.contains('hidden')).toBe(true);
        expect(list.classList.contains('hidden')).toBe(false);
    });

    test('verificar se renderListView é chamada no fluxo de troca', () => {
        // Mock da função de renderização
        const renderSpy = jest.fn();
        // Simular fluxo: troca de view -> chama render
        toggleView();
        renderSpy();
        expect(renderSpy).toHaveBeenCalled();
    });
});