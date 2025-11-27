import style from "./CCReport.module.scss";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { CC_REPORT_TABLE_HEADER } from "@/constants/CCReport.constants";
const CCReportNestedTable = ({ data }: { data: any }) => {
  return (
    <div className={style.nestedTableWrapper}>
      <div>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                {CC_REPORT_TABLE_HEADER.map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      <span className="tableHeadText">{header.name}</span>
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data.length > 0 &&
                data.map((row: any, index: number) => (
                  <TableRow key={index} style={{ width: "10%" }}>
                    <TableCell
                      className={`tableRowContent ${style.borderLeft}`}
                      style={{ width: "10%" }}
                    >
                      {row.StoreNumber}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "10%" }}
                    >
                      {row.OrderGroupId}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "10%" }}
                    >
                      {row.OrderCategory}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.patientId}`}
                      onClick={() => {
                        const newWindow = window.open(
                          `/patient/${row.PatientId}?tabPanelSelectedIndex=0`,
                          "_blank"
                        );

                        if (newWindow) {
                          newWindow.opener = null; // To prevent the new window from having access to the opener
                        }
                      }}
                      style={{ width: "10%" }}
                    >
                      {row.PatientId}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "10%" }}
                    >
                      {row.PatientName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "10%" }}
                    >
                      {row.SoldBy}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "10%" }}
                    >
                      {row.TenderType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      style={{ width: "17%" }}
                    >
                      ${row.PaidAmount.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default CCReportNestedTable;
