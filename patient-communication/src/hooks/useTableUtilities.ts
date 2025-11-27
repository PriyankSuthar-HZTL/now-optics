import { Order } from "@/types/patientCommunication.types";
import React, { useState } from "react";

function useTableUtilities(
  tableData: any[],
  pageNum: number,
  rowsPerPageNum: number,
  dataCountNum: number,
  orderByVal: string | null,
  orderVal: Order | null
) {
  const [data, setData] = useState(tableData);
  const [page, setPage] = React.useState<number>(pageNum);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(rowsPerPageNum);
  const [dataCount, setDataCount] = React.useState<number>(dataCountNum);
  const [orderBy, setOrderBy] = React.useState<string | null>(orderByVal);
  const [order, setOrder] = React.useState<Order | null>(orderVal);
  const [loading, setLoading] = React.useState<boolean>(false);

  return {
    data,
    setData,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    dataCount,
    setDataCount,
    orderBy,
    setOrderBy,
    order,
    setOrder,
    loading, setLoading
  };
}

export default useTableUtilities;
