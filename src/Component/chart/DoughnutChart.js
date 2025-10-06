import React from "react";
import "chart.js/auto";
import { Doughnut } from "react-chartjs-2";
const DoughnutChart = () => {
  //   labels: ['Jan', 'Feb', 'Mar', 'Apr'],
  // data: [120, 190, 300, 250]

  return (
    <Doughnut
      data={{
        labels: ["Jan", "Feb", "Mar", "Apr"],
        datasets: [
          {
            label: "Monthly sales",
            data: [120, 190, 300, 250],
            backgroundColor: ["#FF5A7D", "#FFC234", "#36A2EB", "#404244"],
             hoverOffset: 4
          },
        ],
      }}
    />
  );
};

export default DoughnutChart;
