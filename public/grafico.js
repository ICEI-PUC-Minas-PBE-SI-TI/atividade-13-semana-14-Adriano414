fetch("http://localhost:3000/selecoes")
  .then(res => res.json())
  .then(data => {

    
    const continentes = {};

    data.forEach(sel => {
      continentes[sel.categoria] = (continentes[sel.categoria] || 0) + 1;
    });

    
    new Chart(document.getElementById("grafico"), {
      type: "pie", // pode trocar por "bar" se quiser
      data: {
        labels: Object.keys(continentes),
        datasets: [{
          label: "Seleções por categoria",
          data: Object.values(continentes)
        }]
      }
    });

  });