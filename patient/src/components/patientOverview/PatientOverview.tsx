import CircularBarSection from "./circularBarSection/CircularBarSection";
import UserCard from "./userCard/UserCard";
import style from "./PatientOverview.module.scss";
import ActiveLoyaltyClubMembership from "./activeLoyaltyClubMembership/ActiveLoyaltyClubMembership";
import PatientActivitySection from "./patientActivitySection/PatientActivitySection";
import CartItemSlider from "./sliderSection/cartItemSlider/CartItemSlider";
import {
  PatientOverviewDTO,
  PatientOverviewProps,
} from "@/types/Patient.types";
import { getPatientOverview } from "@/service/overview.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor, Box, useMediaQuery } from "@mui/material";
import { FunctionComponent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PatientSkeleton = dynamic(() => import("host/PatientSkeleton"), {
  ssr: false,
}) as FunctionComponent<{ showTopBar: boolean }>;

const PatientOverview = (props: PatientOverviewProps) => {
  const [
    canGetPatientOverview,
    canGetLoyaltyClub,
    canGetProductOrder,
    canGetAllInsurance,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OVERVIEW,
    })
  ) as boolean[];
  const { patientData } = props;
  const { showSnackBar } = useSnackBar();
  const [patientOverviewData, setPatientOverviewData] =
    useState<PatientOverviewDTO | null>(null);
  const [isOverviewApiCall, setIsOverviewApiCall] = useState<boolean>(false);
  const largeDevice = useMediaQuery("(max-width: 1680px)");

  const getPatientOverviewData = async (patientId: string) => {
    await getPatientOverview(patientId)
      .then((res) => {
        setPatientOverviewData(res.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (patientData) {
      getPatientOverviewData(patientData?.id);
    }
  }, [patientData?.id, isOverviewApiCall]);

  return (
    <Box sx={{ minHeight: "700px" }}>
      {patientOverviewData !== null ? (
        <>
          <div className={style.patientOverviewContainer}>
            {canGetPatientOverview && (
              <UserCard
                patientOverviewData={patientOverviewData}
                setIsOverviewApiCall={setIsOverviewApiCall}
                isOverviewApiCall={isOverviewApiCall}
              />
            )}
            <div className={style.sectionWrapper}>
              <CircularBarSection
                patientOverviewData={patientOverviewData}
                setIsOverviewApiCall={setIsOverviewApiCall}
                isOverviewApiCall={isOverviewApiCall}
              />
              <div className={style.cardsSection}>
                {canGetLoyaltyClub && (
                  <ActiveLoyaltyClubMembership
                    patientId={patientData?.id}
                    patientOverviewData={patientOverviewData}
                  />
                )}
                <PatientActivitySection
                  patientOverviewData={patientOverviewData}
                  canGetProductOrder={canGetProductOrder}
                  canGetAllInsurance={canGetAllInsurance}
                />
              </div>
              {!largeDevice && <CartItemSlider patientId={patientData?.id} />}
            </div>
          </div>

          {largeDevice && <CartItemSlider patientId={patientData?.id} />}
        </>
      ) : (
        <PatientSkeleton showTopBar={false} />
      )}
    </Box>
  );
};
export default PatientOverview;
