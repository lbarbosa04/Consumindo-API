const fetchAPI = async (cep) => {
  const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const dado = await response.json();

  const resul = {
    rua: dado.logradouro,
    cep: dado.cep,
    cidade: dado.localidade
  }

  console.log(resul);
}

fetchAPI(62840000)