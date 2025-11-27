import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { EyewearProtectionPlanTableHeader } from "@/constants/patientOverview.constants";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  Box,
  Pagination,
  PaginationItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import style from "./EyewearProtectionPlan.module.scss";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { EyeWearProtectionPlanHistoryDTO } from "@/types/MyAccount.types";
import EyeWearPlanHistoryModal from "@/components/account/myAccountLoyaltyClub/eyeWearProtectionPlan/ViewHistoryModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const EyewearProtectionPlan = (props: {
  eyeWearProtectionPlanDetails: EyeWearProtectionPlanHistoryDTO[] | undefined;
  loadingLoyaltyClub: boolean;
  patientId: string;
}) => {
  const [page, setPage] = useState<number>(0);
  const { eyeWearProtectionPlanDetails = [], loadingLoyaltyClub } = props;
  const [viewHistoryModal, setViewHistoryModal] = useState<boolean>(false);
  const [currentEyeWearProtectionPlan, setEyeWearProtectionPlan] = useState(
    eyeWearProtectionPlanDetails?.slice(0, 3)
  );

  useEffect(() => {
    if (
      eyeWearProtectionPlanDetails &&
      eyeWearProtectionPlanDetails?.length > 0
    ) {
      setEyeWearProtectionPlan(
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
        <div className={style.tablewrapper}>
          <TableContainer
            sx={{ overflow: "auto" }}
            className={style.tableContainerSection}
          >
            <Table>
              <TableHead>
                <TableRow className={style.tableRow}>
                  {EyewearProtectionPlanTableHeader.map((header, index) => (
                    <TableCell key={index} className={style.tableHeadContent}>
                      <span className={style.tableHeadText}>{header}</span>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {eyeWearProtectionPlanDetails?.length > 0
                  ? currentEyeWearProtectionPlan?.map(
                      (row: EyeWearProtectionPlanHistoryDTO, index: number) => (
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
                      )
                    )
                  : !loadingLoyaltyClub && (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    )}
              </TableBody>
            </Table>
          </TableContainer>
          {eyeWearProtectionPlanDetails?.length > 0 && (
            <Pagination
              className={style.paginationWrapper}
              count={Math.ceil(eyeWearProtectionPlanDetails?.length / 3)}
              onChange={(e, page) => setPage(page - 1)}
              page={page + 1}
              variant="outlined"
              shape="rounded"
              renderItem={(item) => (
                <PaginationItem {...item} className={style.paginationItem} />
              )}
              size="large"
            />
          )}
        </div>
        <div className={style.redeemClubWrapper}>
          <span
            className={style.redeemText}
            onClick={() => handleViewHistoryModal()}
          >
            Past Eyewear Protection Plans
          </span>
        </div>
      </Box>
      {viewHistoryModal && (
        <EyeWearPlanHistoryModal
          modalOpen={viewHistoryModal}
          setModalOpen={setViewHistoryModal}
          patientId={props.patientId}
          userType={USER_TYPE.ASSOCIATE}
        />
      )}
    </div>
  );
};
export default EyewearProtectionPlan;
