(function () {
  'use strict';

  // Imagem provisória: é a mesma que o cardápio antigo usava, para não inventar arquivos novos.
  var IMAGEM_PADRAO = 'https://tse2.mm.bing.net/th/id/OIP.XryNT2cHGrBVP26JH4kzcwHaGG?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';

  // Estes pratos só entram na primeira abertura. Depois, o dono edita a lista salva.
  var PRATOS_INICIAIS = [
    {
      id: 'bolinho-de-bacalhau',
      nome: 'Bolinho de bacalhau',
      descricao: 'Bolinhos fritos de bacalhau desfiado com batata.',
      preco: 28,
      categoria: 'Entradas',
      alergenos: [
        { nome: 'peixe', acao: 'remover' },
        { nome: 'ovo', acao: 'trocar' },
        { nome: 'glúten', acao: 'remover' }
      ],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'salada-de-folhas',
      nome: 'Salada de folhas',
      descricao: 'Mix de folhas verdes com tomate-cereja e molho de ervas.',
      preco: 22,
      categoria: 'Entradas',
      alergenos: [],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'moqueca-de-peixe',
      nome: 'Moqueca de peixe',
      descricao: 'Peixe cozido no leite de coco com pimentões.',
      preco: 48,
      categoria: 'Pratos principais',
      alergenos: [
        { nome: 'peixe', acao: 'remover' },
        { nome: 'coentro', acao: 'trocar' }
      ],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'macarrao-ao-molho-branco',
      nome: 'Macarrão ao molho branco',
      descricao: 'Massa com molho cremoso de leite e queijo.',
      preco: 36,
      categoria: 'Pratos principais',
      alergenos: [
        { nome: 'glúten', acao: 'trocar' },
        { nome: 'leite', acao: 'trocar' }
      ],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'pudim-de-leite',
      nome: 'Pudim de leite',
      descricao: 'Pudim cremoso com calda de caramelo.',
      preco: 16,
      categoria: 'Sobremesas',
      alergenos: [
        { nome: 'leite', acao: 'remover' },
        { nome: 'ovo', acao: 'remover' }
      ],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'brigadeiro-de-colher',
      nome: 'Brigadeiro de colher',
      descricao: 'Brigadeiro cremoso servido na taça com granulado.',
      preco: 14,
      categoria: 'Sobremesas',
      alergenos: [
        { nome: 'leite', acao: 'trocar' },
        { nome: 'amendoim', acao: 'remover' }
      ],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'suco-de-laranja',
      nome: 'Suco de laranja',
      descricao: 'Suco natural, sem açúcar adicionado.',
      preco: 9,
      categoria: 'Bebidas',
      alergenos: [],
      imagem: IMAGEM_PADRAO
    },
    {
      id: 'vitamina-de-banana',
      nome: 'Vitamina de banana',
      descricao: 'Banana batida com leite e aveia.',
      preco: 12,
      categoria: 'Bebidas',
      alergenos: [
        { nome: 'leite', acao: 'trocar' },
        { nome: 'glúten', acao: 'remover' }
      ],
      imagem: IMAGEM_PADRAO
    }
  ];

  function formatarPreco(valor) {
    var numero = Number(valor) || 0;
    return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function textoDoAlergeno(alergeno) {
    var acao = alergeno.acao === 'trocar' ? 'pode trocar' : 'apenas remover';
    return alergeno.nome + ' (' + acao + ')';
  }

  function listaDeAlergenos(prato) {
    if (!prato.alergenos || prato.alergenos.length === 0) {
      return 'nenhum';
    }
    return prato.alergenos.map(textoDoAlergeno).join(', ');
  }

  function criarParagrafo(texto) {
    var paragrafo = document.createElement('p');
    paragrafo.textContent = texto;
    return paragrafo;
  }

  function criarCartao(prato) {
    var artigo = document.createElement('article');
    var titulo = document.createElement('h3');
    var imagem = document.createElement('img');

    artigo.className = 'cartao';
    titulo.textContent = prato.nome;
    imagem.src = prato.imagem || IMAGEM_PADRAO;
    imagem.alt = 'Imagem do prato ' + prato.nome;

    artigo.appendChild(titulo);
    artigo.appendChild(imagem);
    artigo.appendChild(criarParagrafo(prato.descricao || ''));
    artigo.appendChild(criarParagrafo('Preço: ' + formatarPreco(prato.preco)));
    artigo.appendChild(criarParagrafo('Categoria: ' + (prato.categoria || 'não informada')));
    artigo.appendChild(criarParagrafo('Alérgenos: ' + listaDeAlergenos(prato)));

    var botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Adicionar ao pedido';
    botao.dataset.acao = 'adicionar';
    botao.dataset.nome = prato.nome;
    botao.dataset.preco = prato.preco;
    artigo.appendChild(botao);

    return artigo;
  }

  function iniciarCardapio() {
    var container = document.getElementById('cardapio');
    var mensagem = document.getElementById('mensagem-cardapio');

    if (!container || !mensagem) {
      return;
    }

    // Só gravamos os pratos iniciais se a chave nunca existiu. Assim, remover todos os pratos não traz a lista de volta.
    if (!chaveExiste('pratos')) {
      salvarLista('pratos', PRATOS_INICIAIS);
    }

    var pratos = lerLista('pratos');

    // Usamos textContent para limpar, e createElement para montar: nunca misturamos texto do usuário em HTML.
    container.textContent = '';

    if (pratos.length === 0) {
      mensagem.textContent = 'Nenhum prato cadastrado ainda';
      return;
    }

    mensagem.textContent = '';
    pratos.forEach(function (prato) {
      container.appendChild(criarCartao(prato));
    });

    // O preço vem do dado salvo no botão, nunca de um texto lido na tela.
    container.addEventListener('click', function (evento) {
      var botao = evento.target.closest('button[data-acao="adicionar"]');

      if (!botao) {
        return;
      }

      pedidos.adicionarItem(botao.dataset.nome, botao.dataset.preco);
      var textoOriginal = botao.textContent;
      botao.textContent = 'Adicionado!';
      setTimeout(function () {
        botao.textContent = textoOriginal;
      }, 700);
      atualizarResumo();
    });

    atualizarResumo();
  }

  function atualizarResumo() {
    var resumo = document.getElementById('resumo-pedido');

    if (resumo) {
      resumo.textContent = pedidos.textoResumo();
    }
  }

  document.addEventListener('DOMContentLoaded', iniciarCardapio);
})();
