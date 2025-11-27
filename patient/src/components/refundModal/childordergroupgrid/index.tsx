import { ChildOrderGroupRefundGridCol } from "@/constants/patientOrder.constants";
import { RefundDetailsResult } from "@/types/orderTab.types";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { FunctionComponent } from "react";
import styles from "../RefundModal.module.scss";

type ChildOrderGroupGridProps = {
  refundDetails: RefundDetailsResult | null;
};

const ChildOrderGroupGrid: FunctionComponent<ChildOrderGroupGridProps> = ({
  refundDetails,
}) => {
  return (
    <>
      <p style={{ marginTop: "16px" }}>
        {"Order(s) Subject to Automatic Cancellation"}
      </p>
      {refundDetails && (
        <div className="iris_table" style={{ marginBottom: "16px" }}>
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {ChildOrderGroupRefundGridCol.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        <span className="tableHeadText">{header.name}</span>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {refundDetails &&
                  refundDetails.ChildOrderGroupRefundDetails &&
                  refundDetails?.ChildOrderGroupRefundDetails.map(
                    (row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className={`tableRowContent`}>
                            {row.OrderGroupId}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            $
                            {(
                              Math.round(
                                Number(row.MaxAllowedFullRefund) * 100
                              ) / 100
                            ).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      );
                    }
                  )}
                {refundDetails?.ChildOrderGroupRefundDetails?.length === 0 && (
                  <TableRow
                    className={styles.noRecordFoundText}
                    sx={{
                      "&:last-child td, &:last-child th": {
                        border: 0,
                      },
                    }}
                  >
                    <TableCell colSpan={6} data-testid="empty-cell">
                      No Record found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </>
  );
};

export default ChildOrderGroupGrid;
