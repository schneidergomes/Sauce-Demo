import { realizarLogin } from "../support/pages/fazerLogin";
import { adicionarProdutos } from "../support/pages/adicionarProdutos";

describe('listarCompra', () => {
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com')
    })

    it('Adicionar um ou mais itens no carrinho', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
            adicionarProdutos()
        })
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')
    })

   it('Remover produto do carrinho', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').should('have.text', 'Remove')
        cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')
        cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').should('have.text', 'Add to cart')
   })

   it('Visualizar lista de produtos adicionados', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.contains('Your Cart').should('be.visible')
        cy.get('[data-test="item-4-title-link"] > [data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
        cy.get('[data-test="item-1-title-link"] > [data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Bolt T-Shirt')
        cy.get('[data-test="item-5-title-link"] > [data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Fleece Jacket')
   })

   it('Selecionar outros itens', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="continue-shopping"]').click()
        cy.contains('Products').should('be.visible')
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('have.text', 'Remove')
        cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').should('have.text', 'Remove')
        cy.get('[data-test="remove-sauce-labs-fleece-jacket"]').should('have.text', 'Remove')
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '3')
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '4')
   })

   it('Remover produtos na tela "Your Cart"', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
            dados.usuarioValido.usuario,
            dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="remove-sauce-labs-bolt-t-shirt"]').click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')
   })

   it('Remover produto após visualizar a descrição através da tela "Your Cart"', () => {
        cy.fixture('usuarios').then((dados) => {
            realizarLogin(
                dados.usuarioValido.usuario,
                dados.usuarioValido.senha
            )
        })
        adicionarProdutos()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="item-4-title-link"] > [data-test="inventory-item-name"]').click()
        cy.get('[data-test="remove"]').click()
        cy.get('[data-test="add-to-cart"]').should('have.text', 'Add to cart')
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.contains('Sauce Labs Backpack').should('not.exist')
   })
})