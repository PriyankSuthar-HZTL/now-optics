import React, { FunctionComponent } from "react";
import { Box } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import style from "./FrameClub.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { FrameClubTableHeader } from "../../../../constants/account.constants";
import FrameClubModal from "./FrameClubModal/FrameClubModal";
import { FrameClubDetailsDTO } from "@/types/MyAccount.types";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const MyAccountFrameClub = ({
  frameclubdetails,
  patientId,
}: {
  frameclubdetails: FrameClubDetailsDTO | null;
  patientId: string;
}) => {
  const loading = useAxiosLoader();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [showFrameClub, setShowFrameClub] = React.useState(false);
  const handleToggle = () => {
    setShowFrameClub(!showFrameClub);
  };

  function handlePastRedeemedModal(): void {
    setModalOpen(true);
  }

  return (
    <div className={style.frameClubContainer}>
      <Box component="div" className={style.frameClubBox}>
        <div className={style.headingWrapper}>
          <span className={style.headingText}>Frame Club</span>
          <div onClick={() => handleToggle()} className={style.collapseArrow}>
            <IconSVG
              width="11"
              height="12"
              viewBox="0 0 15 12"
              fill="#4d4d4d"
              name="arrow_down"
            />
          </div>
        </div>
        {showFrameClub && (
          <div>
            <div className={style.detailsWrapper}>
              <span className={style.titleContent}>Benefit</span>
              <span className={style.valueContent}>
                {frameclubdetails?.Benefit}
              </span>
            </div>
            <div className={style.tablewrapper}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow className={style.tableRow}>
                      {FrameClubTableHeader.map((header, index) => (
                        <TableCell
                          key={index}
                          className={style.tableHeadContent}
                        >
                          <span className={style.tableHeadText}>{header}</span>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {frameclubdetails && (
                      <TableRow className={style.tableRow}>
                        <TableCell className={style.tableRowContent}>
                          {frameclubdetails?.ActivityDate &&
                            dayjs(frameclubdetails?.ActivityDate).format(
                              DATE_FORMAT
                            )}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {frameclubdetails?.TotalAvailableCount !== null
                            ? frameclubdetails?.TotalAvailableCount
                            : "Unlimited"}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {frameclubdetails?.TotalRedeemedCount}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          <Tooltip
                            title={`${frameclubdetails?.TransferredToPatientName}  #${frameclubdetails?.TransferredToPatientId}`}
                            arrow
                          >
                            <p className={style.tooltip}>
                              {frameclubdetails?.TransferredToCount}
                            </p>
                          </Tooltip>
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          <Tooltip
                            title={`${frameclubdetails?.TransferredFromPatientName} #${frameclubdetails?.TransferredFromPatientId}`}
                            arrow
                          >
                            <p className={style.tooltip}>
                              {frameclubdetails?.TransferredFromCount}
                            </p>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    )}
                    {!frameclubdetails && loading && (
                      <LoadingScreen screenType={LOADING} />
                    )}
                    {!loading && !frameclubdetails ? (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
            <div className={style.redeemClubWrapper}>
              <span
                className={style.redeemText}
                onClick={() => handlePastRedeemedModal()}
              >
                Past Redeemed Frame Clubs
              </span>
            </div>
          </div>
        )}
        {modalOpen && (
          <FrameClubModal
            modalOpen={modalOpen}
            setModalOpen={setModalOpen}
            patientId={patientId}
          />
        )}
      </Box>
    </div>
  );
};
export default MyAccountFrameClub;
