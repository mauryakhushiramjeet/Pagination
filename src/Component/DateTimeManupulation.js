import React from "react";
import moment from "moment";
const DateTimeManupulation = () => {
  return <div> date is {moment().format('MMMM Do YYYY, h:mm:ss a')}
  <p> formating timing adn date {moment("11/06/2025").format("dO , MMMM',YYYY")} </p>
  </div>;
};

export default DateTimeManupulation;
