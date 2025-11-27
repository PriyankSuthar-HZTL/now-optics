import { SupplyDTO } from "@/types/contactLensCalculator.types";
import style from "../ContactLensCalculator.module.scss";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

interface SupplyTableWithRebateProps {
  headingText: string;
  tableProps: string;
  rightEyeData: SupplyDTO;
  leftEyeData: SupplyDTO;
}

const SupplyTableWithRebate = (props: SupplyTableWithRebateProps) => {
  const { headingText, tableProps, rightEyeData, leftEyeData } = props;
  const combinedData = [rightEyeData, leftEyeData];

  return (
    <div>
      <div className={style.headingWrapper}>
        <h2 className={"iris_table_heading"}>{headingText}</h2>
      </div>
      <div className={`iris_table ${style.tableWrapper}`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                <TableCell className="tableHeadContent">
                  <span className={style.tableHeadText}>Pack Size</span>
                </TableCell>
                <TableCell className="tableHeadContent">
                  <span className={style.tableHeadText}># Boxes</span>
                </TableCell>
                <TableCell className="tableHeadContent">
                  <span className={style.tableHeadText}>
                    {tableProps === "AnnualSupply"
                      ? "20% OFF Box Price"
                      : "10% OFF Box Price"}
                  </span>
                </TableCell>
                <TableCell className="tableHeadContent">
                  <span className={style.tableHeadText}>Subtotal</span>
                </TableCell>
                <TableCell className="tableHeadContent">
                  <span className={style.tableHeadText}>
                    After Rebate Box Price
                  </span>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {combinedData &&
                combinedData.map((item, index) => (
                  <TableRow key={index} sx={{ height: "25px" }}>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {item?.PackSize ? `${item.PackSize} Pack` : "-"}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {item?.NoOfBoxes ? item.NoOfBoxes : "-"}
                    </TableCell>

                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {item?.BoxPriceAfterPromotion
                        ? `$${item?.BoxPriceAfterPromotion}`
                        : "-"}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {item?.TotalPriceAfterPromotion
                        ? `$${item?.TotalPriceAfterPromotion}`
                        : "-"}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {item?.AfterRebateBoxPrice
                        ? `$${item?.AfterRebateBoxPrice}`
                        : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              <TableRow>
                <TableCell sx={{ border: "none" }}></TableCell>
                <TableCell sx={{ border: "none" }}></TableCell>
                <TableCell sx={{ border: "none", textAlign: "right" }}>
                  <span className={style.textStyle}>Today&apos;s Total </span>
                </TableCell>

                <TableCell sx={{ border: "none" }}>
                  <span className={style.textStyle}>
                    {rightEyeData?.TotalPriceAfterPromotion ||
                    leftEyeData?.TotalPriceAfterPromotion
                      ? ` $${(
                          (Number(rightEyeData?.TotalPriceAfterPromotion) ||
                            0) +
                          (Number(leftEyeData?.TotalPriceAfterPromotion) || 0)
                        ).toFixed(2)}`
                      : " - "}
                  </span>
                </TableCell>
                <TableCell
                  sx={{
                    border: "none",
                    textAlign: "right",
                    padding: "10px 0px",
                  }}
                >
                  <div className={style.afterRebateSection}>
                    <span className={style.afterRebateText}>
                      {`After`.toUpperCase()} <br /> {"Rebate".toUpperCase()}
                    </span>
                    <span className={style.afterRebateText}>
                      {rightEyeData?.TotalAfterRebatePrice ||
                      leftEyeData?.TotalAfterRebatePrice
                        ? ` $${(
                            (Number(rightEyeData?.TotalAfterRebatePrice) || 0) +
                            (Number(leftEyeData?.TotalAfterRebatePrice) || 0)
                          ).toFixed(2)}`
                        : " - "}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default SupplyTableWithRebate;
