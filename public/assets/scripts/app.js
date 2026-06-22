const lista = document.getElementById("lista");

let todasSelecoes = [];

function renderizar(selecoes) {
  lista.innerHTML = "";

  selecoes.forEach(selecao => {
    const item = document.createElement("div");
    item.className="card";

    item.innerHTML = `
      <img src="${selecao.imagem}" alt="${selecao.nome}" width="150">

      <h2>${selecao.nome}</h2>

      <p>Continente: ${selecao.categoria}</p>

      <p>Títulos: ${selecao.valor}</p>

      <a href="details.html?id=${selecao.id}">
        Ver detalhes
      </a>
    `;

    lista.appendChild(item);
  });
}

function filtrarEBuscar() {
  const busca = document
    .getElementById("busca")
    .value
    .toLowerCase();

  const filtro = document
    .getElementById("filtro")
    .value;

  const resultado = todasSelecoes.filter(selecao => {
    const nomeOk = selecao.nome
      .toLowerCase()
      .includes(busca);

    const categoriaOk =
      filtro === "Todos" ||
      selecao.categoria === filtro;

    return nomeOk && categoriaOk;
  });

  renderizar(resultado);
}

fetch("http://localhost:3000/selecoes")
  .then(res => res.json())
  .then(dados => {
    todasSelecoes = dados;
    renderizar(dados);

    document
      .getElementById("busca")
      .addEventListener("input", filtrarEBuscar);

    document
      .getElementById("filtro")
      .addEventListener("change", filtrarEBuscar);
  })
  .catch(error => console.log("Erro:", error));