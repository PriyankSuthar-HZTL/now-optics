import React, { FunctionComponent, useEffect, useState } from "react";
import { Box } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  PaginationItem,
} from "@mui/material";
import style from "./EyeWearProtectionPlan.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { EyewearProtectionPlanTableHeader } from "../../../../constants/account.constants";
import {
  EyeWearProtectionPlanHistoryDTO,
} from "@/types/MyAccount.types";
import dayjs from "dayjs";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import EyeWearPlanHistoryModal from "./ViewHistoryModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const MyAcountEyeWearProtectionPlan = ({
  eyeWearProtectionPlanDetails,
  patientId,
}: {
  eyeWearProtectionPlanDetails: EyeWearProtectionPlanHistoryDTO[] | null;
  patientId: string;
}) => {
  const loading = useAxiosLoader();
  const [showEyeWearProtectionPlan, setShowEyeWearProtectionPlan] =
    useState(false);
  const [page, setPage] = useState<number>(0);
  const [currentPlanDetails, setCurrentPlanDetails] = useState<
    EyeWearProtectionPlanHistoryDTO[]
  >([]);
  const [viewHistoryModal, setViewHistoryModal] = useState<boolean>(false);
  const handleToggle = () => {
    setShowEyeWearProtectionPlan(!showEyeWearProtectionPlan);
  };
  useEffect(() => {
    if (
      eyeWearProtectionPlanDetails &&
      eyeWearProtectionPlanDetails?.length > 0
    ) {
      setCurrentPlanDetails(
        eyeWearProtectionPlanDetails?.slice(0 + page * 3, 3 + page * 3)
      );
    }
  }, [page, eyeWearProtectionPlanDetails]);

  function handleViewHistoryModal(): void {
    setViewHistoryModal(true);
  }

  return (
    <div className={style.eyeProtectionContainer}>
      <Box component="div" className={style.eyeProtectionBox}>
        <div className={style.headingWrapper}>
          <span className={style.headingText}>Eyewear Protection Plan</span>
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
        {showEyeWearProtectionPlan && (
          <div>
            <div className={style.tablewrapper}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table className={style.eyeWeartable}>
                  <TableHead>
                    <TableRow className={style.tableRow}>
                      {EyewearProtectionPlanTableHeader.map((header, index) => (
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
                    {currentPlanDetails &&
                      currentPlanDetails.map((row, index) => (
                        <TableRow key={index} className={style.tableRow}>
                          <TableCell className={style.tableRowContent}>
                            {row.Warranty}
                          </TableCell>
                          <TableCell className={style.tableRowContent}>
                            {row.OrderNumber}
                          </TableCell>
                          <TableCell className={style.tableRowContent}>
                            {dayjs(row.ExpiryDate).format(DATE_FORMAT)}
                          </TableCell>
                        </TableRow>
                      ))}
                    {eyeWearProtectionPlanDetails?.length === 0 && loading && (
                      <LoadingScreen screenType={LOADING} />
                    )}
                    {!loading && eyeWearProtectionPlanDetails?.length === 0 ? (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    ) : null}
                  </TableBody>
                </Table>
                {eyeWearProtectionPlanDetails &&
                  eyeWearProtectionPlanDetails.length > 0 && (
                    <Pagination
                      className={style.paginationWrapper}
                      count={Math.ceil(eyeWearProtectionPlanDetails.length / 3)}
                      onChange={(e, page) => setPage(page - 1)}
                      page={page + 1}
                      variant="outlined"
                      shape="rounded"
                      renderItem={(item) => (
                        <PaginationItem
                          {...item}
                          className={style.paginationItem}
                        />
                      )}
                      size="large"
                    />
                  )}
              </TableContainer>
            </div>
            <div className={style.redeemClubWrapper}>
              <span
                className={style.redeemText}
                onClick={() => handleViewHistoryModal()}
              >
                Past Eyewear Protection Plans
              </span>
            </div>
          </div>
        )}
      </Box>
      {viewHistoryModal && (
        <EyeWearPlanHistoryModal
          modalOpen={viewHistoryModal}
          setModalOpen={setViewHistoryModal}
          patientId={patientId}
          userType={USER_TYPE.PATIENT}
        />
      )}
    </div>
  );
};
export default MyAcountEyeWearProtectionPlan;
