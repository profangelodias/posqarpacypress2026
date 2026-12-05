# language: pt
Funcionalidade: Vitrine de Produtos

    Contexto:
        Dado que estou logado na vitrine de produtos com o perfil "valido"

        Cenário: Adicionar um produto ao carrinho pela vitrine
            Quando adiciono o produto "Sauce Labs Backpack" na vitrine
            Então o badge do carrinho deve mostrar "1"

        Cenário: Remover um produto adicionado direto na vitrine

        Cenário: Ordenar produtos do menor para o maior preço