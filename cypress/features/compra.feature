Linguagem: Português - Brasil

Funcionalidade: Efetivar compra

Cenário: Visualizar tela de informações pessoais
    Dado que estou carrinho
    E meus produtos estão listados
    Quando eu clicar no botão "Checkout"
    Então a tela de minhas informações será carregada
    E deverá ter o campo "Primeiro nome"
    E deverá ter o campo "Sobrenome"
    E deverá ter o campo "Código postal"

Cenário: Visualizar informações da compra
    Dado que preenchi os meus dados pessoais
    Quando eu clicar no botão "Continue"
    Então deverá carregar a página de informações da compra
    E deverá listar os produtos selecionados
    E deverá ter o preço de cada produto
    E deverá ter a forma de pagamento
    E deverá ter as informações de envio
    E deverá ter o preço total

Cenário: Continuar sem preencher o campo "First Name"
    Dado que estou na tela de preenchimento dos meus dados pessoais
    E não preenchi o campo "Nome"
    E preenchi o campo "Sobrenome"
    E preenchi o campo "Código postal"
    Então deverá retornar uma mensagem de erro
        "Error: First Name is required"

Cenário: Continuar sem preencher o campo "Sobrenome"
    Dado que estou na tela de preenchimento dos meus dados pessoais
    E preenchi o campo "Nome"
    E não preenchi o campo "Sobrenome"
    E preenchi o campo "Código postal"
    Quando eu clicar no botão "Continue"
    Então deverá retornar uma mensagem de erro
        "Error: Last Name is required"

Cenário: Continuar sem preencher o campo "Código postal"
    Dado que esotu na tela de preenchimento dos meus dados pessoais
    E preenchi o campo "Nome"
    E preenchi o campo "Sobrenome"
    E não preenchi o campo "Código postal"
    Quando eu clicar no botão "Continue"
    Então deverá retornar uma mensagem de erro
        "Error: Postal Code is required"

Cenário: Finalizar a compra
    Dado que estou na tela de informações da compra
    Quando eu clicar no botão "Finish"
    Então deverá carregar a tela de compra finalizada
    E deverá uma mensagem de agradecimento
    E deverá ter o botão "Back Home"
    E deverá ter o botão "Generate PDF order"

Cenário: Gerar o arquivo de PDF
    Dado que estou na tela de compra finalizada
    E quero baixar o comprovante do pedido
    Quando eu clicar em "Generate PDF order"
    Então o arquivo deverá ser baixado
    E nele deverá constar os itens comprados
    E nele deverá ter o total da compra
    E nele deverá ter a data e hora da ordem


