import { realizarLogin } from "../support/pages/fazerLogin"

describe('Login', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com')
    })
    
    it('Login realizado com sucesso', () => {

        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        cy.contains('Products').should('be.visible')
    })

    it('Login com usuário inválido', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioInvalido.usuario,
                dados.usuarioInvalido.senha
                
            )
            cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.usuarioInvalido.mensagem)
        })
    })

    it('Login com usuário bloqueado', () => {
        cy.fixture('usuarios').then((dados) => {
          realizarLogin(
            dados.usuarioBloqueado.usuario,
            dados.usuarioBloqueado.senha
          )  
          cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.usuarioBloqueado.mensagem)
        })        
    })

    it('Login com senha incorreta', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.senhaIncorreta.usuario,
                dados.senhaIncorreta.senha
            )
            cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.senhaIncorreta.mensagem)
        })
        
    })    

    it('Login sem o preenchimento do usuário', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.semUsuario.usuario,
                dados.semUsuario.senha
            )
            cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.semUsuario.mensagem)
        })
        
    })

    it('Login sem o preenchimento da senha', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.semSenha.usuario,
                dados.semSenha.senha
            )
            cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.semSenha.mensagem)
        })
        
    })

    it('Login com ambos os campos vazios', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.camposVazios.usuario,
                dados.camposVazios.senha
            )
            cy.get('[data-test="error"]')
            .should('be.visible')
            .and('have.text', dados.camposVazios.mensagem)
        })   
    })
})  