"use client";
import { useState } from "react";

export const usePagination = () => {
  const [page, setPage] = useState(1);
  const [pageSize, _setPageSize] = useState(10);

  const setPageSize = (pageSize: number) => {
    _setPageSize(pageSize);
    setPage(1);
  };

  return {
    page,
    pageSize,
    setPage,
    setPageSize,
  };
};
