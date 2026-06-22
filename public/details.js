const detalhe = document.getElementById("detalhe");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`http://localhost:3000/selecoes/${id}`)
  .then(res => res.json())
  .then(selecao => {

    detalhe.innerHTML = `
      <div class="card">

        <img src="${selecao.imagem}" alt="${selecao.nome}" width="250">

        <h2>${selecao.nome}</h2>

        <p><strong>Continente:</strong> ${selecao.categoria}</p>

        <p><strong>Títulos:</strong> ${selecao.valor}</p>

        <p><strong>Resumo:</strong> ${selecao.descricaoCurta}</p>

        <p><strong>História:</strong> ${selecao.descricaoCompleta}</p>

      </div>
    `;
  })
  .catch(error => {
    console.log(error);
    detalhe.innerHTML = "<p>Erro ao carregar seleção.</p>";
  });