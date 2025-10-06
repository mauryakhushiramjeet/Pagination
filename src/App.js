import React, { Suspense } from "react";
import Form from "./Component/Form";
import { ThemeProvider } from "./Component/ThemeProvider";
import { Provider } from "react-redux";
import store from "./storte";
import Todo from "./Task/TodoFetch/Todo";
import Count from "./Task/IncDecReducer/Count";
import List from "./Task/FilterUser/List";
import Parent from "./Task/ChildToParent/Parent";
import ParentClass from "./Task/ClassComponent/ParentClass";
import ReducerTask from "./Task/ReducerTask";
import TodoApp from "./Component/TodoApp";
import UseMemoTask from "./Component/UseMemoTask";
import ParentComponent from "./UseCallbackMemoTask/ParentComponent";
import Register from "./firebaseAuth/Register";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./firebaseAuth/Login";
import DateTimeManupulation from "./Component/DateTimeManupulation";
import BarChart from "./Component/chart/BarChart";
import Charts from "./Component/Charts.js";
import RecursionPractice from "./Component/RecursionPractice.js";
import ReactQuery from "./Component/ReactQuery.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Pagination from "./Component/pagination/Pagination.js";

const App = () => {
  const queryClient = new QueryClient();
  const LazyTodoComponent = React.lazy(() => import("./Task/TodoFetch/Todo"));
  const LazyPaginationComponent = React.lazy(() =>
    import("./Component/Pagination")
  );
  return (
    // <BrowserRouter>
    //   {/* <div>CoutIncreament</div> */}
    //   <Provider store={store}>
    //     {/* <ThemeProvider><Form/></ThemeProvider> */}
    //     {/* <Suspense fallback={<div><h1>Loading Todo..........</h1></div>}>
    // <LazyTodoComponent />
    // </Suspense> */}
    //     {/* <Count/> */}
    //     {/* <Todo/> */}
    //     {/* <List/> */}
    //     {/* <Suspense fallback={<div className='h-[100vh] flex justify-center'><h1>Loding coins....</h1></div>}>
    //     <Pagination/>
    // </Suspense> */}
    //     {/* <Parent/> */}
    //     {/* <ParentClass/> */}
    //     {/* <ReducerTask /> */}
    //     {/* <TodoApp/> */}
    //     {/* <UseMemoTask/> */}
    //     {/* <ParentComponent /> */}
    //     {/* <Routes>
    //       <Route path="/" element={<Register/>}/>
    //       <Route path="/login" element={<Login/>}/>
    //     </Routes> */}
    //     {/* <DateTimeManupulation/> */}
    //     {/* <Charts /> */}
    //     {/* <RecursionPractice /> */}
    //     <ReactQuery/>
    //   </Provider>
    // </BrowserRouter>

    // <RecursionPractice />

    // <QueryClientProvider client={queryClient}>
    //   <ReactQuery />
    // </QueryClientProvider>
    <Pagination/>
  );
};

export default App;
