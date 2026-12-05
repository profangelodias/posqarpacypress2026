import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../support/pages/LoginPage";
import ProductsPage from "../../support/pages/ProductsPage";

Given("que estou na página inicial do SauceDemo", () => {
  LoginPage.acessarPagina();
});

When("realizo login usando o usuário {string} e a senha {string}", (username, password) => {
  LoginPage.preencherCredenciais(username, password);
  LoginPage.clicarEntrar();
});

const validarRedirecionamento = () => {
  cy.url().should("include", "/inventory.html");
  ProductsPage.validarVitrineVisivel();
};

Then("devo ser redirecionado para a vitrine de produtos", validarRedirecionamento);
Then("ele deve ser redirecionado para a vitrine de produtos", validarRedirecionamento);

const validarMensagemErro = (mensagemEsperada) => {
  LoginPage.validarMensagemErro(mensagemEsperada);
};

Then("devo ver a mensagem de erro {string}", validarMensagemErro);
Then("devo exibir a mensagem de erro {string}", validarMensagemErro);
Then("ele deve exibir uma mensagem de erro informando que o login falhou", () => {
  validarMensagemErro("locked out");
});

When("realizo login usando o perfil {string} da fixture", (perfil) => {
  cy.login(perfil);
});

Then("devo ver a mensagem de erro correspondente ao perfil {string}", (perfil) => {
  cy.fixture("usuarios").then((massa) => {
    const usuario = massa[perfil];

    if (!usuario || !usuario.msgErro) {
      throw new Error(`Perfil "${perfil}" sem mensagem de erro na fixture "usuarios".`);
    }

    validarMensagemErro(usuario.msgErro);
  });
});