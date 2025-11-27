import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect } from "react";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { FrameClubDetailsDTO } from "@/types/overview.types";
import { FrameClubTableHeader } from "@/constants/patientOverview.constants";
import { getPastRedeemedFrameDetails } from "@/service/overview.service";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import FrameClubModal from "./FrameClubModal/FrameClubModal";
import style from "./FrameClub.module.scss";
import transferIcon from "@root/assets/Images/icons/transferClub.svg";
import Image from "next/image";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import TransferClubModal from "./transferClubModal/TransferClubModal";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const FrameClub = (props: {
  frameClubDetails: FrameClubDetailsDTO | undefined;
  patientId: string;
  loadingLoyaltyClub: boolean;
  getLoyaltyClub: () => void;
}) => {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [pastRedeemedFrames, setPastRedeemedFrames] = React.useState<
    FrameClubDetailsDTO[]
  >([]);
  const [pastRedeemedFramesCount, setPastRedeemedFramesCount] =
    React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [openTransferClubModal, setOpenTransferClubModal] =
    React.useState(false);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);

  const { showSnackBar } = useSnackBar();

  const { frameClubDetails, loadingLoyaltyClub } = props;

  const getPastRedeemedFrame = async () => {
    const params = tableQueryParams(page, rowsPerPage, null, null);
    getPastRedeemedFrameDetails(props?.patientId, params)
      .then((response) => {
        if (response?.status === 200) {
          setPastRedeemedFrames(response?.data?.Result?.Results);
          setPastRedeemedFramesCount(response?.data?.Result?.RowCount);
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
    setPage(0);
    setRowsPerPage(5);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      getPastRedeemedFrame();
    }
  }, [page, rowsPerPage, modalOpen]);

  const handleOpen = () => {
    setModalOpen(true);
  };

  const handleTransferClick = () => {
    setOpenTransferClubModal(true);
  };

  const transferFrameClub = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.TRANSFER_FRAME_CLUB,
    })
  ) as boolean[];

  const canTransferFrameClub = () => {
    return transferFrameClub.every((access) => access === true);
  };

  return (
    <div className={style.frameClubContainer}>
      <Box component="div" className={style.frameClubBox}>
        <div className={style.detailsWrapper}>
          <span className={style.titleContent}>Benefit</span>
          <span className={style.valueContent}>
            {frameClubDetails?.Benefit}
          </span>
        </div>
        <div className={`iris_table ${style.tablewrapper}`}>
          <TableContainer
            sx={{ overflow: "auto" }}
            className={style.tableContainerSection}
          >
            <Table>
              <TableHead>
                <TableRow className={style.tableRow}>
                  {FrameClubTableHeader.map((header, index) => (
                    <TableCell
                      key={index}
                      className={style.tableHeadContent}
                      style={{ textWrap: "wrap" }}
                    >
                      <span className={style.tableHeadText}>{header}</span>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {frameClubDetails?.ActivityDate ? (
                  <TableRow className={style.tableRow}>
                    <TableCell className={style.tableRowContent}>
                      {dayjs(frameClubDetails?.ActivityDate).format(
                        DATE_FORMAT
                      )}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {frameClubDetails?.TotalAvailableCount === null
                        ? "Unlimited"
                        : frameClubDetails?.TotalAvailableCount}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {frameClubDetails?.TotalRedeemedCount}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {frameClubDetails?.TransferredToCount}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {frameClubDetails?.TransferredFromCount}
                    </TableCell>
                  </TableRow>
                ) : (
                  !loadingLoyaltyClub && (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        <div className={style.redeemClubWrapper}>
          {frameClubDetails?.TotalAvailableCount !== 0 &&
            canTransferFrameClub() && (
              <Button
                className={style.transferClubBtn}
                onClick={handleTransferClick}
              >
                <div className={style.transferIconWrapper}>
                  {/* <Image
                    src={transferIcon}
                    alt="Transfer"
                    height={15}
                    width={16}
                    className={style.viewImageStyle}
                  /> */}
                  <IconSVG
                    width="16"
                    height="15"
                    viewBox="0 0 89 86"
                    fill="none"
                    fillP="var(--white)"
                    name="transfer_icon"
                  />
                </div>
                Transfer
              </Button>
            )}
          <span className={style.redeemText} onClick={handleOpen}>
            Past Redeemed Frame Clubs
          </span>
          {modalOpen && (
            <FrameClubModal
              loading={loading}
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
              data={pastRedeemedFrames}
              dataCount={pastRedeemedFramesCount}
              page={page}
              setPage={setPage}
              rowsPerPage={rowsPerPage}
              setRowsPerPage={setRowsPerPage}
            />
          )}
        </div>
      </Box>
      {openTransferClubModal && (
        <PrimaryModal
          modalOpen={openTransferClubModal}
          setModalOpen={setOpenTransferClubModal}
          modalInner={
            <TransferClubModal
              setOpenTransferClubModal={setOpenTransferClubModal}
              getLoyaltyClub={props?.getLoyaltyClub}
              patientId={props.patientId}
            />
          }
          cstmStyle={"transferClubModal"}
        />
      )}
    </div>
  );
};
export default FrameClub;
