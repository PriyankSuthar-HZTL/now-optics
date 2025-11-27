import SelectInput from "@/components/common/selectinput";
import { RefundTableCol } from "@/constants/patientOrder.constants";
import { SelectOptions } from "@/types/BaseInput.types";
import {
    ProcessRefundRequest,
    RefundDetailsResult,
} from "@/types/orderTab.types";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Dispatch, FunctionComponent, SetStateAction } from "react";
import styles from "../RefundModal.module.scss";

type InventoryDecisionsProps = {
  refundDetails: RefundDetailsResult | null;
  processRefundPayload: ProcessRefundRequest | undefined;
  setProcessRefundPayload: Dispatch<
    SetStateAction<ProcessRefundRequest | undefined>
  >;
  inventoryErrors: ProcessRefundRequest["InventoryDecisions"];
  setInventoryErrors: Dispatch<
    SetStateAction<ProcessRefundRequest["InventoryDecisions"]>  
    >;
    handleShowMsg?: (msg: string, err: boolean) => void;
};

const InventoryDecisions: FunctionComponent<InventoryDecisionsProps> = ({
  refundDetails,
  processRefundPayload,
  setProcessRefundPayload,
  inventoryErrors,
  setInventoryErrors,
  handleShowMsg,
}) => {
  const handleInventoryDecisionChange = (
    InventoryDecisionId: number,
    lineItemId: number
  ) => {
    const updatedInventoryDecisions =
      processRefundPayload?.InventoryDecisions?.map((item) => {
        if (item.LineItemId === lineItemId) {
          return {
            ...item,
            InventoryDecisionPerQtys: [
              {
                ...item.InventoryDecisionPerQtys[0],
                InventoryDecisionId,
              },
            ],
          };
        }
        return item;
      })!;
    setProcessRefundPayload({
      ...processRefundPayload!,
      InventoryDecisions: updatedInventoryDecisions,
    });
    setInventoryErrors(
      inventoryErrors.filter((i) => i.LineItemId !== lineItemId)
    );
  };
  return (
    <>
      {refundDetails && refundDetails?.InventoryDecisions?.length > 0 && (
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {RefundTableCol.map((header, index) => (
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
                  refundDetails.InventoryDecisions.map((row, index) => {
                    const inventoryError = inventoryErrors.find(
                      (i) => i.LineItemId === row.LineItemId
                    );
                    const inventoryOptions = row.InventoryDecision
                      ? row.InventoryDecision.map((item) => {
                          return {
                            label: item.Description,
                            value: item.Id,
                          } as SelectOptions;
                        })
                      : [];
                    const value = processRefundPayload?.InventoryDecisions.find(
                      (item) => item.LineItemId === row.LineItemId
                    )?.InventoryDecisionPerQtys[0].InventoryDecisionId;
                    return (
                      <TableRow key={index}>
                        <TableCell className={`tableRowContent`}>
                          {row.OrderNumber}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.ProductName}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Quantity}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          <div
                            className={`${styles.selectInputTable} actionIconWrapper`}
                          >
                            {inventoryOptions.length > 0 && (
                              <SelectInput
                                error={inventoryError !== undefined}
                                options={inventoryOptions}
                                value={value}
                                placeholder="Select"
                                renderValue={(value) => {
                                  return (
                                    inventoryOptions.find(
                                      (s) => s.value === value
                                    )?.label || "Select"
                                  );
                                }}
                                onChange={(e) =>
                                  handleInventoryDecisionChange(
                                    e.target.value as number,
                                    row.LineItemId!
                                  )
                                }
                              />
                            )}
                            <p className="errorMessage">
                              {inventoryError !== undefined &&
                                "Please select a value"}
                            </p>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                {refundDetails?.InventoryDecisions?.length === 0 && (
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

export default InventoryDecisions;
