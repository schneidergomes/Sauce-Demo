export function realizarLogin(usuario, senha) {
    if (usuario !== '') {
        cy.get('[data-test="username"]').type(usuario)
    }

    if (senha !== '') {
        cy.get('[data-test="password"]').type(senha)
    }

    cy.get('[data-test="login-button"]').click()
}