# language: pt
Funcionalidade: Login no SauceDemo
    Como um cliente do e-commerce SauceDemo
    Eu quero fazer login na plataforma
    Para ter acesso à vitrine de produtosS

  Contexto: Login com sucesso
    Dado que estou na página inicial do SauceDemo

  Cenário: Login com usuário e senha válidos
    Quando realizo login usando o usuário "standard_user" e a senha "secret_sauce"
    Então ele deve ser redirecionado para a vitrine de produtos

  Cenário: Login com usuário bloqueado
    Quando realizo login usando o usuário "locked_out_user" e a senha "secret_sauce"
    Então ele deve exibir uma mensagem de erro informando que o login falhou

  Cenário: Login com senha incorreta
    Quando realizo login usando o usuário "standard_user" e a senha "senha_incorreta"
    Então devo exibir a mensagem de erro "Epic sadface: Username and password do not match any user in this service"

  Esquema do Cenário: Login com usuário e senha inválidos ou bloqueados (<cenário>)
    Quando realizo login usando o usuário "<usuario>" e a senha "<senha>"
    Então devo exibir a mensagem de erro "<mensagem_esperada>"

    Exemplos:
      | cenário           | usuario         | senha           | mensagem_esperada                                                         |
      | Usuário bloqueado | locked_out_user | secret_sauce    | Epic sadface: Sorry, this user has been locked out.                       |
      | Senha incorreta   | standard_user   | senha_incorreta | Epic sadface: Username and password do not match any user in this service |

  Cenário: Login com usuário válido usando Fixture
    Quando realizo login usando o perfil "valido" da fixture
    Então ele deve ser redirecionado para a vitrine de produtos

  Esquema do Cenário: Login com usuários inválidos usando Fixture (<cenário>)
    Quando realizo login usando o perfil "<perfil>" da fixture
    Então devo exibir a mensagem de erro "<mensagem_esperada>"

    Exemplos:
      | cenário           | perfil    | mensagem_esperada                                                         |
      | Usuário bloqueado | bloqueado | Epic sadface: Sorry, this user has been locked out.                       |
      | Senha incorreta   | senha_invalida | Epic sadface: Username and password do not match any user in this service |
      | Usuário vazio     | usuario_vazio | Epic sadface: Username is required                                      |
      | Senha vazio       | senha_vazia | Epic sadface: Password is required                                        |
