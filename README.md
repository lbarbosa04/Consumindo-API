# Consulta de CEP com ViaCEP

Página de cadastro que busca o endereço a partir do CEP digitado. O usuário informa o CEP, clica em **Pesquisar** e os campos de **rua** e **cidade** são preenchidos automaticamente com os dados da API [ViaCEP](https://viacep.com.br).

Projeto feito para praticar `fetch`, `async/await`, manipulação do DOM e tratamento de erros em JavaScript puro.

## Como funciona

1. O usuário digita um CEP de 8 dígitos, sem hífen (ex: `62840000`).
2. Ao clicar em **Pesquisar**, o código confere se o CEP tem 8 caracteres.
3. A função `fetchAPI` faz uma requisição `GET` para:

   ```
   https://viacep.com.br/ws/{cep}/json/
   ```

4. A resposta é lida com `response.json()` e os campos são preenchidos:

   | Campo da API  | Campo na página |
   | ------------- | --------------- |
   | `logradouro`  | Rua             |
   | `localidade`  | Cidade          |

## Exemplo de resposta da API

```json
{
  "cep": "62840-000",
  "bairro": "",
  "localidade": "Beberibe",
}
```

Para CEPs de cidades pequenas, o campo `logradouro` pode vir vazio, porque o CEP atende a cidade inteira.

## Tratamento de erros

- **CEP incompleto:** se não tiver 8 dígitos, a página mostra um aviso e não faz a requisição.
- **CEP inexistente:** a ViaCEP não retorna erro HTTP nesse caso, e sim `{ "erro": true }`. O código verifica `dado.erro` e avisa que o CEP não foi encontrado.
- **Falha de rede:** o `try/catch` captura problemas como internet fora do ar ou API indisponível.

## Tecnologias

- HTML5
- CSS3
- JavaScript (`fetch`, `async/await`, `try/catch`, `addEventListener`)
- API [ViaCEP](https://viacep.com.br)