(function () {
  'use strict';

  function mostrarMensagem(idMensagem, texto) {
    document.getElementById(idMensagem).textContent = texto;
  }

  function limparCampos(campos) {
    var ids = [campos.logradouro, campos.bairro, campos.cidade, campos.uf];
    ids.forEach(function (id) {
      document.getElementById(id).value = '';
    });
  }

  function preencherCampos(campos, dados) {
    document.getElementById(campos.logradouro).value = dados.logradouro || '';
    document.getElementById(campos.bairro).value = dados.bairro || '';
    document.getElementById(campos.cidade).value = dados.localidade || '';
    document.getElementById(campos.uf).value = dados.uf || '';
  }

  function mostrarCarregando(campos, estaBuscando) {
    var botao = document.getElementById(campos.botao);

    botao.disabled = estaBuscando;
    botao.textContent = estaBuscando ? 'Buscando...' : 'Buscar';

    if (estaBuscando) {
      mostrarMensagem(campos.mensagem, 'Buscando...');
    }
  }

  // async/await deixa a espera da API mais fácil de ler do que uma cadeia de then.
  async function buscarCep(campos) {
    var botao = document.getElementById(campos.botao);

    // Se já existe uma busca andando, não chamamos a API duas vezes.
    if (!botao || botao.disabled) {
      return;
    }

    var campoCep = document.getElementById(campos.cep);
    var cep = campoCep.value.replace(/\D/g, '');

    // Cada busca começa limpa, para não misturar endereço antigo com novo.
    mostrarMensagem(campos.mensagem, '');
    limparCampos(campos);

    // Com menos de 8 dígitos a ViaCEP pode responder HTTP 400.
    // Validamos antes do fetch e avisamos na tela, sem depender da API.
    if (cep.length !== 8) {
      mostrarMensagem(campos.mensagem, 'Digite os 8 números do CEP antes de buscar.');
      return;
    }

    try {
      mostrarCarregando(campos, true);

      var resposta = await fetch('https://viacep.com.br/ws/' + cep + '/json/');

      if (!resposta.ok) {
        throw new Error('Falha na consulta: HTTP ' + resposta.status);
      }

      var dados = await resposta.json();

      // CEP válido, mas inexistente, volta HTTP 200 com {"erro": true}.
      // Por isso checar somente resposta.ok não basta.
      if (dados.erro) {
        mostrarMensagem(campos.mensagem, 'CEP não encontrado. Confira o número digitado.');
        return;
      }

      preencherCampos(campos, dados);
      mostrarMensagem(campos.mensagem, 'Endereço encontrado.');
    } catch (erro) {
      // O catch cobre falta de internet e qualquer falha de fetch.
      mostrarMensagem(campos.mensagem, 'Não foi possível consultar o CEP. Verifique a conexão e tente de novo.');
    } finally {
      // O finally roda mesmo com erro: o botão nunca fica travado em "Buscando...".
      mostrarCarregando(campos, false);
    }
  }

  function ligarBuscaCep(campos) {
    var campoCep = document.getElementById(campos.cep);
    var botao = document.getElementById(campos.botao);

    if (!campoCep || !botao) {
      return;
    }

    botao.addEventListener('click', function () {
      buscarCep(campos);
    });

    // O campo está dentro de um formulário, então o Enter poderia enviar tudo.
    // Chamamos buscarCep() direto e impedimos esse envio.
    campoCep.addEventListener('keydown', function (evento) {
      if (evento.key === 'Enter') {
        evento.preventDefault();
        buscarCep(campos);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Compatibilidade com o formulário antigo até ele ser removido na reorganização.
    if (document.getElementById('cep') && document.getElementById('btn-buscar-cep')) {
      ligarBuscaCep({
        cep: 'cep',
        botao: 'btn-buscar-cep',
        mensagem: 'mensagem',
        logradouro: 'logradouro',
        bairro: 'bairro',
        cidade: 'cidade',
        uf: 'uf'
      });
    }
  });

  window.buscarCep = buscarCep;
  window.ligarBuscaCep = ligarBuscaCep;
})();
