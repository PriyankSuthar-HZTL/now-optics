import {
  PaymentsTableDataDTO,
} from "@/types/closing.types";
import {
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import {
  PAYMENT_TABLE_HEADER_CONSTANT,
} from "@/constants/Closing.constants";
import { Order } from "@/types/baseInput.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  getPaymentsTableData,
} from "@/service/closing.service";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import style from "./TableModal.module.scss";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

export const PaymentTable = ({
  setModal,
  store,
  paymentType,
  tenderTypeId,
  closingDate,
  viewMode,
}: {
  setModal: Dispatch<SetStateAction<boolean>>;
  store: string;
  paymentType: string;
  tenderTypeId: string;
  closingDate: string;
  viewMode: boolean;
}) => {
  const [paymentTableData, setPaymentTableData] = useState<
    PaymentsTableDataDTO[] | null
  >(null);
  const [order, setOrder] = useState<Order>("desc");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [dataCount, setDataCount] = useState<number | null>(null);
  const [storeId, setStoreId] = useState<string>(store || "");
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  useEffect(() => {
    const isPaymentType = paymentType === "payment" ? true : false;
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const newParams = viewMode
      ? {
          ...params,
          closingDate,
        }
      : params;

    getPaymentsTableData(storeId, isPaymentType, tenderTypeId, newParams)
      .then((res) => {
        const result = res.data;
        if (!result?.Result.Results) {
          setDataCount(0);
          setPaymentTableData([]);
          return;
        }
        setPaymentTableData(result?.Result.Results);
        setDataCount(result?.Result?.RowCount);
      })
      .catch((error) => {
        setDataCount(0);
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, [page, rowsPerPage, order, orderBy]);

  return (
    <div className={style.closingTableModalWrapper}>
      <div className={style.headingwrapper}>
        <p className={style.headingText}>Payments</p>
        <div className={style.closeIconWrapper} onClick={() => setModal(false)}>
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <hr className={style.lineStyle} />
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }} className={style.table}>
          <Table>
            <TableHead>
              <TableRow>
                {PAYMENT_TABLE_HEADER_CONSTANT.map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click`}
                          onClick={(e) => handleTableSort(header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentTableData &&
                paymentTableData?.length > 0 &&
                paymentTableData.map(
                  (row: PaymentsTableDataDTO, index: number) => (
                    <TableRow key={index}>
                      <TableCell className="tableRowContent">
                        {row.OrderGroupId}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.PatientId}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.PatientName}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.OrderGroupId}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>{row?.SaleType}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.Amount.toFixed(2)}</p>
                      </TableCell>
                    </TableRow>
                  )
                )}
            </TableBody>
          </Table>
        </TableContainer>
        {paymentTableData && paymentTableData.length > 0 && (
          <CustomTablePagination
            dataCount={dataCount ? dataCount : 0}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
        {dataCount === 0 &&
          paymentTableData &&
          paymentTableData.length === 0 && (
            <div>
              <p>No records found</p>
            </div>
          )}
      </div>
    </div>
  );
};
