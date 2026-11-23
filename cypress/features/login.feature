Linguagem: Português - Brasil

Funcionalidade: Login no Sauce Demo

Cenário: Login realizado com sucesso
    Dado que acesso a página de login
    Quando informo usuário e senha válidos
    E clico no botão login
    Então devo acessar a página de produtos
    E devo visualizar a url
        "https://www.saucedemo.com/inventory.html"

Cenário: Login com usuário inválido
    Dado que acesso a página de login
    Quando informo um usuário inválido
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Username and password do not match any user in this service"

Cenário: Login com usuário bloqueado
    Dado que acesso a página de login
    Quando informo um usuário bloqueado
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Sorry, this user has been locked out."

Cenário: Login com senha incorreta
    Dado que acesso a página de login
    Quando informo um usuário bloqueado
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Username and password do not match any user in this service"

Cenário: Login sem o preenchimento do usuário
    Dado que acesso a página de login
    Quando informo um usuário bloqueado
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Username is required"

Cenário: Login sem o preenchimento da senha
    Dado que acesso a página de login
    Quando informo um usuário bloqueado
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Password is required"

Cenário: Login com ambos os campos vazios
    Dado que acesso a página de login
    Quando informo um usuário bloqueado
    E clico no botão Login
    Então devo visualizar uma mensagem de erro
        "Epic sadface: Username is required"