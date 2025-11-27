import dayjs from "dayjs";
import React, { useEffect, useState } from "react";

import { ReferAFriendDetailsDTO } from "@/types/overview.types";
import { ReferAFriendTableHeader } from "@/constants/patientOverview.constants";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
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
  Tooltip,
} from "@mui/material";

import style from "./ReferAFriend.module.scss";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import dynamic from "next/dynamic";

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const ReferAFriend = (props: {
  referAFriendDetails: ReferAFriendDetailsDTO[] | undefined;
  loadingLoyaltyClub: boolean;
}) => {
  const [page, setPage] = useState<number>(0);
  const { referAFriendDetails = [], loadingLoyaltyClub } = props;

  const [currentReferAFriend, setReferAFriend] = useState<
    ReferAFriendDetailsDTO[]
  >([]);

  useEffect(() => {
    if (referAFriendDetails && referAFriendDetails?.length > 0) {
      setReferAFriend(referAFriendDetails?.slice(0 + page * 3, 3 + page * 3));
    }
  }, [page, referAFriendDetails]);

  return (
    <div className={style.referContainer}>
      <Box component="div" className={style.referBox}>
        <div className={style.detailsWrapper}>
          <span className={style.titleContent}>Benefit</span>
          <span className={style.valueContent}>
            {currentReferAFriend?.length > 0
              ? currentReferAFriend[0]?.Benefit
              : ""}
          </span>
        </div>
        <div className={style.tablewrapper}>
          <TableContainer
            sx={{ overflow: "auto" }}
            className={style.tableContainerSection}
          >
            <Table>
              <TableHead>
                <TableRow className={style.tableRow}>
                  {ReferAFriendTableHeader.map((header, index) => (
                    <TableCell key={index} className={style.tableHeadContent}>
                      <span className={style.tableHeadText}>{header}</span>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {referAFriendDetails?.length > 0
                  ? currentReferAFriend?.map(
                      (row: ReferAFriendDetailsDTO, index: number) => (
                        <TableRow key={index} className={style.tableRow}>
                          <TableCell className={style.tableRowContent}>
                            {dayjs(row?.ActivityDate).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className={style.tableRowContent}>
                            {row?.TotalAvailableCount}
                          </TableCell>
                          <TableCell className={style.tableRowContent}>
                            <Tooltip title={row?.ReferredPatientName} arrow>
                              <span>{`#${row?.ReferredPatientId}`}</span>
                            </Tooltip>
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
          {referAFriendDetails?.length > 0 && (
            <Pagination
              className={style.paginationWrapper}
              count={Math.ceil(referAFriendDetails?.length / 3)}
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
      </Box>
    </div>
  );
};
export default ReferAFriend;
