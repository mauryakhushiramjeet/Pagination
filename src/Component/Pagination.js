import React, { useEffect, useState } from "react";

const Pagination = () => {
  const [userData, setUserData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10;
  const indexOfLastPage = currentPage * itemPerPage;
  const indexOfFirstPage = itemPerPage - indexOfLastPage;
  const totalPage = userData.length / itemPerPage;
  const currentItems = userData.slice(indexOfFirstPage, indexOfLastPage);
  const fetchUserData = async () => {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false"
    );
    const data = await response.json();
    if (data && data.length > 1) {
      setUserData(data);
    }
    console.log(data);
  };
  useEffect(() => {
    fetchUserData();
  }, []);
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };
  const nextPage = () => {
    if (currentPage < totalPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };
  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-3 gap-5">
        {currentItems.map((user, index) => (
          <div
            key={user.id}
            className="p-5 border border-gray-600 rounded-xl flex flex-col items-center justify-center gap-2"
          >
            <img src={user.image} alt="repees-image" className="h-36 w-36" />
            <p className="">{user.name}</p>
          </div>
        ))}
      </div>
      <div className="justify-between flex gap-5 mt-5">
        <button
          disabled={currentPage == "1"}
          onClick={prevPage}
          className="px-5 hover:bg-gray-700 hover:text-white py-1 border-black text-gray-700 border rounded"
        >
          Prev
        </button>
        <p className="font-bold">
          {currentPage} of {totalPage}
        </p>
        <button
          disabled={currentPage == totalPage}
          onClick={nextPage}
          className="px-5 hover:bg-gray-700 hover:text-white py-1 border-black text-gray-700 border rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
