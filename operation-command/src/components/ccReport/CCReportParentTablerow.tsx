import { useSnackBar } from "@/context/SnackbarContext";
import style from "./CCReport.module.scss";
import {
  AlertColor,
  Collapse,
  IconButton,
  TableCell,
  TableRow,
} from "@mui/material";
import { Fragment, useEffect, useState } from "react";
import arrowDown from "../../../../assets/Images/icons/arrow-down.svg";
import { getCCReportNestedTableData } from "@/service/ccReport.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import CCReportNestedTable from "./CCReportNestedTable";
import Image from "next/image";
import dayjs from "dayjs";

export const CCReportParentTableRow = ({
  rowData,
  isFirstRow,
  isOpen,
  toggleRow,
}: {
  rowData: any;
  isFirstRow: boolean;
  isOpen: boolean;
  toggleRow: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [nestedTableData, setNestedTableData] = useState<any>(null);

  const getNestedTableData = (storeId: number, PaymentDate: string) => {
    getCCReportNestedTableData(storeId.toString(), {
      fromDate: PaymentDate,
      toDate: PaymentDate,
      pageSize: 500, // TODO: need to change this to dynamic later , Ticket number IR-1306
      pageNumber: 1, // TODO: need to change this to dynamic later , Ticket number IR-1306
    })
      .then((res) => {
        if (res.data) {
          setNestedTableData(res.data.Result?.Results);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (isOpen) {
      getNestedTableData(rowData.StoreId, rowData.PaymentDate);
    } else {
      setNestedTableData(null);
    }
  }, [isOpen]);
  return (
    <Fragment>
      <TableRow>
        <TableCell
          className={`tableRowContent ${style.borderLeft}`}
          style={{ width: "80%" }}
        >
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => {
              toggleRow();
            }}
            style={{ padding: "10px" }}
          >
            {isOpen ? (
              <Image
                src={arrowDown}
                alt={"arrow-down"}
                width={12}
                height={24}
                style={{ transform: "rotate(180deg)" }}
              />
            ) : (
              <Image src={arrowDown} alt={"arrow-up"} width={12} height={24} />
            )}
          </IconButton>
          {dayjs(rowData.PaymentDate).format(DATE_FORMAT)}
        </TableCell>
        <TableCell className="tableRowContent" style={{ width: "20%" }}>
          ${rowData.TotalAmount.toFixed(2)}
        </TableCell>
      </TableRow>
      {isOpen && nestedTableData && (
        <TableRow className="tableRowContent">
          <TableCell
            colSpan={8}
            style={
              !open
                ? { paddingBottom: "0px", paddingTop: "0px" }
                : { padding: "10px" }
            }
            className={`tableRowContent ${style.borderLeft}`}
          >
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              {nestedTableData && (
                <CCReportNestedTable data={nestedTableData} />
              )}
            </Collapse>
          </TableCell>
        </TableRow>
      )}
    </Fragment>
  );
};
