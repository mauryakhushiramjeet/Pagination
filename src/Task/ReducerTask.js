import React, { useReducer } from "react";
 
const ReducerTask = () => {
 const reducer = (state, action) => {
    switch (action.type) {
      case "increase":
        return { count: state.count + 1 };
      case "drease":
        return { count: state.count - 1 };
      default:
        return state;
    }
  };
  const [state, dispath] = useReducer(reducer, {count:0});
  return (
    <div>
      <button onClick={() => dispath({ type: "increase" })}>increase</button>
      <p>{state.count}</p>
      <button onClick={() => dispath({ type: "increase" })}>decrease</button>
    </div>
  );
};

export default ReducerTask;
