import React, { FunctionComponent, useEffect } from "react";
import Image from "next/image";
import dayjs from "dayjs";

import dynamic from "next/dynamic";
import IconView from "@root/assets/Images/icons/icon-view.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { getAllAppointments } from "@/service/appointments.service";
import { GetQueryParamsType } from "@/types/common.types";
import { AppointmentsTableProps } from "@/types/Patient.types";
import { AppointmentsTableHeader } from "@/constants/patientAppointments.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  DATE_TIME_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";

import HistoryTableModal from "./historyTableModal/HistoryTableModal";
import commonStyle from "../../styles/Patient.module.scss";
import style from "./PatientAppointments.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

import useAxiosLoader from "@/hooks/useAxiosLoader";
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

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PatientAppointments = (props: { patientId: string }) => {
  const [canViewAppointment] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.APPOINTMENT,
    })
  ) as boolean[];
  const loading = useAxiosLoader();
  const [appointments, setAppointments] = React.useState<
    AppointmentsTableProps[]
  >([]);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [appointmentCount, setAppointmentsCount] = React.useState<number>(0);
  const [modalOpen, setModalOpen] = React.useState<{
    id: null | string;
  }>({ id: null });
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(AppointmentsTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const { showSnackBar } = useSnackBar();

  const getAppointments = async () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    getAllAppointments(parseInt(props?.patientId), params)
      .then((response) => {
        if (response?.status === 200) {
          setAppointments(response?.data?.Result?.Results);
          setAppointmentsCount(response?.data?.Result?.RowCount);
        }
      })
      .catch((error) => {
        setAppointments([]);
        setPage(0);
        setAppointmentsCount(0);

        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getAppointments();
  }, [props?.patientId, page, rowsPerPage, order, orderBy, filters]);

  const handleViewIconClick = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    setModalOpen({ id: (e.target as HTMLImageElement).id });
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return AppointmentsTableHeader.filter((header: any) => {
      if (header.id !== "History") {
        return header;
      } else if (header.id === "History" && canViewAppointment) {
        return header;
      }
    });
  };

  return (
    <div className={`cardSection ${commonStyle.patientPageContainer}`}>
      <div className={commonStyle.pageHeadingSection}>
        <h2 className={"iris_table_heading"}>Appointments</h2>
        <div className={style.headingIcon} onClick={getAppointments}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="#7B7E7B"
            name="refresh_button"
          />
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                          data-testid={`filter-icon-${header.id}`}
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </div>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">{row?.Id}</TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Store}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.OnSiteDoctor}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row?.Start).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row?.End).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Type}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Status}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.ExamOnly ? "Yes" : "No"}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row?.CreatedOn).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Employee}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.BookingSource}
                    </TableCell>
                    {canViewAppointment && (
                      <TableCell className="tableRowContent">
                        <div
                          className={`actionIconWrapper ${style.actionDivContent}`}
                        >
                          <Image
                            src={IconView}
                            alt="view"
                            height={24}
                            width={24}
                            className={style.viewImageStyle}
                            onClick={handleViewIconClick}
                            id={row?.Id.toString()}
                          />
                        </div>
                        <PrimaryModal
                          modalOpen={modalOpen.id === row?.Id.toString()}
                          setModalOpenWIthId={setModalOpen}
                          modalInner={
                            <HistoryTableModal
                              setModalOpen={setModalOpen}
                              id={row?.Id}
                            />
                          }
                          cstmStyle={"patientAppointmentsHistoryTableModal"}
                        />
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {appointments.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && appointments.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {appointments?.length > 0 && (
          <CustomTablePagination
            dataCount={appointmentCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods?.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
        />
      ) : null}
    </div>
  );
};

export default PatientAppointments;
