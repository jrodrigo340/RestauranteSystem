(function () {
  'use strict';

  // AVISO: não há login nesta etapa. As páginas do dono só separam telas, não protegem dados.
  // Este é o único arquivo que acessa o localStorage diretamente. Assim, se a forma de salvar mudar,
  // a mudança fica concentrada aqui e os outros arquivos continuam iguais.

  function salvarLista(chave, lista) {
    try {
      localStorage.setItem(chave, JSON.stringify(lista));
      return true;
    } catch (erro) {
      return false;
    }
  }

  function chaveExiste(chave) {
    try {
      return localStorage.getItem(chave) !== null;
    } catch (erro) {
      return false;
    }
  }

  function lerLista(chave) {
    try {
      var dados = localStorage.getItem(chave);

      if (dados === null) {
        return [];
      }

      var lista = JSON.parse(dados);

      // Um JSON corrompido não pode quebrar a página: devolvemos uma lista vazia.
      return Array.isArray(lista) ? lista : [];
    } catch (erro) {
      return [];
    }
  }

  window.chaveExiste = chaveExiste;
  window.lerLista = lerLista;
  window.salvarLista = salvarLista;
})();
