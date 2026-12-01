(function () {
  'use strict';

  var CAMPOS_CEP = {
    cep: 'cep-funcionario',
    botao: 'btn-buscar-cep-funcionario',
    mensagem: 'mensagem-funcionario',
    logradouro: 'logradouro-funcionario',
    bairro: 'bairro-funcionario',
    cidade: 'cidade-funcionario',
    uf: 'uf-funcionario'
  };

  function mostrarMensagem(texto) {
    document.getElementById('mensagem-funcionario').textContent = texto;
  }

  function obterValor(id) {
    return document.getElementById(id).value.trim();
  }

  function enderecoFoiBuscado() {
    // O número é digitado à mão, mas rua, cidade e UF precisam vir da busca.
    return obterValor('logradouro-funcionario') !== '' &&
      obterValor('cidade-funcionario') !== '' &&
      obterValor('uf-funcionario') !== '';
  }

  function emailJaExiste(email) {
    var funcionarios = lerLista('funcionarios');
    var emailDigitado = email.toLowerCase();

    return funcionarios.some(function (funcionario) {
      return String(funcionario.email).toLowerCase() === emailDigitado;
    });
  }

  function validarFormulario() {
    var erros = [];
    var email = obterValor('email-funcionario');

    if (obterValor('nome-funcionario').length < 3) {
      erros.push('Informe o nome completo.');
    }
    if (!email.includes('@')) {
      erros.push('Informe um e-mail válido.');
    }
    if (emailJaExiste(email)) {
      erros.push('Este e-mail já está cadastrado.');
    }
    if (!obterValor('telefone-funcionario')) {
      erros.push('Informe o telefone.');
    }
    if (!obterValor('cargo-funcionario')) {
      erros.push('Escolha um cargo.');
    }
    if (!obterValor('data-admissao')) {
      erros.push('Informe a data de admissão.');
    }
    if (!obterValor('numero-funcionario')) {
      erros.push('Informe o número do endereço.');
    }
    if (!enderecoFoiBuscado()) {
      erros.push('Busque um CEP válido antes de cadastrar');
    }

    return erros;
  }

  function adicionarFuncionario() {
    var funcionarios = lerLista('funcionarios');

    funcionarios.push({
      id: 'funcionario-' + Date.now(),
      nome: obterValor('nome-funcionario'),
      email: obterValor('email-funcionario'),
      telefone: obterValor('telefone-funcionario'),
      cargo: obterValor('cargo-funcionario'),
      dataAdmissao: obterValor('data-admissao'),
      cep: obterValor('cep-funcionario'),
      logradouro: obterValor('logradouro-funcionario'),
      bairro: obterValor('bairro-funcionario'),
      cidade: obterValor('cidade-funcionario'),
      uf: obterValor('uf-funcionario'),
      numero: obterValor('numero-funcionario'),
      complemento: obterValor('complemento-funcionario')
    });

    salvarLista('funcionarios', funcionarios);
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

  function listarFuncionarios() {
    var corpo = document.getElementById('lista-funcionarios');
    var funcionarios = lerLista('funcionarios');

    corpo.textContent = '';

    if (funcionarios.length === 0) {
      var linhaVazia = document.createElement('tr');
      var celulaVazia = document.createElement('td');
      celulaVazia.className = 'vazio';
      celulaVazia.colSpan = 5;
      celulaVazia.textContent = 'Nenhum funcionário cadastrado ainda.';
      linhaVazia.appendChild(celulaVazia);
      corpo.appendChild(linhaVazia);
      return;
    }

    funcionarios.forEach(function (funcionario) {
      var linha = document.createElement('tr');
      linha.appendChild(criarCelula(funcionario.nome));
      linha.appendChild(criarCelula(funcionario.email));
      linha.appendChild(criarCelula(funcionario.cargo));
      linha.appendChild(criarCelula(funcionario.cidade));

      var acoes = document.createElement('td');
      acoes.appendChild(criarBotaoRemover(funcionario.id));
      linha.appendChild(acoes);
      corpo.appendChild(linha);
    });
  }

  function removerFuncionario(id) {
    // Excluir é permanente no navegador, então pedimos confirmação.
    if (!window.confirm('Remover este funcionário da lista?')) {
      return;
    }

    var funcionarios = lerLista('funcionarios').filter(function (funcionario) {
      return String(funcionario.id) !== String(id);
    });

    salvarLista('funcionarios', funcionarios);
    listarFuncionarios();
    mostrarMensagem('Funcionário removido.');
  }

  function aoEnviarFormulario(evento) {
    evento.preventDefault();

    var erros = validarFormulario();

    if (erros.length > 0) {
      mostrarMensagem(erros.join(' '));
      return;
    }

    adicionarFuncionario();
    document.getElementById('form-funcionario').reset();
    listarFuncionarios();
    mostrarMensagem('Funcionário cadastrado com sucesso.');
  }

  function iniciar() {
    var corpo = document.getElementById('lista-funcionarios');
    var form = document.getElementById('form-funcionario');

    if (!corpo || !form) {
      return;
    }

    // A mesma função de CEP serve para qualquer formulário: basta passar os ids.
    ligarBuscaCep(CAMPOS_CEP);
    form.addEventListener('submit', aoEnviarFormulario);
    corpo.addEventListener('click', function (evento) {
      var botao = evento.target.closest('button[data-id]');
      if (botao) {
        removerFuncionario(botao.dataset.id);
      }
    });
    listarFuncionarios();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
