class ProductsPage {
    elements = {
        tituloPagina: '[data-test="title"]',
        cardProduto: '[data-test="inventory_item"]',
        nomeProduto: '[data-test="inventory_item_name"]',
        selectOrdenacao: '[data-test="product_sort_container"]',
        badgeCarrinho: '[data-test="shopping_cart_badge"]',
        linkCarrinho: '[data-test="shopping_cart_link"]',
    };
    validarVitrineVisivel() {
        cy.get(this.elements.tituloPagina).should("be.visible").and("have.text", "Products");
    };
}