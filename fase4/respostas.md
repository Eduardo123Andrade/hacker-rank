# Fase 4: Conceitos (respostas curtas)

## 7. Diferença entre PUT e PATCH?
PUT atualiza todos os campos de um objeto, caso um campo nao seja enviado ele pode ser apagado ou voltar ao valor padrao. e é idempotente
PATCH atualiza somente os campos enviados.

## 8. O que é o problema de N+1 consultas e como evitá-lo?
é um problema onde sao feitas consultas em sequencia para trazer um resultado. isso é para cada item da lista para buscar no banco ou N consultas de dados relacionados. pode ser feito um WHERE IN para buscar itens de listas e joins para dados relacionados, ou atraves do include ou with para eager loading no  ORM (carregar tudo de uma vez).  e o DataLoader do GraphQL.

exemplo de N + 1

for(let user of user) {
    getUserInDB(user.id)
}

## 9. O que o event loop do Node faz e por que I/O não bloqueia?        
Event loop é o mecanismo que permite executa funcoes assincronas no nodejs. 
IO nao bloqueia, pois o event loop delega essas operacoes para o SO pela libuv que executa em paralelo quando estao prontas, e apois isso adiciona de volta a lista de eventos do nodejs.

IO de rede usa o proprio SO, o socket avisa quando esta pronto.
a thread pool atende arquivos, DNS e crypto.
o event loop executa os callbacks na thread principal do JS quando a pilha esvazia

## 10. Testes para a função allow da Questão 5 (mínimo 3 casos)

teste: requisicoes dentro do limite maximo permitido
max: 2
windowMs: 1000
steps: [['u1', 0], ['u1', 100]] -> true
steps: [['u1', 0], ['u1', 100], ['u1', 200]] -> false

teste: usuarios independentes
usuarios: 2
max: 2
windowMs: 1000
user1:
steps: [['u1', 0]] -> true
user2:
steps: [['u2', 0], ['u2', 100]] -> true

teste: requisicoes negadas nao consomem cota
max: 1
windowMs: 1000
steps:
[['u', 0]] -> true
[['u', 500]] -> false // ja foi feita uma requisicao
[['u', 999]] -> false // ja foi feita uma requisicao
[['u', 1001]] -> true // requisicao inicial limpa, ja passou da janela de tempo


## 11. Diferença entre let, const e var no escopo de função e de bloco?
const: valor nao pode ser reatribuido (const x = 10; x++;). escopo de bloco. Usar antes da declaracao: erro.
porem é permitdo (const x = []; x.push(1))
let: o valor da variavel pode ser mudado, mas ela nao pode ser redeclarada. acessivel apenas dentro do bloco.Usar antes da declaracao: erro
var: o valor da variavel pode ser mudado e ela pode ser redeclarada, escopo de funcao. pode ser acessada fora do bloco.Usar antes da declaracao: undefined

bloco: o trecho entre chaves
escopo: regiao onde uma variavel é visivel
