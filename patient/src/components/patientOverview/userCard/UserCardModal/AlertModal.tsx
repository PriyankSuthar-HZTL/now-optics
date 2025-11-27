import React, { FunctionComponent, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import style from "./AlertModal.module.scss";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  ALertModalOverviewProps,
  AlertModalOverviewDTO,
  PatientDataTabPanelDTO,
} from "@root/patient/src/types/Patient.types";
import { getPatientAlerts } from "@root/patient/src/service/overview.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/patient/src/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor, Skeleton, Tooltip } from "@mui/material";
import { useRouter } from "next/router";
import Image from "next/image";
import DownloadIcon from "@root/assets/Images/icons/download.svg";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@root/patient/src/constants/patient-permission.constant";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { archiveNote } from "@root/patient/src/service/notes.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

export default function AlertModal(props: ALertModalOverviewProps) {
  const { modalOpen, setModalOpen, patientOverviewData, patientId } = props;
  const { showSnackBar } = useSnackBar();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [canDelete, canCreate, canArchive, canView] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.NOTES,
    })
  ) as boolean[];
  const [currentNoteId, setCurrentNoteId] = React.useState<number>(0);
  const [openArchiveConfirmationModal, setOpenArchiveConfirmationModal] =
    React.useState<boolean>(false);
  const [alertModalOverviewData, setAlertModalOverviewData] = useState<
    AlertModalOverviewDTO[] | null
  >(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleClose = () => {
    setModalOpen(false);
    setAlertModalOverviewData(null);
  };

  const getAlerts = async (patientId: string) => {
    setLoading(true);
    await getPatientAlerts(patientId)
      .then((res) => {
        if (res.data?.Result.length) {
          setAlertModalOverviewData(res.data?.Result);
        } else {
          handleClose();
          props.onClose && props.onClose();
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (modalOpen) {
      getAlerts(patientId);
    }
  }, [patientId, modalOpen]);

  const handleViewAllAlerts = () => {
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
          query: { ...tabPanelData, tabPanelSelectedIndex: 11 },
        },
        `/patient/${patientOverviewData?.PatientId}`
      );
    } else {
      const newWindow = window.open(
        `/patient/${patientId}?tabPanelSelectedIndex=11`,
        "_blank"
      );

      if (newWindow) {
        newWindow.opener = null;
      }
    }
  };
  const openArchiveModal = (id: number) => {
    setCurrentNoteId(id);
    setOpenArchiveConfirmationModal(true);
  };
  const onCloseArchiveModal = () => {
    setOpenArchiveConfirmationModal(false);
  };
  const onArchiveNote = async (id: number) => {
    props.setLoading && props.setLoading(true);
    archiveNote(id, true)
      .then((response) => {
        if (response?.status === 200) {
          onCloseArchiveModal();
          getAlerts(patientId);
          if (props.handleShowMsg) {
            props.handleShowMsg(response?.data?.SuccessMessage, false);
          } else {
            showSnackBar(
              response?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
        }
      })
      .catch((error) => {
        if (props.handleShowMsg) {
          props.handleShowMsg(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            true
          );
        } else {
          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      })
      .finally(() => {
        props.setLoading && props.setLoading(false);
      });
  };

  return (
    <div>
      <Modal
        open={modalOpen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className={style.modalContainer}>
          <div className={style.headingwrapper}>
            <p className={style.headingText}>Alert</p>
            <div className={style.closeIconWrapper} onClick={handleClose}>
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
          <div className={style.alertSectionConatiner}>
            {!loading ? (
              <>
                {alertModalOverviewData &&
                  alertModalOverviewData.length > 0 &&
                  alertModalOverviewData.map((alertData, index) => {
                    return (
                      <div key={index}>
                        <div className={style.boxWrapper}>
                          <div className={style.alertBody}>
                            <div className={style.alertIconWrapper}>
                              <IconSVG
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="#D43E0E"
                                name="alert_icon"
                              />
                            </div>
                            <div className={style.alertTextWrapper}>
                              <span className={style.alertText}>
                                {alertData.Category} : {alertData.Note}
                              </span>
                              {/* Enhancement added as per feedback */}
                              {/* <div className={style.alertLinkWrapper}>
                        <span
                          className={style.alertLinkText}
                          onClick={handleViewAllAlerts}
                        >
                          View Note
                        </span>
                      </div> */}
                            </div>
                          </div>
                          <div className={style.toolTipWrapper}>
                            {canArchive && props?.isOCC && !isCDC && (
                              <div
                                className={style.toolTipBody}
                                onClick={() => openArchiveModal(alertData?.Id)}
                              >
                                <Tooltip title="Archive">
                                  <Image
                                    src={DownloadIcon}
                                    alt="archive"
                                    height={18}
                                    width={18}
                                    className={style.iconStyle}
                                  />
                                </Tooltip>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </>
            ) : (
              <>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    variant="rectangular"
                    height={"25px"}
                    style={{ marginTop: "10px" }}
                  />
                ))}
              </>
            )}
          </div>

          <div className={style.buttonWrapper}>
            {!loading ? (
              <button className={style.button} onClick={handleViewAllAlerts}>
                View All Alerts
              </button>
            ) : (
              <Skeleton
                variant="rectangular"
                height={"35px"}
                width={"180px"}
                style={{ marginTop: "10px" }}
              />
            )}
          </div>

          {openArchiveConfirmationModal && (
            <ConfirmationModal
              open={openArchiveConfirmationModal}
              handleClose={onCloseArchiveModal}
              performAction={onArchiveNote}
              content={
                "Are you sure you want to archive this note? If Yes, you cannot undo this action."
              }
              Id={currentNoteId}
              btnOneText={"CANCEL"}
              btnTwoText={"YES"}
            />
          )}
        </Box>
      </Modal>
    </div>
  );
}
