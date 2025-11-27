import {
  TransactionTableDataDTO,
} from "@/types/closing.types";
import style from "./TableModal.module.scss";
import {
  Dispatch,
  SetStateAction,
  useState,
} from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
} from "@mui/material";
import {
  TRANSACTION_TABLE_HEADER_CONSTANT,
} from "@/constants/Closing.constants";
import { Order } from "@/types/baseInput.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/context/SnackbarContext";
import {
  DATE_FORMAT,
} from "@root/host/src/constants/common.constants";
import Image from "next/image";
import PrintIcon from "../../../../assets/Images/icons/printIcon.svg";
import dayjs from "dayjs";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export const TransactionTable = ({
  setModal,
}: {
  setModal: Dispatch<SetStateAction<boolean>>;
}) => {
  const [transactionTableData, setTransactionTableData] = useState<
    TransactionTableDataDTO[] | null
  >(null);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [storeId, setStoreId] = useState<string>("15691");
  const { showSnackBar } = useSnackBar();

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <div className={style.closingTableModalWrapper}>
      <div className={style.headingwrapper}>
        <p className={style.headingText}>Transactions</p>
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
                {TRANSACTION_TABLE_HEADER_CONSTANT.map((header, index) => (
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
                              direction={
                                orderBy === header.id ? order : "asc"
                              }
                            >
                              <span className="tableHeadText">{header.name}</span>
                            </TableSortLabel>
                          </div>
                        ) : <span className="tableHeadText">{header.name}</span>}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {transactionTableData &&
                transactionTableData?.length > 0 &&
                transactionTableData.map(
                  (row: TransactionTableDataDTO, index: number) => (
                    <TableRow key={index}>
                      <TableCell className="tableRowContent">
                        {row.TenderType}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        ${row.OrderId}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        ${row.PatientName}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${dayjs(row.Date).format(DATE_FORMAT)}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.TransactionId}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.Amount}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <Tooltip title="View Transaction" arrow>
                          <Image
                            src={PrintIcon}
                            alt="print"
                            height={24}
                            width={25}
                            className={style.viewIcon}
                          />
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  )
                )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};
