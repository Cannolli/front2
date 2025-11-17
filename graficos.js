// Gráfico 1 — Barras
new Chart(document.getElementById("graficoAcesso"), {
    type: "bar",
    data: {
        labels: ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"],
        datasets: [{
            label: "Acesso (%)",
            data: [55, 65, 78, 88, 92],
            backgroundColor: "#0f8a0f"
        }]
    }
});

// Gráfico 2 — Linha
new Chart(document.getElementById("graficoLinha"), {
    type: "line",
    data: {
        labels: ["2015", "2017", "2019", "2021", "2024"],
        datasets: [{
            label: "Acesso (%)",
            data: [54, 62, 70, 81, 90],
            borderColor: "#66ff66",
            tension: 0.3
        }]
    }
});

// Gráfico 3 — Pizza
new Chart(document.getElementById("graficoPizza"), {
    type: "pie",
    data: {
        labels: ["Celular", "Computador", "Tablet"],
        datasets: [{
            data: [85, 40, 20],
            backgroundColor: ["#1d801d", "#3cb43c", "#7cff7c"]
        }]
    }
});
