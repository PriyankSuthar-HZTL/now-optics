import style from "./PatientActivitySection.module.scss";
import { Box, Grid } from "@mui/material";
import RefundCard from "./refundCard/RefundCard";
import InsuranceCard from "./insuranceCard/InsuranceCard";
import {
  PatientActivitySectionProps,
  PatientDataTabPanelDTO,
} from "@/types/Patient.types";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { DATE_TIME_FORMAT } from "@root/host/src/constants/common.constants";

const PatientActivitySection = (props: PatientActivitySectionProps) => {
  const { patientOverviewData, canGetAllInsurance, canGetProductOrder } = props;

  const hasIntakeAccess = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MEDICAL_FORM,
    })
  ) as boolean[];

  const router = useRouter();

  const handleIntakeDetailsClick = () => {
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
          query: { ...tabPanelData, tabPanelSelectedIndex: 12 },
        },
        `/patient/${patientOverviewData?.PatientId}`
      );
    }
  };
  return (
    <div className={style.patientActivitySectionContainer}>
      <div
        className={`roundedCardWithBorder ${style.patientActivityContainer}`}
      >
        <span className={style.headingText}>Patient Activity</span>
        <div className={`roundedCardWithBorder ${style.appointmentWrapper}`}>
          <span className={style.appointmentText}>Appointments</span>
          <div className={style.appointmentDetails}>
            <div className={style.todayAppointmentWrapper}>
              <span className={style.titleContent}>Today</span>
              <span className={style.valueContent}>
                {patientOverviewData?.Appointments?.Today
                  ? dayjs(patientOverviewData?.Appointments.Today).format(
                      DATE_TIME_FORMAT
                    )
                  : "-"}
              </span>
            </div>
            <div>
              <span className={style.upcomingContent}>Upcoming</span>
              <span className={style.valueContent}>
                {patientOverviewData?.Appointments?.Upcoming
                  ? dayjs(patientOverviewData?.Appointments.Upcoming).format(
                      DATE_TIME_FORMAT
                    )
                  : "-"}
              </span>
            </div>
          </div>
        </div>
        <div className={`roundedCardWithBorder ${style.intakeFormWrapper}`}>
          <span className={style.intakeText}>Medical Form</span>
          <div className={style.intakeDetails}>
            <span className={style.titleContent}>
              {patientOverviewData?.IsIntakeCompleted
                ? "Complete"
                : "Not Complete"}
            </span>
            {hasIntakeAccess.every((access) => access === true) && (
              <span
                className={style.valueContent}
                style={{ cursor: "pointer" }}
                onClick={handleIntakeDetailsClick}
              >
                {patientOverviewData?.IsIntakeCompleted
                  ? "View Details"
                  : "Update Form"}
              </span>
            )}
          </div>
        </div>
        <div className={`roundedCardWithBorder ${style.visitedStoreWrapper}`}>
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={2} className={style.visitedDetails}>
              <Grid item xs={4}>
                <span className={style.titleContent}>Store Visited</span>
              </Grid>
              <Grid item xs={8}>
                <span className={style.valueContent}>
                  {patientOverviewData?.StoreVisited
                    ? patientOverviewData?.StoreVisited
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={4}>
                <span className={style.titleContent}>Date of Visit</span>
              </Grid>
              <Grid item xs={8}>
                <span className={style.valueContent}>
                  {patientOverviewData?.DateOfVisit
                    ? dayjs(patientOverviewData?.DateOfVisit).format(
                        "ddd MM/DD/YYYY hh:mmA"
                      )
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={4}>
                <span className={style.titleContent}>Prescription used</span>
              </Grid>
              <Grid item xs={8}>
                <span className={style.valueContent}>
                  {patientOverviewData?.PrescriptionUsed
                    ? patientOverviewData?.PrescriptionUsed
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={4}>
                <span className={style.titleContent}>Order ID</span>
              </Grid>
              <Grid item xs={8}>
                <span className={style.valueContent}>
                  {patientOverviewData?.OrderNumber
                    ? patientOverviewData?.OrderNumber
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={4}>
                <span className={style.titleContent}>Notes</span>
              </Grid>
              <Grid item xs={8}>
                <span className={style.valueContent}>
                  {patientOverviewData?.Notes
                    ? patientOverviewData?.Notes
                    : "-"}
                </span>
              </Grid>
            </Grid>
          </Box>
        </div>
      </div>
      <RefundCard
        patientOverviewData={patientOverviewData}
        canGetProductOrder={canGetProductOrder}
      />
      <InsuranceCard
        patientOverviewData={patientOverviewData}
        canGetAllInsurance={canGetAllInsurance}
      />
    </div>
  );
};

export default PatientActivitySection;
