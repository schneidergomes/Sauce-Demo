import { realizarLogin } from "../support/pages/fazerLogin";
import { adicionarProdutos } from "../support/pages/adicionarProdutos";
import { dadosPessoais } from "../support/pages/dadosPessoais";

describe ('finalizarCompra', () => {
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com')
    })

    it('Visualizar tela de informações pessoais', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
            adicionarProdutos()
        })
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.get('.checkout_info').within(() => {
            cy.get('#first-name').should('exist').and('be.visible');
            cy.get('#last-name').should('exist').and('be.visible');
            cy.get('#postal-code').should('exist').and('be.visible');
        });
    })

    it('Visualizar informações da compra', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.fixture('preencherDadosPessoais').then((infoPessoal) => {
            dadosPessoais(
                infoPessoal.camposPreenchidos.firstName,
                infoPessoal.camposPreenchidos.lastName,
                infoPessoal.camposPreenchidos.postalCode
            )
        })
        cy.contains('Overview').should('be.visible')
    })

    it('Continuar sem preencher o campo "First Name"', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.fixture('preencherDadosPessoais').then((infoPessoal) => {
            dadosPessoais(
                infoPessoal.nomeVazio.firstName,
                infoPessoal.nomeVazio.lastName,
                infoPessoal.nomeVazio.postalCode
            )
            cy.get('[data-test="continue"]').click()
            cy.get('[data-test="error"]').should('be.visible').and('have.text', infoPessoal.nomeVazio.mensagem)    
        })
    })

    it('Continuar sem preencher o campo "Sobrenome"', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.fixture('preencherDadosPessoais').then((infoPessoal) => {
            dadosPessoais(
                infoPessoal.sobrenomeVazio.firstName,
                infoPessoal.sobrenomeVazio.lastName,
                infoPessoal.sobrenomeVazio.postalCode
            )
            cy.get('[data-test="continue"]').click()
            cy.get('[data-test="error"]').should('be.visible').and('have.text', infoPessoal.sobrenomeVazio.mensagem)    
        })
    })

    it('Continuar sem preencher o campo "Código postal"', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.fixture('preencherDadosPessoais').then((infoPessoal) => {
            dadosPessoais(
                infoPessoal.postalVazio.firstName,
                infoPessoal.postalVazio.lastName,
                infoPessoal.postalVazio.postalCode
            )
            cy.get('[data-test="continue"]').click()
            cy.get('[data-test="error"]').should('be.visible').and('have.text', infoPessoal.postalVazio.mensagem)    
        })
    })

        it('Finalizar a compra', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="checkout"]').click()
        cy.fixture('preencherDadosPessoais').then((infoPessoal) => {
            dadosPessoais(
                infoPessoal.camposPreenchidos.firstName,
                infoPessoal.camposPreenchidos.lastName,
                infoPessoal.camposPreenchidos.postalCode
            )
        })
        cy.contains('Overview').should('be.visible')
        cy.get('[data-test="finish"]').click()
        cy.contains('Complete!').should('be.visible')
    })
})