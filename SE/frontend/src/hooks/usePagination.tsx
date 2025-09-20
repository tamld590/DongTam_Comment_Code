"use client";
import { useState } from "react";
//Hook để pagination(phân trang)
export const usePagination = () => {
  const [page, setPage] = useState(1);//Trang hiện tại, mặc định là 1
  const [pageSize, _setPageSize] = useState(10);//Số item mỗi trang, mặc định là 10

  const setPageSize = (pageSize: number) => {
    _setPageSize(pageSize);
    setPage(1);//Khi thay đổi số item mỗi trang, reset trang hiện tại về 1
  };

  return {
    page,//Trang hiện tại
    pageSize,//Số item mỗi trang
    setPage,//Set trang
    setPageSize,//Set số item mỗi trang
  };
};
