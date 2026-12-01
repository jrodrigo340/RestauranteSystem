(function () {
  'use strict';

  function mostrarMensagem(texto) {
    document.getElementById('mensagem-pratos').textContent = texto;
  }

  function obterValor(id) {
    return document.getElementById(id).value.trim();
  }

  function formatarPreco(valor) {
    var numero = Number(valor) || 0;
    return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function alternarRadios(grupo) {
    var caixa = grupo.querySelector('input[type="checkbox"]');
    var radios = grupo.querySelectorAll('input[type="radio"]');

    // Um radio sem alérgeno marcado não faz sentido, então ele fica desligado.
    for (var i = 0; i < radios.length; i += 1) {
      radios[i].disabled = !caixa.checked;
      if (!caixa.checked) {
        radios[i].checked = false;
      }
    }
  }

  function iniciarAlergenos() {
    var grupos = document.querySelectorAll('fieldset[data-alergeno]');
    for (var i = 0; i < grupos.length; i += 1) {
      alternarRadios(grupos[i]);
      grupos[i].querySelector('input[type="checkbox"]').addEventListener('change', function () {
        alternarRadios(this.closest('fieldset[data-alergeno]'));
      });
    }
  }

  function obterAlergenos() {
    var grupos = document.querySelectorAll('fieldset[data-alergeno]');
    var alergenos = [];

    for (var i = 0; i < grupos.length; i += 1) {
      var grupo = grupos[i];
      var caixa = grupo.querySelector('input[type="checkbox"]');

      // Só entram na lista os alérgenos que o usuário marcou.
      if (!caixa.checked) {
        continue;
      }

      var acao = grupo.querySelector('input[type="radio"]:checked');
      if (!acao) {
        return null;
      }

      alergenos.push({ nome: grupo.dataset.alergeno, acao: acao.value });
    }

    return alergenos;
  }

  function validarFormulario() {
    var erros = [];
    var nome = obterValor('nome-prato');
    var descricao = obterValor('descricao-prato');
    var preco = Number(obterValor('preco-prato'));
    var categoria = obterValor('categoria-prato');
    var alergenos = obterAlergenos();

    if (nome.length < 3) {
      erros.push('Informe o nome do prato com pelo menos 3 letras.');
    }
    if (!isFinite(preco) || preco < 0.01) {
      erros.push('Informe um preço maior que zero.');
    }
    if (!categoria) {
      erros.push('Escolha uma categoria.');
    }
    if (descricao.length < 10) {
      erros.push('Escreva uma descrição com pelo menos 10 caracteres.');
    }
    if (alergenos === null) {
      erros.push('Escolha "pode trocar" ou "apenas remover" para cada alérgeno marcado.');
      alergenos = [];
    }

    return { erros: erros, alergenos: alergenos };
  }

  function adicionarPrato(alergenos) {
    var pratos = lerLista('pratos');

    // A imagem fica vazia aqui; o cardápio usa a imagem provisória quando não há uma própria.
    pratos.push({
      id: 'prato-' + Date.now(),
      nome: obterValor('nome-prato'),
      descricao: obterValor('descricao-prato'),
      preco: Number(obterValor('preco-prato')),
      categoria: obterValor('categoria-prato'),
      alergenos: alergenos,
      imagem: ''
    });

    salvarLista('pratos', pratos);
  }

  function criarCelula(texto) {
    var celula = document.createElement('td');
    celula.textContent = texto;
    return celula;
  }

  function criarBotaoRemover(id) {
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Remover';
    botao.dataset.id = id;
    return botao;
  }

  function textoAlergenos(prato) {
    if (!prato.alergenos || prato.alergenos.length === 0) {
      return 'nenhum';
    }
    return prato.alergenos.map(function (alergeno) {
      var acao = alergeno.acao === 'trocar' ? 'pode trocar' : 'apenas remover';
      return alergeno.nome + ' (' + acao + ')';
    }).join(', ');
  }

  function listarPratos() {
    var corpo = document.getElementById('lista-pratos');
    var pratos = lerLista('pratos');

    corpo.textContent = '';

    if (pratos.length === 0) {
      var linhaVazia = document.createElement('tr');
      var celulaVazia = document.createElement('td');
      celulaVazia.className = 'vazio';
      celulaVazia.colSpan = 5;
      celulaVazia.textContent = 'Nenhum prato cadastrado ainda.';
      linhaVazia.appendChild(celulaVazia);
      corpo.appendChild(linhaVazia);
      return;
    }

    pratos.forEach(function (prato) {
      var linha = document.createElement('tr');
      linha.appendChild(criarCelula(prato.nome));
      linha.appendChild(criarCelula(prato.categoria));
      linha.appendChild(criarCelula(formatarPreco(prato.preco)));
      linha.appendChild(criarCelula(textoAlergenos(prato)));

      var acoes = document.createElement('td');
      acoes.appendChild(criarBotaoRemover(prato.id));
      linha.appendChild(acoes);
      corpo.appendChild(linha);
    });
  }

  function removerPrato(id) {
    // Apagar é irreversível no navegador, então pedimos confirmação.
    if (!window.confirm('Remover este prato do cardápio?')) {
      return;
    }

    var pratos = lerLista('pratos').filter(function (prato) {
      return String(prato.id) !== String(id);
    });

    salvarLista('pratos', pratos);
    listarPratos();
    mostrarMensagem('Prato removido.');
  }

  function aoEnviarFormulario(evento) {
    evento.preventDefault();

    var resultado = validarFormulario();

    if (resultado.erros.length > 0) {
      mostrarMensagem(resultado.erros.join(' '));
      return;
    }

    adicionarPrato(resultado.alergenos);
    document.getElementById('form-prato').reset();
    iniciarAlergenos();
    listarPratos();
    mostrarMensagem('Prato cadastrado com sucesso.');
  }

  function iniciar() {
    var corpo = document.getElementById('lista-pratos');
    var form = document.getElementById('form-prato');

    if (!corpo || !form) {
      return;
    }

    iniciarAlergenos();
    form.addEventListener('submit', aoEnviarFormulario);
    corpo.addEventListener('click', function (evento) {
      var botao = evento.target.closest('button[data-id]');
      if (botao) {
        removerPrato(botao.dataset.id);
      }
    });
    listarPratos();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
