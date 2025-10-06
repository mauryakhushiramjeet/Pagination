import React from "react";

const RecursionPractice = () => {
  // prototype
  let p1 = {
    fname: "khushi",
    lname: "maurya",
    fullName() {
      return `${this.fname} ${this.lname}`;
    },
  };
  let p2 = {
    fatherName: "ramjeet maurya",
  };
  //   console.log("p1 is", p1);
  //   console.log("p2 is", p2);
  //   recursion
  function arraySumRecursion(arr) {
    if (arr.length == 0) return 0;
    return arr[0] + arraySumRecursion(arr.slice(1));
  }

  //   console.log(arraySumRecursion([1, 2, 3, 4, 5]));
  let a = 0,
    b = 1;

  function fabonaccieSeries() {
    if (a > 13) return;
    console.log(a);
    a = b;
    let n = a + b;
    b = n;
    fabonaccieSeries(); // Now the function calls itself again
  }

  fabonaccieSeries();

  return (
    <div className="text-black font-semibold text-2xl">RecursionPractice</div>
  );
};

export default RecursionPractice;
