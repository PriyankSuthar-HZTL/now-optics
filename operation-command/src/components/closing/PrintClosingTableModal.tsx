import {
  ClosingDataDTO,
  ClosingDetailsDTO,
} from "@/types/closing.types";
import style from "./TableModal.module.scss";
import {
  Dispatch,
  SetStateAction,
} from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import {
  CLOSING_TABLE_HEADER_CONSTANT,
} from "@/constants/Closing.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";



const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export const TransactionTable = ({
  setModal,
  data,
}: {
  setModal: Dispatch<SetStateAction<boolean>>;
  data: ClosingDataDTO;
}) => {
  return (
    <div className={style.closingTableModalWrapper}>
      <div className={style.headingwrapper}>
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
                {CLOSING_TABLE_HEADER_CONSTANT.map((header, index) => {
                  if (header.id === "Action") return;
                  return (
                    <TableCell key={header.id} className="tableHeadContent">
                      <div className="textIconWrapper">
                          {header.isSort ? (
                            <div className="tableHeadIcons" data-testid={`sort-click`}>
                              <TableSortLabel
                                // TODO - Once sort function added just uncomment below
                                // active={orderBy === header.id}
                                // direction={
                                //   orderBy === header.id ? order : "asc"
                                // }
                              >
                                <span className="tableHeadText">{header.name}</span>
                              </TableSortLabel>
                            </div>
                          ) : <span className="tableHeadText">{header.name}</span>}
                      </div>
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data?.ClosingDetails.length > 0 &&
                data?.ClosingDetails.map(
                  (row: ClosingDetailsDTO, index: number) => (
                    <TableRow key={index}>
                      <TableCell className="tableRowContent">
                        {row.TenderType}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        ${row.PaidAmount}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        ${row.RefundAmount}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.CalculatedAmount}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.ActualAmount}</p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <p>${row.Variance}</p>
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
