import React, { FunctionComponent, useEffect, useState } from "react";
import { Box } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Pagination,
  PaginationItem,
} from "@mui/material";
import style from "./ReferAFriend.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { ReferAFriendTableHeader } from "../../../../constants/account.constants";
import dayjs from "dayjs";
import { ReferAFriendDetailsDTO } from "@/types/MyAccount.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  LOADING,
} from "@root/host/src/constants/common.constants";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const MyAccountReferAFriend = ({
  referAFriendDetails,
}: {
  referAFriendDetails: ReferAFriendDetailsDTO[] | null;
}) => {
  const loading = useAxiosLoader();
  const [showReferFriend, setShowReferFriend] = React.useState(false);
  const [page, setPage] = useState<number>(0);
  const [currentReferAFriend, setReferAFriend] = useState<
    ReferAFriendDetailsDTO[]
  >([]);
  const handleToggle = () => {
    setShowReferFriend(!showReferFriend);
  };
  useEffect(() => {
    if (referAFriendDetails && referAFriendDetails?.length > 0) {
      setReferAFriend(referAFriendDetails?.slice(0 + page * 3, 3 + page * 3));
    }
  }, [page, referAFriendDetails]);

  return (
    <div className={style.referContainer}>
      <Box component="div" className={style.referBox}>
        <div className={style.headingWrapper}>
          <span className={style.headingText}>Refer a Friend</span>
          <div
            onClick={() => {
              handleToggle();
            }}
            className={style.collapseArrow}
          >
            <IconSVG
              width="11"
              height="12"
              viewBox="0 0 15 12"
              fill="#4d4d4d"
              name="arrow_down"
            />
          </div>
        </div>
        {showReferFriend && (
          <div>
            {" "}
            <div className={style.detailsWrapper}>
              <span className={style.titleContent}>Benefit</span>
              <span className={style.valueContent}>
                {referAFriendDetails && referAFriendDetails[0]?.Benefit}
              </span>
            </div>
            <div className={style.tablewrapper}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table
                  sx={{ minWidth: 300 }}
                  className={style.referFriendTable}
                >
                  <TableHead>
                    <TableRow className={style.tableRow}>
                      {ReferAFriendTableHeader.map((header, index) => (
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
                    {currentReferAFriend.map((row, index) => (
                      <TableRow key={index} className={style.tableRow}>
                        <TableCell className={style.tableRowContent}>
                          {dayjs(row.ActivityDate).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {row.TotalAvailableCount}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          <Tooltip title={row?.ReferredPatientName} arrow>
                            <p className={style.tooltip}>
                              {row.ReferredPatientId}
                            </p>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                    {currentReferAFriend.length === 0 && loading && (
                      <LoadingScreen screenType={LOADING} />
                    )}
                    {!loading && currentReferAFriend.length === 0 ? (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
              {referAFriendDetails && referAFriendDetails.length > 0 && (
                <Pagination
                  className={style.paginationWrapper}
                  count={Math.ceil(referAFriendDetails.length / 3)}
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
            </div>
          </div>
        )}
      </Box>
    </div>
  );
};
export default MyAccountReferAFriend;
