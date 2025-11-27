import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { FrameClubDetailsDTO } from "@/types/overview.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { FrameClubTableModalHeader } from "@/constants/patientOverview.constants";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import {
  Box,
  Button,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import style from "./FrameClubModal.module.scss";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export default function FrameClubModal(props: {
  setModalOpen: Function;
  modalOpen: boolean;
  data: FrameClubDetailsDTO[];
  dataCount: number;
  loading: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  rowsPerPage: number;
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>;
}) {
  const {
    modalOpen,
    setModalOpen,
    data,
    dataCount,
    loading,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
  } = props;

  const handleClose = () => setModalOpen(false);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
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
            <p className={style.headingText}>Past Redeemed Frame Clubs</p>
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
          <div className="iris_table">
            <TableContainer
              sx={{ overflow: "auto" }}
              className={style.frameClubTable}
            >
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {FrameClubTableModalHeader.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">{header}</span>
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.length > 0 ? (
                    data.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {dayjs(row?.ActivityDate).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.TotalAvailableCount === null
                            ? "Unlimited"
                            : row?.TotalAvailableCount}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.TotalRedeemedCount}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.TransferredToCount}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.TransferredFromCount}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.Expired}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : loading && data.length === 0 ? (
                    <LoadingScreen screenType={LOADING} />
                  ) : (
                    !loading && <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            {data?.length > 0 && (
              <CustomTablePagination
                dataCount={dataCount}
                page={page}
                setPage={setPage}
                setRowsPerPage={rowsPerPageChange}
                rowsPerPage={rowsPerPage}
              />
            )}
          </div>
          <Button
            onClick={handleClose}
            className={`${style.button} rightAlignedActionBtn`}
          >
            Close
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
