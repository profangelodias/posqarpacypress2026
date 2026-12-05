// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

import LoginPage from "./pages/LoginPage";

//
//
// -- This is a parent command --
Cypress.Commands.add("login", (perfil) => {
  return cy.fixture("usuarios").then((massa) => {
    const usuario = massa[perfil];

    if (!usuario) {
      throw new Error(`Perfil "${perfil}" não encontrado na fixture "usuarios".`);
    }

    LoginPage.acessarPagina();
    LoginPage.preencherCredenciais(usuario.usuario, usuario.senha);
    LoginPage.clicarEntrar();
  });
});
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })