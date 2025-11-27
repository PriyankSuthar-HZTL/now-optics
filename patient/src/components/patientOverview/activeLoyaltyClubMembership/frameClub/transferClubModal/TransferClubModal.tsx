import {
  PatientOverviewFrameClubDetailsDTO,
  TransferClubModalProps,
} from "@/types/overview.types";
import style from "./TransferClubModal.module.scss";
import { AlertColor, Divider } from "@mui/material";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import React from "react";
import { PatientDatatype } from "@/types/Patient.types";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientOverview.constants";
import { getPatient } from "@/service/demographics.service";
import { PatientType } from "@/types/demographics.types";
import TransferClubFormPage from "./transferClubFormPage/TransferClubFormPage";
import { getPatientOverviewFrameClubDetails } from "@/service/overview.service";
import { SearchPatientBarProps } from "@root/host/src/types/addPatientModal.types";

const SearchPatientBar = dynamic(() => import("host/SearchPatientBar"), {
  ssr: false,
}) as FunctionComponent<SearchPatientBarProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TransferClubModal = (props: TransferClubModalProps) => {
  const { showSnackBar } = useSnackBar();
  const [patientDataSelectedForTransfer, setPatientDataSelectedForTransfer] =
    React.useState<PatientType | null>(null);
  const [patientFrameClubDeatils, setPatientFrameClubDeatils] =
    React.useState<PatientOverviewFrameClubDetailsDTO | null>(null);
  const [recentlyCreatedPatientId, setRecentlyCreatedPatientId] =
    React.useState(0);

  const handleClose = () => props.setOpenTransferClubModal(false);

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  useEffect(() => {
    if (recentlyCreatedPatientId) {
      getPatientInformationById(recentlyCreatedPatientId);
      getPatientFrameClubDetailsById(props.patientId);
    }
  }, [recentlyCreatedPatientId]);

  const getPatientInformationById = async (patientId: number) => {
    await getPatient(patientId)
      .then((res) => {
        setPatientDataSelectedForTransfer(res?.data?.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPatientFrameClubDetailsById = async (patientId: string) => {
    await getPatientOverviewFrameClubDetails(patientId)
      .then((res) => {
        setPatientFrameClubDeatils(res?.data?.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const performPatientSelectAction = (option: PatientDatatype) => {
    getPatientInformationById(option.Id);
    getPatientFrameClubDetailsById(props.patientId);
  };

  return (
    <div className={style.patientTransferClubModalContainer}>
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>Transfer Frame Club</h1>
        <div
          className={style.closeIconWrapper}
          onClick={handleClose}
          data-testid="close-icon"
        >
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      <div className={style.modalContent}>
        <SearchPatientBar
          performPatientSelectAction={performPatientSelectAction}
          recentlyCreatedPatientId={recentlyCreatedPatientId}
          setRecentlyCreatedPatientId={setRecentlyCreatedPatientId}
          isFromDiffModule={true}
          setSnackBar={setSnackBar}
        />
        {patientDataSelectedForTransfer && (
          <TransferClubFormPage
            patientDataSelectedForTransfer={patientDataSelectedForTransfer}
            setOpenTransferClubModal={props.setOpenTransferClubModal}
            patientFrameClubDeatils={patientFrameClubDeatils}
            getLoyaltyClub={props?.getLoyaltyClub}
            patientId={patientDataSelectedForTransfer?.Id?.toString()}
          />
        )}
      </div>
    </div>
  );
};

export default TransferClubModal;
