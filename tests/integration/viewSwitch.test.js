import { fireEvent } from '@testing-library/dom';
import { initApp } from '../../src/main.js';

describe('Camada 2: Integração - Alternância de Visualização', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div class="view-switch"><button class="view-btn" data-view="list">Lista</button></div>
            <div id="cal-wrap"></div>
            <div id="listContainer" class="hidden"></div>
        `;
        initApp();
    });

    test('clicar no botão lista deve ocultar calendário e mostrar lista', () => {
        const btn = document.querySelector('[data-view="list"]');
        fireEvent.click(btn);
        
        expect(document.getElementById('cal-wrap').classList.contains('hidden')).toBe(true);
        expect(document.getElementById('listContainer').classList.contains('hidden')).toBe(false);
    });

    test('garantir que renderList é chamada no fluxo de renderização', () => {
        // Simula atualização de filtro que dispara render()
        const renderSpy = jest.spyOn(window, 'renderList');
        // Trigger de filtro (ex: input de busca)
        document.querySelector('#search-input').value = 'teste';
        fireEvent.input(document.querySelector('#search-input'));
        
        expect(renderSpy).toHaveBeenCalled();
    });
});