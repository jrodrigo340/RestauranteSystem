# Sistema para Restaurante

Sistema web de restaurante: o cliente vê o cardápio, e o restaurante cadastra os pratos.
Por enquanto, o projeto é só o **front-end** (as telas), feito em HTML.

Este guia é para **quem vai mexer no projeto**. Siga os passos na ordem. Se tiver dúvida, pergunte antes de rodar o comando.

## 1. Onde mexer

Todo o trabalho fica dentro da pasta **`template/`**.

```
repositorio/
├── README.md      ← este guia (não mexa)
└── template/      ← aqui ficam as páginas do site
```

## 2. Cinco palavras para conhecer

| Palavra | O que é |
|---|---|
| **Repositório** | A pasta do projeto, guardada no GitHub. |
| **Branch** | Uma cópia de trabalho só sua. Você mexe nela sem estragar o projeto. |
| **Commit** | Uma "foto" do seu trabalho, com uma mensagem dizendo o que mudou. |
| **Push** | Enviar os seus commits do computador para o GitHub. |
| **Pull Request** | O pedido para juntar a sua branch ao projeto principal. |

A branch **`main`** é a versão oficial. **Ninguém trabalha direto nela.**

## 3. Preparação (faça só uma vez)

1. Instale o **Git** e crie uma conta no **GitHub**.
2. Diga ao Git quem você é (troque pelo seu nome e e-mail):

```
git config --global user.name "Seu Nome"
git config --global user.email "seuemail@exemplo.com"
```

3. Baixe o projeto para o seu computador (troque pelo endereço do repositório):

```
git clone ENDERECO-DO-REPOSITORIO
cd NOME-DA-PASTA
```

## 4. Passo a passo de cada tarefa

Repita estes passos sempre que for fazer algo novo.

**Passo 1: atualize a `main`**

```
git checkout main
git pull origin main
```

**Passo 2: crie a sua branch.** Use um nome curto, em minúsculas, sem acento e com hífen.

```
git checkout -b front-cardapio
```

**Passo 3: trabalhe.** Faça uma parte pequena e vá para o passo 4. Não acumule horas de trabalho.

**Passo 4: veja o que mudou**

```
git status
```

Confira se só aparecem os arquivos que você mexeu.

**Passo 5: escolha o que vai no commit.** Escreva o nome do arquivo.

```
git add template/index.html
```

**Passo 6: faça o commit**

```
git commit -m "feat: cria a página do cardápio"
```

**Passo 7: envie para o GitHub.** Antes, traga as novidades da `main`:

```
git pull origin main
git push -u origin front-cardapio
```

O `-u` só é necessário na primeira vez. Depois, basta `git push`.

**Passo 8: abra o Pull Request.** No GitHub, clique em **Compare & pull request**, escolha a base `main` e preencha:

```
## O que foi feito
(1 ou 2 linhas)

## Como testar
(o que abrir e o que deve aparecer)
```

Depois que o seu pedido for aceito, limpe e comece de novo:

```
git checkout main
git pull origin main
git branch -d front-cardapio
```

## 5. Como escrever a mensagem do commit

Formato: `tipo: o que você fez`

| Tipo | Quando usar |
|---|---|
| `feat` | Algo novo (uma página, um campo) |
| `fix` | Corrigir um erro |
| `docs` | Mexer só em texto ou comentários |

**Bons exemplos**

```
feat: cria a página sobre
fix: corrige o link do menu
docs: atualiza o README
```

**Maus exemplos**

```
ajustes
final
final2
```

Regras rápidas:
- Escreva em português, começando com um verbo (cria, corrige, adiciona).
- **Um commit, uma ideia.** Se precisou usar "e" na mensagem, faça dois commits.
- Todo commit deve deixar o site funcionando.

## 6. O que nunca vai para o GitHub

- Senhas e arquivos `.env`
- Pastas do seu editor (`.vscode/`, `.idea/`)
- Arquivos do sistema (`.DS_Store`)

Se você enviou uma senha por engano, **avise o coordenador na hora**. Apagar o arquivo depois não basta, porque ele fica no histórico.

## 7. Se algo der errado

| Situação | O que fazer |
|---|---|
| Adicionei um arquivo errado (ainda sem commit) | `git restore --staged caminho/do/arquivo` |
| Errei a mensagem do último commit (ainda sem push) | `git commit --amend -m "mensagem certa"` |
| O Git recusou o push | Rode `git pull origin main` e tente de novo |
| Apareceu **conflito** | **Pare** e avise o coordenador |
| Estou na branch errada | Pare e avise o coordenador |

**Nunca** use `git push --force` e nunca apague o trabalho de outra pessoa.

## 8. Resumo

1. Trabalhe só dentro de `template/`.
2. Comece sempre da `main` atualizada.
3. Uma branch para cada tarefa.
4. Commits pequenos, com mensagem `tipo: descrição`.
5. Confira o `git status` antes de cada commit.
6. Dê `git pull` antes do `git push`.
7. Abra um Pull Request pequeno e explique como testar.
8. Deu conflito ou dúvida? Pare e pergunte!
9. <img width="1174" height="482" alt="Captura de tela 2026-11-18 184524" src="https://github.com/user-attachments/assets/2231295b-57fe-4305-b857-b36a8b53a224" />
<img width="1599" height="766" alt="Captura de tela 2026-11-18 184515" src="https://github.com/user-attachments/assets/d2cf75bc-eab8-45f5-914d-2550db9167bf" />

## 9. Testes da consulta de CEP

Preencha a tabela depois de testar cada caso no Thunder Client e no navegador.

| CEP testado | Status HTTP | Resposta | Resultado na tela |
|---|---|---|---|
| Válido: preencher após testar | preencher após testar | preencher após testar | preencher após testar |
| Inexistente: preencher após testar | preencher após testar | preencher após testar | preencher após testar |
| Incompleto: preencher após testar | preencher após testar | preencher após testar | preencher após testar |
| Sem internet: preencher após testar | preencher após testar | preencher após testar | preencher após testar |

### Prints do Thunder Client

Cole aqui os prints dos testes feitos no Thunder Client:

```
preencher após testar
```

## 10. Estrutura do projeto

```
template/
├── index.html              ← página inicial
├── sobre.html              ← texto e equipe do projeto
├── cliente/
│   ├── cardapio.html       ← cardápio e botão de adicionar itens
│   └── meus-pedidos.html   ← pedido aberto, envio e limpeza
├── dono/
│   ├── painel.html         ← pedidos enviados e histórico
│   ├── pratos.html         ← cadastro de pratos
│   └── funcionarios.html   ← cadastro de funcionários com CEP
├── css/
│   ├── base.css            ← cores, botões, formulários e tabelas
│   ├── cliente.css         ← ajustes da área do cliente
│   ├── dono.css            ← ajustes da área do dono
│   └── sobreStyle.css      ← ajustes da página sobre
└── js/
    ├── armazenamento.js    ← único arquivo que acessa o localStorage
    ├── cardapio.js         ← lê os pratos e monta os cartões
    ├── cep.js              ← consulta de CEP para qualquer formulário
    ├── funcionarios.js     ← cadastro e remoção de funcionários
    ├── pedidos.js          ← pedidos com status aberto, enviado e finalizado
    └── pratos.js           ← cadastro e remoção de pratos
```

Os dados ficam salvos no navegador nas chaves `pratos`, `pedidos` e `funcionarios`.
**Não existe login nesta etapa:** as pastas `cliente/` e `dono/` só separam telas; elas não protegem dados.

## 11. Novas funções do projeto

| Arquivo | Funções principais | O que fazem |
|---|---|---|
| `template/js/armazenamento.js` | `chaveExiste`, `lerLista`, `salvarLista` | Verifica se uma chave já existe, lê as listas salvas e grava no `localStorage`. É o único arquivo que acessa o navegador diretamente. |
| `template/js/cep.js` | `ligarBuscaCep`, `buscarCep`, `preencherCampos`, `limparCampos`, `mostrarCarregando` | Consulta o CEP, preenche rua/bairro/cidade/UF, mostra carregamento e trata erros. Serve para o cadastro e para funcionários. |
| `template/js/cardapio.js` | `iniciarCardapio`, `criarCartao`, `listaDeAlergenos`, `atualizarResumo` | Monta os cartões dos pratos salvos, mostra os alérgenos, cria o botão de adicionar e atualiza o resumo do pedido. |
| `template/js/pratos.js` | `validarFormulario`, `adicionarPrato`, `listarPratos`, `removerPrato`, `iniciarAlergenos` | Cadastra e remove pratos, valida os campos e controla as opções de alérgenos. |
| `template/js/funcionarios.js` | `validarFormulario`, `emailJaExiste`, `adicionarFuncionario`, `listarFuncionarios`, `removerFuncionario` | Cadastra funcionários, exige CEP buscado, evita e-mail repetido e permite remover da lista. |
| `template/js/pedidos.js` | `adicionarItem`, `calcularTotal`, `salvarMesa`, `enviarPedido`, `finalizarPedido`, `limparPedido`, `obterPorStatus` | Cria o pedido aberto, soma os itens, muda o status para enviado/finalizado e separa o histórico no painel. |

Também existem funções auxiliares para formatar preço, criar linhas da tabela, montar botões, mostrar mensagens e atualizar a data/hora de cada mudança de status.

## 12. Relatório de mudanças (23/11 a 30/11)

Como vários commits foram enviados juntos, os horários abaixo registram a sequência do trabalho entre as 20h e as 3h da manhã. A ordem segue a ordem dos commits no Git.

| Data e hora | Commit | O que foi feito |
|---|---|---|
| 23/11, 19h44 | `9b2c180` | Base anterior da `main`: mais validação nos valores dos produtos e CSS do pedido. |
| 24/11, 20h12 | `6e2e378` | Adiciona os campos de CEP no cadastro. |
| 24/11, 20h48 | `6cd2c6d` | Adiciona a função de consulta ao CEP. |
| 25/11, 21h15 | `14913ad` | Mostra mensagens de erro na consulta de CEP. |
| 25/11, 22h03 | `d8b971e` | Melhora a busca de CEP com estado de carregamento. |
| 26/11, 00h27 | `fe013be` | Adiciona a seção de testes do CEP no README. |
| 26/11, 20h41 | `14bcb60` | Cria a base compartilhada de estilos e o armazenamento no navegador. |
| 27/11, 21h32 | `e3b4262` | Unifica o cardápio em uma única fonte de dados. |
| 27/11, 23h58 | `ce48313` | Faz o cadastro de pratos salvar no navegador. |
| 28/11, 01h36 | `86b1817` | Cadastra funcionários com consulta de CEP. |
| 28/11, 20h54 | `6d856a4` | Cria o fluxo de pedidos com status aberto, enviado e finalizado. |
| 29/11, 22h18 | `72b83b6` | Unifica os menus das páginas. |
| 29/11, 23h47 | `f0e53f4` | Padroniza o layout por área. |
| 30/11, 00h52 | `c0be07f` | Remove os arquivos antigos do template. |
| 30/11, 02h40 | `2e57d15` | Documenta a estrutura do projeto no README. |
| 30/11, 03h05 | neste commit | Adiciona as novas funções e este relatório de mudanças no README. |
