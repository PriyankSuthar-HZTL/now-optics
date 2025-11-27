import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import style from "./ClaimStatusTracking.module.scss";
import { ClaimStatusTrackingTableHeader } from "../../../constants/claims.constants";
import {
  ClaimStatusTrackingData,
  ClaimStatusTrackingTableHeaderItem,
} from "../../../types/claims.types";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import { FunctionComponent, useEffect, useState } from "react";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import { useAppSelector } from "../../../hooks/useStore";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import {
  DATE_TIME_FORMAT,
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { GetClaimStatusTrackingGridData } from "../../../service/claims.service";
import { PrimaryModalDTO } from "../../../../../host/src/types/PrimaryModal.types";
import AddRemark from "./AddRemark/AddRemark";
import dayjs from "dayjs";
import Permissions from "@/constants/managedCarePermission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function ClaimStatusTracking(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  claimId: number;
}) {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const { claimId, setModalOpen } = props;
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [claimStatusTrackingGridData, setClaimStatusTrackingGridData] =
    useState<ClaimStatusTrackingData[]>([]);
  const [
    claimStatusTrackingGridDataCount,
    setClaimStatusTrackingGridDataCount,
  ] = useState<number>(0);
  const [AddRemarkModalOpen, setAddRemarkModalOpen] = useState<boolean>(false);

  const getClaimStatusTrackingGridData = async (claimId: number) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetClaimStatusTrackingGridData(claimId, params)
      .then((res) => {
        const data = res?.data?.Result;
        setClaimStatusTrackingGridData(data.Results);
        setClaimStatusTrackingGridDataCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleClose = () => setModalOpen(false);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof ClaimStatusTrackingData) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const isStatusTrackingPermission = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: "ManagedCare_GetBillingClaimStatusTrackingGrid",
    })
  );

  const isAddRemarkPermission = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permissions.CLAIM.CLAIM_ADD_REMARK,
    })
  );

  const handleAddRemark = () => {
    setAddRemarkModalOpen(true);
  };

  useEffect(() => {
    getClaimStatusTrackingGridData(claimId);
  }, [page, rowsPerPage, order, orderBy]);

  return (
    <>
      <PrimaryModal
        cstmStyle={"managedCareModal"}
        modalOpen={AddRemarkModalOpen}
        setModalOpen={setAddRemarkModalOpen}
        modalInner={
          <AddRemark
            setModalOpen={setAddRemarkModalOpen}
            claimId={claimId}
            getClaimStatusTrackingGridData={getClaimStatusTrackingGridData}
          />
        }
      />
      <Box className={style.modalWrapper}>
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h2"
          >
            Claim Status Tracking
          </Typography>
          <Button
            className={style.crossBtn}
            data-testid="claim-status-tracking-modal-close-button"
            onClick={handleClose}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
        <Box className={style.claimStatusTrackingWrapper}>
          <Box className={style.claimStatusTrackingContainer}>
            <Box className={style.tableContainer}>
              <Box className={style.claimStatusTrackingHeader}>
                <Box className={style.headerLeft}></Box>
                <Box className={style.headerRight}>
                  {isAddRemarkPermission && (
                    <Button
                      className={style.addRemarkButton}
                      data-testid="claims-status-tracking-add-remark-button"
                      onClick={handleAddRemark}
                    >
                      Add REMARK
                    </Button>
                  )}
                </Box>
              </Box>
              {isStatusTrackingPermission && (
                <Box className={style.claimStatusTrackingBody}>
                  <div className="iris_table">
                    <TableContainer sx={{ overflow: "auto" }}>
                      <Table sx={{ minWidth: 500 }}>
                        <TableHead>
                          <TableRow>
                            {ClaimStatusTrackingTableHeader.map(
                              (
                                header: ClaimStatusTrackingTableHeaderItem,
                                index: number
                              ) => (
                                <TableCell
                                  key={index}
                                  className="tableHeadContent"
                                >
                                  <div
                                    className={`${style.claimStatusTrackingTableTextIconWrapper} textIconWrapper`}
                                  >
                                    <div
                                      className={`${style.claimStatusTrackingTableHeadIcon} tableHeadIcons`}
                                    >
                                      <div
                                        data-testid={`sort-icon-${header.dataKey}`}
                                        onClick={() =>
                                          handleSort(
                                            header.dataKey as keyof ClaimStatusTrackingData
                                          )
                                        }
                                      >
                                        <TableSortLabel
                                          active={orderBy === header.dataKey}
                                          direction={
                                            orderBy === header.dataKey
                                              ? order
                                              : "asc"
                                          }
                                        >
                                          <span className="tableHeadText">
                                            {header.label}
                                          </span>
                                        </TableSortLabel>
                                      </div>
                                    </div>
                                  </div>
                                </TableCell>
                              )
                            )}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {claimStatusTrackingGridData &&
                          claimStatusTrackingGridData?.length > 0
                            ? claimStatusTrackingGridData.map(
                                (
                                  row: ClaimStatusTrackingData,
                                  index: number
                                ) => {
                                  return (
                                    <TableRow key={index}>
                                      <TableCell className="tableRowContent">
                                        {row.ClaimId}
                                      </TableCell>
                                      <TableCell className="tableRowContent">
                                        {row.Status}
                                      </TableCell>
                                      <TableCell className="tableRowContent">
                                        {row.CreatedOn
                                          ? dayjs(row.CreatedOn).format(
                                              DATE_TIME_FORMAT
                                            )
                                          : ""}
                                      </TableCell>
                                      <TableCell className="tableRowContent">
                                        {row.UpdatedBy}
                                      </TableCell>
                                      <TableCell className="tableRowContent">
                                        {row.Remark}
                                      </TableCell>
                                    </TableRow>
                                  );
                                }
                              )
                            : null}
                          {isLoading &&
                          claimStatusTrackingGridData &&
                          claimStatusTrackingGridData?.length === 0 ? (
                            <TableRow
                              sx={{
                                "&:last-child td, &:last-child th": {
                                  border: 0,
                                },
                              }}
                            >
                              <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                            </TableRow>
                          ) : null}
                          {!isLoading &&
                          claimStatusTrackingGridData &&
                          claimStatusTrackingGridData?.length === 0 ? (
                            <TableRow
                              sx={{
                                "&:last-child td, &:last-child th": {
                                  border: 0,
                                },
                              }}
                            >
                              <TableCell colSpan={6}>No Record Found</TableCell>
                            </TableRow>
                          ) : null}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </div>
                  <CustomTablePagination
                    dataCount={claimStatusTrackingGridDataCount}
                    page={page}
                    setPage={setPage}
                    setRowsPerPage={rowsPerPageChange}
                    rowsPerPage={rowsPerPage}
                  />
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ClaimStatusTracking;
