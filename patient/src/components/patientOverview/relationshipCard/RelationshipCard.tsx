import * as React from "react";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Card } from "@mui/material";
import style from "./RelationshipCard.module.scss";
import {
  PatientDataDTO,
  PatientDataTabPanelDTO,
  RelationshipCardOverviewProps,
} from "@/types/Patient.types";
import { getPatient } from "@/service/demographics.service";
import { useRouter } from "next/router";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

export default function RelationshipCard(props: RelationshipCardOverviewProps) {
  const { patientOverviewData } = props;
  const router = useRouter();
  const { showSnackBar } = useSnackBar();

  const getPatientData = async (patientIdForRoute: number) => {
    await getPatient(patientIdForRoute)
      .then((res) => {
        let patientDetails = res.data?.Result;
        let routeToPatientDetails: PatientDataDTO = {
          Id: patientDetails.Id,
          FirstName: patientDetails.FirstName,
          LastName: patientDetails.LastName,
          Email: patientDetails.Email,
          PhoneNumber: patientDetails.PrimaryPhoneNo.PhoneNumber,
          Dob: patientDetails.Dob,
          IsdCode: patientDetails.PrimaryPhoneNo.IsdCode,
        };
        router.push(
          {
            pathname: `/patient/${patientIdForRoute}`,
            query: { ...routeToPatientDetails },
          },
          `/patient/${patientIdForRoute}`
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handlePatientIdClickForRoute = (patientIdForRoute: number) => {
    getPatientData(patientIdForRoute);
  };

  const handleViewAllRelationships = () => {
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
          query: { ...tabPanelData, tabPanelSelectedIndex: 3 },
        },
        `/patient/${patientOverviewData?.PatientId}`
      );
    }
  };

  return (
    <Card className={`roundedCardWithBorder ${style.relationshipContent}`}>
      <h4 className={style.headingContent}>Relationships</h4>
      <TableContainer sx={{ overflow: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell className={style.tableHeadContent}>Name</TableCell>
              <TableCell className={style.tableHeadContent}>Relation</TableCell>
              <TableCell className={style.tableHeadContent}>
                Patient ID
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patientOverviewData?.Relationships &&
            patientOverviewData?.Relationships.length > 0
              ? patientOverviewData?.Relationships.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className={style.tableRowContent}>
                      {row.Name}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {row.Relation}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      <span
                        className={style.linkText}
                        onClick={() =>
                          handlePatientIdClickForRoute(row.PatientId)
                        }
                      >
                        {row.PatientId}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              : patientOverviewData?.Relationships &&
                patientOverviewData?.Relationships.length === 0 && (
                  <TableRow
                    className={style.noRecordFoundText}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell colSpan={6} data-testid="empty-cell">
                      No Record found
                    </TableCell>
                  </TableRow>
                )}
          </TableBody>
        </Table>
      </TableContainer>
      <span className={style.viewAllText} onClick={handleViewAllRelationships}>
        {" "}
        View All
      </span>
    </Card>
  );
}
