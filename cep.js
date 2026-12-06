const inputCep = document.getElementById("cep");
const inputBairro = document.getElementById("bairro");
const inputCidade = document.getElementById("cidade");
const btnPesquisar = document.getElementById("btnPesquisar");

const fetchAPI = async (cep) => {
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dado = await response.json();

      if (dado.erro) {
        alert("CEP não encontrado");
        return;
      }

      inputBairro.value = dado.logradouro;
      inputCidade.value = dado.localidade;
  } catch (erro) {
    console.error(erro);
    alert("Erro ao buscar o CEP");
  }
};


btnPesquisar.addEventListener("click", () => {
  const cep = inputCep.value;

    if (cep.length === 8) {
      fetchAPI(cep);
    } else {
      alert("Digite um CEP com 8 dígitos");
    }
});

inputCep.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    btnPesquisar.click();
  }
});

