import axios from "axios";
import React, { useEffect, useState } from "react";
import TodoApp from "../TodoApp";

const Pagination = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;
  const fetchUserData = async () => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`
    );
    const responseData = await response.json();
    console.log(responseData);
    setData(responseData);
  };

  useEffect(() => {
    fetchUserData();
  }, [page]);

  const getVisiblePages = () => {
    const maxBtnVisible = 3;
    let startPage = Math.max(currentPage - Math.floor(maxBtnVisible / 2), 1);
    let lastpage = Math.min(startPage + maxBtnVisible - 1, totalPages);
    if (lastpage - startPage + 1 < maxBtnVisible) {
      startPage = Math.max(lastpage - maxBtnVisible + 1, 1);
    }
    const page = [];
    for (let i = startPage; i <= lastpage; i++) {
      page.push(i);
    }
    return page;
  };

  const visiblePages = getVisiblePages();
  console.log(visiblePages);
  const handlePageChange = (page) => {
    if (page >= 1 && page !== currentPage && page <= totalPages) {
      setCurrentPage(page);
      setPage(page);
    }
  };
  console.log(currentPage);
  return (
    <div className="flex flex-col gap-5 items-center justify-center p-10">
      <p className="text-2xl rounded-lg px-3 py-2 border-b border-dashed font-semibold uppercase bg-black text-white">
        User Details
      </p>
      <div className="flex flex-col gap-3">
        {data.map((u) => (
          <div className=" px-5 py-1 bg-gray-100 gap-1 flex flex-col shadow">
            <p className="text-base text-gray-950">{u.title}</p>
            <p className="text-sm text-gray-500">{u.body}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-2 items-center">
        {getVisiblePages()[0] > 1 && (
          <>
            <button
              className="text-sm px-3 py-2 rounded-md bg-gray-200 text-black border"
              onClick={() => handlePageChange(1)}
            >
              1
            </button>
            {getVisiblePages()[1] > 2 && <span className="text-lg">...</span>}
          </>
        )}

        {visiblePages.map((u) => (
          <button
            className={`text-sm px-3 py-2 rounded-md ${
              currentPage === u
                ? "bg-gray-950 text-yellow-50"
                : "bg-gray-200 text-black border"
            }`}
            onClick={() => handlePageChange(u)}
          >
            {u}
          </button>
        ))}
        {getVisiblePages()[getVisiblePages().length - 1] < totalPages && (
          <>
            {getVisiblePages()[getVisiblePages().length - 1] <
              totalPages - 1 && <span className="text-lg">...</span>}
            <button
              className="text-sm px-3 py-2 rounded-md bg-gray-200 text-black borders"
              onClick={() => handlePageChange(10)}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Pagination;
