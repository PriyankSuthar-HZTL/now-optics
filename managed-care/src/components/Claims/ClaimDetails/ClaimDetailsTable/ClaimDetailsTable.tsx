import { claimDetailsTableHeader } from "../../../../constants/claims.constants";
import {
  ClaimDetailsData,
  ClaimDetailsTableHeaderDTO,
} from "../../../../types/claims.types";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";

import style from "./ClaimDetailsTable.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { useEffect, useState } from "react";
import { CustomTablePaginationDTO } from "../../../../../../host/src/types/customTablePagination.types";
import { GetClaimDetailsGridData } from "../../../../service/claims.service";
import { tableQueryParams } from "../../../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../../../contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

function ClaimDetailsTable({ claimId }: { claimId: number }) {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [claimDetailsGridData, setClaimDetailsGridData] = useState<
    ClaimDetailsData[]
  >([]);
  const [claimDetailsGridDataCount, setClaimDetailsGridDataCount] =
    useState<number>(0);

  const getClaimDetailsGridData = async (claimId: number) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetClaimDetailsGridData(claimId, params)
      .then((res) => {
        const data = res?.data?.Result;
        setClaimDetailsGridData(data.Results);
        setClaimDetailsGridDataCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSort = (fieldKey: keyof ClaimDetailsData) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  useEffect(() => {
    getClaimDetailsGridData(claimId);
  }, [page, rowsPerPage, order, orderBy]);

  return (
    <Box className={style.claimDetailsTableContainer}>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {claimDetailsTableHeader.map(
                  (header: ClaimDetailsTableHeaderDTO, index: number) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div
                        className={`${style.claimsDetailsTableTextIconWrapper} textIconWrapper`}
                      >
                        <div
                          className={`${style.claimsDetailsTableHeadIcon} tableHeadIcons`}
                        >
                          <div
                            data-testid={`sort-icon-${header.dataKey}`}
                            onClick={() =>
                              handleSort(
                                header.dataKey as keyof ClaimDetailsData
                              )
                            }
                          >
                            <TableSortLabel
                              active={orderBy === header.dataKey}
                              direction={
                                orderBy === header.dataKey ? order : "asc"
                              }
                            >
                              <span className="tableHeadText">{header.label}</span>
                            </TableSortLabel>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {claimDetailsGridData && claimDetailsGridData?.length > 0
                ? claimDetailsGridData.map(
                    (row: ClaimDetailsData, index: number) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.ProductCode}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.CptCode}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.M1}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.M2}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.M3}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            ${row.OrderAmount}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            ${row.Copay}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            ${row.InsuranceBalance}
                          </TableCell>
                        </TableRow>
                      );
                    }
                  )
                : null}
              {isLoading &&
              claimDetailsGridData &&
              claimDetailsGridData?.length === 0 ? (
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                </TableRow>
              ) : null}
              {!isLoading &&
              claimDetailsGridData &&
              claimDetailsGridData?.length === 0 ? (
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell colSpan={6}>No Record Found</TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <CustomTablePagination
        dataCount={claimDetailsGridDataCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
}

export default ClaimDetailsTable;
