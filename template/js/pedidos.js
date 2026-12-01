(function () {
  'use strict';

  var CHAVE = 'pedidos';

  function formatarPreco(valor) {
    var numero = Number(valor) || 0;
    return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function atualizarDataHora(pedido) {
    pedido.dataHora = new Date().toLocaleString('pt-BR');
  }

  function criarPedido(mesa) {
    return {
      id: 'pedido-' + Date.now(),
      mesa: mesa || 'Mesa 1',
      itens: [],
      total: 0,
      status: 'aberto',
      dataHora: new Date().toLocaleString('pt-BR')
    };
  }

  function gravarPedidos(pedidos) {
    salvarLista(CHAVE, pedidos);
  }

  function buscarPedidoAberto() {
    var pedidos = lerLista(CHAVE);

    for (var i = 0; i < pedidos.length; i += 1) {
      if (pedidos[i].status === 'aberto') {
        return pedidos[i];
      }
    }
    return null;
  }

  function obterPedidoAberto() {
    var pedido = buscarPedidoAberto();

    if (pedido) {
      return pedido;
    }

    pedido = criarPedido('Mesa 1');
    var pedidos = lerLista(CHAVE);
    pedidos.push(pedido);
    gravarPedidos(pedidos);
    return pedido;
  }

  function salvarPedido(pedido) {
    var pedidos = lerLista(CHAVE);

    for (var i = 0; i < pedidos.length; i += 1) {
      if (pedidos[i].id === pedido.id) {
        pedidos[i] = pedido;
        gravarPedidos(pedidos);
        return;
      }
    }

    pedidos.push(pedido);
    gravarPedidos(pedidos);
  }

  function calcularTotal(pedido) {
    var total = 0;

    pedido.itens.forEach(function (item) {
      total += item.preco * item.quantidade;
    });

    pedido.total = total;
    return total;
  }

  function adicionarItem(nome, preco) {
    var pedido = obterPedidoAberto();
    var precoNumero = Number(preco) || 0;
    var encontrou = false;

    pedido.itens.forEach(function (item) {
      if (item.nome === nome) {
        item.quantidade += 1;
        encontrou = true;
      }
    });

    if (!encontrou) {
      pedido.itens.push({ nome: nome, preco: precoNumero, quantidade: 1 });
    }

    calcularTotal(pedido);
    atualizarDataHora(pedido);
    salvarPedido(pedido);
    return pedido;
  }

  function textoResumo() {
    var pedido = buscarPedidoAberto();

    if (!pedido || pedido.itens.length === 0) {
      return 'Nenhum pedido aberto ainda.';
    }

    return 'Itens: ' + pedido.itens.length + ' | Total: ' + formatarPreco(pedido.total);
  }

  function salvarMesa(mesa) {
    var pedido = obterPedidoAberto();
    pedido.mesa = mesa || 'Mesa 1';
    atualizarDataHora(pedido);
    salvarPedido(pedido);
  }

  function enviarPedido() {
    var pedido = buscarPedidoAberto();

    if (!pedido || pedido.itens.length === 0) {
      return 'Adicione itens ao pedido antes de enviar.';
    }

    pedido.status = 'enviado';
    atualizarDataHora(pedido);
    salvarPedido(pedido);
    return 'Pedido enviado para a cozinha.';
  }

  function finalizarPedido(id) {
    var pedidos = lerLista(CHAVE);

    for (var i = 0; i < pedidos.length; i += 1) {
      if (pedidos[i].id === id && pedidos[i].status === 'enviado') {
        pedidos[i].status = 'finalizado';
        atualizarDataHora(pedidos[i]);
      }
    }

    gravarPedidos(pedidos);
  }

  function limparPedido() {
    // Limpar apaga itens, então pedimos confirmação antes.
    if (!window.confirm('Limpar o pedido aberto?')) {
      return false;
    }

    var pedidos = lerLista(CHAVE).filter(function (pedido) {
      return pedido.status !== 'aberto';
    });

    gravarPedidos(pedidos);
    return true;
  }

  function obterPorStatus(status) {
    return lerLista(CHAVE).filter(function (pedido) {
      return pedido.status === status;
    });
  }

  function mostrarMensagem(id, texto) {
    document.getElementById(id).textContent = texto;
  }

  function criarCelula(texto) {
    var celula = document.createElement('td');
    celula.textContent = texto;
    return celula;
  }

  function criarLinhaVazia(colunas, texto) {
    var linha = document.createElement('tr');
    var celula = document.createElement('td');
    celula.className = 'vazio';
    celula.colSpan = colunas;
    celula.textContent = texto;
    linha.appendChild(celula);
    return linha;
  }

  function definirTotal(id, valor) {
    var campo = document.getElementById(id);
    var forte = document.createElement('strong');
    campo.textContent = '';
    forte.textContent = formatarPreco(valor);
    campo.appendChild(forte);
  }

  function textoItens(pedido) {
    if (!pedido.itens || pedido.itens.length === 0) {
      return 'nenhum';
    }
    return pedido.itens.map(function (item) {
      return item.nome + ' x' + item.quantidade;
    }).join(', ');
  }

  function renderizarPedidoAberto() {
    var corpo = document.getElementById('itens-pedido');
    var pedido = buscarPedidoAberto();

    corpo.textContent = '';

    if (!pedido || pedido.itens.length === 0) {
      corpo.appendChild(criarLinhaVazia(4, 'Nenhum pedido aberto no momento.'));
      definirTotal('total-pedido', 0);
      document.getElementById('btn-enviar').disabled = true;
      return;
    }

    document.getElementById('mesa-pedido').value = pedido.mesa || 'Mesa 1';
    document.getElementById('btn-enviar').disabled = false;

    pedido.itens.forEach(function (item) {
      var linha = document.createElement('tr');
      linha.appendChild(criarCelula(item.nome));
      linha.appendChild(criarCelula(item.quantidade));
      linha.appendChild(criarCelula(formatarPreco(item.preco)));
      linha.appendChild(criarCelula(formatarPreco(item.preco * item.quantidade)));
      corpo.appendChild(linha);
    });

    definirTotal('total-pedido', pedido.total);
  }

  function iniciarPaginaPedidos() {
    if (!document.getElementById('itens-pedido')) {
      return;
    }

    renderizarPedidoAberto();

    document.getElementById('btn-salvar-mesa').addEventListener('click', function () {
      salvarMesa(document.getElementById('mesa-pedido').value.trim());
      mostrarMensagem('mensagem-pedido', 'Mesa salva.');
    });

    document.getElementById('btn-enviar').addEventListener('click', function () {
      mostrarMensagem('mensagem-pedido', enviarPedido());
      renderizarPedidoAberto();
    });

    document.getElementById('btn-limpar').addEventListener('click', function () {
      if (limparPedido()) {
        mostrarMensagem('mensagem-pedido', 'Pedido limpo.');
        renderizarPedidoAberto();
      }
    });
  }

  function criarBotaoFinalizar(id) {
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Finalizar';
    botao.dataset.id = id;
    return botao;
  }

  function renderizarPainel() {
    var enviados = document.getElementById('pedidos-enviados');
    var historico = document.getElementById('historico-pedidos');

    enviados.textContent = '';
    historico.textContent = '';

    var pedidosEnviados = obterPorStatus('enviado');
    var pedidosFinalizados = obterPorStatus('finalizado');

    if (pedidosEnviados.length === 0) {
      enviados.appendChild(criarLinhaVazia(5, 'Nenhum pedido enviado no momento.'));
    }

    pedidosEnviados.forEach(function (pedido) {
      var linha = document.createElement('tr');
      linha.appendChild(criarCelula(pedido.mesa || 'Mesa 1'));
      linha.appendChild(criarCelula(textoItens(pedido)));
      linha.appendChild(criarCelula(formatarPreco(pedido.total)));
      linha.appendChild(criarCelula(pedido.dataHora || ''));

      var acoes = document.createElement('td');
      acoes.appendChild(criarBotaoFinalizar(pedido.id));
      linha.appendChild(acoes);
      enviados.appendChild(linha);
    });

    if (pedidosFinalizados.length === 0) {
      historico.appendChild(criarLinhaVazia(4, 'Nenhum pedido finalizado ainda.'));
    }

    pedidosFinalizados.forEach(function (pedido) {
      var linha = document.createElement('tr');
      linha.appendChild(criarCelula(pedido.mesa || 'Mesa 1'));
      linha.appendChild(criarCelula(textoItens(pedido)));
      linha.appendChild(criarCelula(formatarPreco(pedido.total)));
      linha.appendChild(criarCelula(pedido.dataHora || ''));
      historico.appendChild(linha);
    });
  }

  function iniciarPainel() {
    if (!document.getElementById('pedidos-enviados')) {
      return;
    }

    renderizarPainel();

    document.getElementById('pedidos-enviados').addEventListener('click', function (evento) {
      var botao = evento.target.closest('button[data-id]');
      if (botao) {
        finalizarPedido(botao.dataset.id);
        mostrarMensagem('mensagem-painel', 'Pedido finalizado e movido para o histórico.');
        renderizarPainel();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarPaginaPedidos();
    iniciarPainel();
  });

  window.pedidos = {
    adicionarItem: adicionarItem,
    buscarPedidoAberto: buscarPedidoAberto,
    enviarPedido: enviarPedido,
    finalizarPedido: finalizarPedido,
    formatarPreco: formatarPreco,
    limparPedido: limparPedido,
    obterPedidoAberto: obterPedidoAberto,
    obterPorStatus: obterPorStatus,
    salvarMesa: salvarMesa,
    textoResumo: textoResumo
  };
})();
