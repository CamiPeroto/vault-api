# Vault API - Bruno

Colecao com todos os endpoints expostos pela API.

## Como usar

1. Inicie a API com `pnpm start:dev`.
2. No Bruno, abra a pasta `docs/bruno/vault-api` como uma colecao.
3. Selecione o ambiente `Local`.
4. Execute primeiro `User/Create user`, depois `Category/Create category` e `Vault/Create vault`.

As requisicoes de criacao salvam automaticamente `userId`, `categoryId` e `vaultId` como variaveis de execucao. Execute as requisicoes de exclusao por ultimo.

Por padrao, a colecao usa `http://localhost:5000`. Esse valor pode ser alterado em `environments/Local.bru`.
