Linguagem: Português - Brasil

Funcionalidade: Selecionar itens para o carrinho no Sauce Demo

Cenário: Adicionar itens no carrinho
    Dado que eu estou logado no Sauce Demo
    E consigo visualizar a lista de produtos
    Quando eu clicar no botão "Add to cart" de um produto
    Então o produto será adicionado ao carrinho
    E deverá ser possível visualizar o contador de produtos no ícone do carrinho

Cenário: Remover produto do carrinho
    Dado que eu adicionei um produto no carrinho
    E consigo visualizar que o botão "Add to cart" do produto adicionado mudou para "Remove"
    Quando eu clicar no botão "Remove"
    Então o produto será removido do carrinho
    E o contador de itens do carrinho será subtraído
    E o botão "Remove" será alterado para "Add to cart"

Cenário: Visualizar lista de produtos adicionados
    Dado que eu adicionei um ou mais produtos no carrinho
    Quando eu clicar no botão de ícone do carrinho
    Então deverá ser possível acessar a página "Your Cart"
    E devo conseguir visualizar todos os produtos adicionados

Cenário: Selecionar outros itens
    Dado que eu estou na tela "Your Cart"
    E quero adicionar outros produtos
    Quando eu clicar no botão "Continue Shopping"
    Então deverá ser possível retornar para a tela "Products"
    E os produtos adicionados anteriormente continuaram selecionados
    E devo conseguir adicionar outros produtos ao carrinho
    E o contador de itens deverá ser atualizado conforme os produtos forem sendo adicionados

Cenário: Remover produtos na tela "Your Cart"
    Dado que eu estou na tela "Your Cart"
    E quero remover um item da lista sem a necessidade de retornar para a tela "Products"
    Quando eu clicar no botão "Remove" do produto desejado
    Então o produto será removido da lista
    E o contato de produtos no ícone do carrinho será atualizado

Cenário: Remover produto após visualizar a descrição através da tela "Your Cart"
    Dado que estou na tela do carrinho
    E quero visualizar as informações sobre o produto
    Quando eu clicar no nome do produto
    E visualizar a sua descrição
    E clicar no botão "Remove"
    Então o botão "Remove" será alterado para "Add to cart"
    E o contador do carrinho será atualizado
    E o produto não deve estar na lista do carrinho