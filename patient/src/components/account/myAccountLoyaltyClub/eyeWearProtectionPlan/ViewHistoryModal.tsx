import React, { FunctionComponent, useEffect } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  AlertColor,
} from "@mui/material";
import { EyeWearProtectionPlanViewHistoryModal } from "../../../../constants/patientOverview.constants";
import dayjs from "dayjs";
import style from "./ViewHistoryModal.module.scss";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  EyeWearProtectionPlanHistoryDTO,
  Order,
} from "@/types/MyAccount.types";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  getMyAccountEyeWearProtectionPlan,
  getPatientOverviewEyeWearProtectionPlan,
} from "@/service/myAccountProfile.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  },
) as React.FunctionComponent<CustomTablePaginationDTO>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export default function EyeWearPlanHistoryModal(props: {
  setModalOpen: Function;
  modalOpen: boolean;
  patientId: string;
  userType: string;
}) {
  const { modalOpen, setModalOpen, patientId } = props;
  const [data, setData] = React.useState<EyeWearProtectionPlanHistoryDTO[]>([]);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [dataCount, setDataCount] = React.useState<number | null>(null);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const loading = useAxiosLoader();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleClose = () => setModalOpen(false);
  const { showSnackBar } = useSnackBar();
  const getData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const newParams = {
      ...params,
      fetchPastEyeWearProtectionPlans: true,
    };
    if (props.userType === USER_TYPE.PATIENT) {
      getMyAccountEyeWearProtectionPlan(patientId, newParams)
        .then((res) => {
          const result = res.data?.Result;
          setData(result?.Results);
          setDataCount(result?.RowCount);
        })
        .catch((err) => {
          setDataCount(0);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
          );
        });
    } else if (props.userType === USER_TYPE.ASSOCIATE) {
      getPatientOverviewEyeWearProtectionPlan(patientId, newParams)
        .then((res) => {
          const result = res.data?.Result;
          setData(result?.Results);
          setDataCount(result?.RowCount);
        })
        .catch((err) => {
          setDataCount(0);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
          );
        });
    }
  };

  useEffect(() => {
    getData();
  }, [page, rowsPerPage]);
  return (
    <div>
      <Modal
        open={modalOpen}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className={style.modalContainer}>
          <div className={style.headingwrapper}>
            <p className={style.headingText}>Past Eyewear Protection Plans</p>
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
          <div className={`${style.tablewrapper} iris_table`}>
            <TableContainer
              sx={{ overflow: "auto" }}
              className={style.contactsClubTable}
            >
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow className={style.tableRow}>
                    {EyeWearProtectionPlanViewHistoryModal.map(
                      (header, index) => (
                        <TableCell className="tableHeadContent" key={index}>
                          <div className="textIconWrapper">
                            <span className="tableHeadText">{header}</span>
                          </div>
                        </TableCell>
                      ),
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data &&
                    data.length > 0 &&
                    data.map((row, index) => (
                      <TableRow key={index} className={style.tableRow}>
                        <TableCell className="tableRowContent">
                          {dayjs(row.ActivityDate).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Warranty}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.OrderNumber}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.ExpiryDate}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Status}
                        </TableCell>
                      </TableRow>
                    ))}

                  {data.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && dataCount === 0 && data.length === 0 && (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            {data && data.length > 0 && (
              <CustomTablePagination
                page={page}
                rowsPerPage={rowsPerPage}
                setRowsPerPage={rowsPerPageChange}
                setPage={setPage}
                dataCount={dataCount ? dataCount : 0}
              />
            )}
          </div>
          <Button
            className={`${style.button} rightAlignedActionBtn`}
            onClick={handleClose}
          >
            Close
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
