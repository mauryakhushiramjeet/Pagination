import React, { Component } from "react";
class ParentClass extends Component {
  constructor() {
    super();
    this.state = {
      count: 1,
    };
  }
  componentDidMount() {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => console.log(data.products))
      .catch((err) => {
        console.log(err);
      });
  }

  render() {
    const { count } = this.state;
    return (
      <div>
        <p>{count}</p>
        <button onClick={() => this.setState({ count: count + 1 })}>
          Increa Count
        </button>
      </div>
    );
  }
}
export default ParentClass;
