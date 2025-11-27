import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import style from "./InsuranceCard.module.scss";
import {
  InsuranceOverviewSectionProps,
  PatientDataTabPanelDTO,
} from "@/types/Patient.types";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import { InsuranceCardTableHeader } from "@/constants/patientOverview.constants";
import { InsuranceCardDetailsDTO } from "@/types/overview.types";
import { DATE_FORMAT } from "@root/host/src/constants/common.constants";

const InsuranceCard = (props: InsuranceOverviewSectionProps) => {
  const { patientOverviewData, canGetAllInsurance } = props;

  const router = useRouter();

  const handleViewAllClick = () => {
    if (patientOverviewData) {
      const tabPanelData: PatientDataTabPanelDTO = {
        id: patientOverviewData?.PatientId.toString() as string,
        FirstName: patientOverviewData?.FirstName as string,
        LastName: patientOverviewData?.LastName as string,
        Dob: patientOverviewData?.Dob as string,
        Email: patientOverviewData?.Email as string,
        IsdCode: patientOverviewData?.PrimaryPhoneNo?.IsdCode as string,
        PhoneNumber: patientOverviewData?.PrimaryPhoneNo?.PhoneNumber as string,
      };

      router.push(
        {
          pathname: `/patient/${patientOverviewData?.PatientId}`,
          query: { ...tabPanelData, tabPanelSelectedIndex: 9 },
        },
        `/patient/${patientOverviewData?.PatientId}`
      );
    }
  };
  return (
    <div className={`roundedCardWithBorder ${style.insuranceCardContainer}`}>
      <div className={style.headingSection}>
        <span className={style.headingText}>Insurance/ Savings Plan</span>
      </div>
      <div className={style.tablewrapper}>
        <TableContainer
          sx={{ overflow: "auto" }}
          className={style.tableContainerSection}
        >
          <Table>
            <TableHead>
              <TableRow className={style.tableRow}>
                {InsuranceCardTableHeader.map((header, index) => (
                  <TableCell key={index} className={style.tableHeadContent}>
                    <span className={style.tableHeadText}>{header}</span>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {patientOverviewData?.Insurance &&
              patientOverviewData?.Insurance?.length > 0
                ? patientOverviewData?.Insurance?.map(
                    (row: InsuranceCardDetailsDTO, index: number) => (
                      <TableRow key={index} className={style.tableRow}>
                        <TableCell className={style.tableRowContent}>
                          {row.Plan}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {row?.LastUsedOn
                            ? dayjs(row.LastUsedOn).format(DATE_FORMAT)
                            : "-"}
                        </TableCell>
                      </TableRow>
                    )
                  )
                : patientOverviewData?.Insurance &&
                  patientOverviewData?.Insurance.length === 0 && (
                    <TableRow
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell
                        colSpan={6}
                        data-testid="empty-cell"
                        className={style.noRecordFoundText}
                      >
                        No Record found
                      </TableCell>
                    </TableRow>
                  )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <div className={style.viewAllSection}>
        {canGetAllInsurance && (
          <span className={style.viewAllText} onClick={handleViewAllClick}>
            View All
          </span>
        )}
      </div>
    </div>
  );
};

export default InsuranceCard;
