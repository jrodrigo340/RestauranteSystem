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

  function lerLista(chave, listaPadrao) {
    try {
      var dados = localStorage.getItem(chave);

      // Se a chave nunca existiu, gravamos a lista inicial para não repetir a cópia em todo arquivo.
      if (dados === null) {
        var padrao = listaPadrao || [];
        salvarLista(chave, padrao);
        return padrao.slice();
      }

      var lista = JSON.parse(dados);

      // Um JSON corrompido não pode quebrar a página: devolvemos uma lista vazia.
      return Array.isArray(lista) ? lista : [];
    } catch (erro) {
      return [];
    }
  }

  window.lerLista = lerLista;
  window.salvarLista = salvarLista;
})();
