import React from "react";
import "chart.js/auto";
import { Bar, Doughnut } from "react-chartjs-2";
const BarChart = () => {
  return (
    <div>
      <Bar
        data={{
          labels: ["jaunuary", "February", "March"],
          datasets: [
            {
              label: "loss",
              data: ["100", "300", "50"],
              backgroundColor: "red",
              hoverBackgroundColor: "rgb(255,0,0)",
            },
            {
              label: "profit",
              data: [250, 400, 300],
              backgroundColor: "blue",
              borderColor: "rgb(113,186,173)",
            },
          ],
          options: {
            responsive: true,
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          },
        }}
      />
    </div>
  );
};

export default BarChart;
