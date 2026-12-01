const years = ["2014","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024"];
const commonOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: "#102c4a", padding: 11, titleFont: { family: "Manrope" }, bodyFont: { family: "Manrope" } }
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: "#71818d", font: { family: "Manrope", size: 10 } } },
    y: { grid: { color: "#e8edf0" }, ticks: { color: "#71818d", font: { family: "Manrope", size: 10 } } }
  }
};
function makeLineChart(id, label, values, suffix = "%") {
  const canvas = document.getElementById(id);
  if (!canvas || typeof Chart === "undefined") return;
  new Chart(canvas, {
    type: "line",
    data: {
      labels: years,
      datasets: [{
        label,
        data: values,
        borderColor: "#356b96",
        backgroundColor: "rgba(53,107,150,.10)",
        borderWidth: 2.5,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: "#b48a4a",
        fill: true,
        tension: .25,
        spanGaps: false
      }]
    },
    options: {
      ...commonOptions,
      plugins: {
        ...commonOptions.plugins,
        tooltip: {
          ...commonOptions.plugins.tooltip,
          callbacks: { label: (ctx) => `${ctx.parsed.y.toLocaleString("uk-UA")} ${suffix}` }
        }
      }
    }
  });
}
makeLineChart("gdpChart", "Реальний ВВП", [2.2,1.7,2.3,2.7,1.1,1.0,-4.1,3.7,1.4,-0.3,-0.2]);
makeLineChart("inflationChart", "Інфляція", [1.0,0.5,0.5,1.5,1.8,1.4,0.5,3.1,6.9,5.9,2.2]);
makeLineChart("debtChart", "Державний борг", [74.5,71.2,68.3,64.0,60.8,58.7,68.0,67.9,64.4,62.3,62.2]);
