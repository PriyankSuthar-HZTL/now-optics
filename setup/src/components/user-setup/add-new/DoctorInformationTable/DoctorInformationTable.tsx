import { addUserTableHeader } from "@/constants/user.constants";
import {
  AddUserTableHeaderDTO,
  AddUserTableContentDTO,
  CommonDropdownDTO,
} from "@/types/userSetup.types";

import style from "./DoctorInformationTable.module.scss";
import tableActionIcon from "../../../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../../../assets/Images/icons/deleteIcon.svg";
import dayjs from "dayjs";
import {
  Box,
  Typography,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Tooltip,
  TableSortLabel,
} from "@mui/material";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";

import dynamic from "next/dynamic";
import React, { useEffect } from "react";
import Image from "next/image";

import { PrimaryModalDTO } from "../../../../../../host/src/types/PrimaryModal.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
} from "../../../../../../host/src/constants/common.constants";

import { GetDoctorLicenseApi } from "../../../../service/userSetup.service";
import { CustomTablePaginationDTO } from "../../../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "../../../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import { SNACKBAR_COLOR_TYPE } from "../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../host/src/constants/auth.constants";
import DeleteRuleCard from "./DeleteDoctorInformationCard/DeleteDoctorInformationCard";
import { SetupUserConstants } from "../../../../constants/user.constants";
import { GetCommunicationType } from "../../../../../../host/src/service/common.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

function DoctorInformationTable(props: {
  getAddUpdateStatus: string;
  getDoctorInformation: AddUserTableContentDTO[];
  getDoctorLicenseType: CommonDropdownDTO[];
  getDoctorLicenseCode: CommonDropdownDTO[];
  setDoctorInformation: React.Dispatch<
    React.SetStateAction<AddUserTableContentDTO[]>
  >;
  setDoctorLicenseNumber: React.Dispatch<React.SetStateAction<string>>;
  doctorId: number | string;
  setDoctorLicenseType: React.Dispatch<
    React.SetStateAction<CommonDropdownDTO[]>
  >;
  setDoctorLicenseCode: React.Dispatch<
    React.SetStateAction<CommonDropdownDTO[]>
  >;
  setDoctorLicenseId: React.Dispatch<React.SetStateAction<string>>;
  getALModalOpen: boolean;
}) {
  const { showSnackBar } = useSnackBar();
  const [modalOpen, setModalOpen] = React.useState(false);
  const handleOpen = () => setModalOpen(true);
  const [rulesData, setRulesData] = React.useState<AddUserTableContentDTO[]>(
    []
  );
  const [rulesDataRowCount, setRulesDataRowCount] = React.useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(10);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] =
    React.useState<keyof AddUserTableContentDTO>("Id");
  const [viewDeactivatedRecords, setViewDeactivatedRecords] =
    React.useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [deleteRuleModalOpen, setDeleteRuleModalOpen] =
    React.useState<boolean>(false);
  const [deleteRuleId, setDeleteRuleId] = React.useState<number | string>(0);

  useEffect(() => {
    if (props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.ADD) {
      setRulesData(props.getDoctorInformation);
    }
  }, [props.getDoctorInformation]);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof AddUserTableContentDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const getRulesData = async () => {
    setReloadButtonDisabled(true);

    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetDoctorLicenseApi(params, props.doctorId)
      .then((res) => {
        const data = res?.data?.Result;
        setRulesData(data?.Results);
        setRulesDataRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        fetchDropDownData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setReloadButtonDisabled(false);
      });
  };

  const handleReload = () => {
    getRulesData();
  };

  const handleDeleteRule = (id: number | string) => {
    setDeleteRuleId(id);
    setDeleteRuleModalOpen(true);
  };

  useEffect(() => {
    if (
      props.getAddUpdateStatus ===
        SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.getALModalOpen === false
    ) {
      getRulesData();
    }
  }, [
    page,
    rowsPerPage,
    order,
    orderBy,
    deleteRuleModalOpen,
    props.getALModalOpen,
  ]);

  const fetchDropDownData = async () => {
    const result = await Promise.all([
      GetCommunicationType("DoctorLicenseType"),
      GetCommunicationType("DoctorLicenseCode"),
    ]);

    props.setDoctorLicenseType(result[0].data.Result);
    props.setDoctorLicenseCode(result[1].data.Result);
   
  };

  return (
    <>
      <PrimaryModal
        cstmStyle={"managedCareDeleteCardModal"}
        modalOpen={deleteRuleModalOpen}
        setModalOpen={setDeleteRuleModalOpen}
        modalInner={
          <DeleteRuleCard
            setModalOpen={setDeleteRuleModalOpen}
            id={deleteRuleId}
            getAddUpdateStatus={props.getAddUpdateStatus}
            getDoctorInformation={props.getDoctorInformation}
            setDoctorInformation={props.setDoctorInformation}
          />
        }
      />
      <Button
        className={`${style.reloadButton} reloadButton`}
        onClick={handleReload}
        disabled={reloadButtonDisabled}
        data-testid="reload-button"
      >
        <IconSVG
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="#7B7E7B"
          name="refresh_button"
        />
      </Button>

      <Box className={style.ruleBody}>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {addUserTableHeader.map(
                    (header: AddUserTableHeaderDTO, index: number) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div
                          className={`${style.ruleTableTextIconWrapper} textIconWrapper`}
                        >
                          <div
                            className={`${style.ruleTableHeadIcons} tableHeadIcons`}
                          >
                            {header.sorting &&
                            props.getAddUpdateStatus ===
                              SetupUserConstants.ADD_UPDATE_STATUS.UPDATE ? (
                              <IconButton
                                data-testid={`sort-button-${header.dataKey}`}
                                onClick={() =>
                                  handleSort(
                                    header.dataKey as keyof AddUserTableContentDTO
                                  )
                                }
                              >
                                <TableSortLabel
                                  active={orderBy === header.dataKey}
                                  direction={
                                    orderBy === header.dataKey ? order : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.label}
                                  </span>
                                </TableSortLabel>
                              </IconButton>
                            ) : (
                              <span className="tableHeadText">
                                {header.label}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {(rulesData as AddUserTableContentDTO[]).map(
                  (row: AddUserTableContentDTO) => (
                    <TableRow key={row.Id}>
                      <TableCell
                        className="tableRowContent"
                        data-testid="license-number"
                      >
                        {row.LicenseNumber}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid="table-cell-insurance-carrier"
                      >
                        {
                          props.getDoctorLicenseType?.find(
                            (item: CommonDropdownDTO) =>
                              item.Id === row.LicenseTypeId
                          )?.Description
                        }
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid="table-cell-from-date"
                      >
                        {dayjs(row.ExpirationDate).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid="table-cell-claim-type"
                      >
                        {
                          props.getDoctorLicenseCode?.find(
                            (item: CommonDropdownDTO) =>
                              item.Id === row.LicenseCodeId
                          )?.Description
                        }
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid="table-cell-rule-type"
                      >
                        {row.IsOnlineVerified ? "Yes" : "No"}
                      </TableCell>

                      <TableCell className="tableRowContent">
                        <Box
                          className={style.tableActionBtnsContainer}
                          display={"flex"}
                          flexDirection={"row"}
                        >
                          <Tooltip title="Edit" arrow>
                            <Button
                              onClick={() => {
                                props.getAddUpdateStatus ===
                                  SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
                                  props.setDoctorLicenseNumber(
                                    row.LicenseNumber
                                  );
                                props.getAddUpdateStatus ===
                                  SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
                                  props.setDoctorLicenseId(row?.Id.toString());
                              }}
                            >
                              <Image
                                src={tableActionIcon}
                                width={20}
                                height={20}
                                alt={"Edit"}
                              />
                            </Button>
                          </Tooltip>
                          <Tooltip title="Delete" arrow>
                            <Button
                              onClick={() => {
                                props.getAddUpdateStatus ===
                                  SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
                                  handleDeleteRule(row?.Id);
                                props.getAddUpdateStatus ===
                                  SetupUserConstants.ADD_UPDATE_STATUS.ADD &&
                                  handleDeleteRule(row.LicenseNumber);
                              }}
                            >
                              <Image
                                src={deleteIcon}
                                width={20}
                                height={20}
                                alt={"Delete"}
                              />
                            </Button>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )
                )}

                {rulesData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8}>
                      <Typography>{NO_RECORD_FOUND}</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  <></>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        {props.getAddUpdateStatus ===
          SetupUserConstants.ADD_UPDATE_STATUS.UPDATE && (
          <CustomTablePagination
            dataCount={rulesDataRowCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </Box>
    </>
  );
}

export default DoctorInformationTable;
