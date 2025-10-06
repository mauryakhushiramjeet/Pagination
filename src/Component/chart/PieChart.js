import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";

const PieChart = () => {
  const [userChartData, setUserChartData] = useState([]);
  const [count, setCount] = useState([]);
  const fetchChartData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      if (data) {
        console.log(data);
        setUserChartData(data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchChartData();
  }, []);
  useEffect(() => {
    if (userChartData.length > 0) {
      const counts = {};
      userChartData.forEach((item, index) => {
        counts[item.userId] = (counts[item.userId] || 0) + 1;
      });
      console.log("post count per user", counts);
      setCount(counts);
    }
  }, [userChartData]);
  if (userChartData) {
    const data = userChartData.forEach((item, index) => {
      count[item.userId] = (count[item.userId ]|| 0) + 1;
      return count;
    });
  }
  console.log()
  return (
    <div>
      <Pie
        data={{
          labels: Object.keys(count).map((userId) => `User ${userId}`),
          datasets: [
            {
              label: "user post count",
              data: Object.values(count),
              backgroundColor:["#26B6F3","#811A3F","#DE7AC8","#F1434B","#64529C","#DFE8F1","#E6509C","#5B9F94","#68B692","#CBBE75"]
            },
          ],
        }}
      />
    </div>
  );
};

export default PieChart;
