import * as React from "react";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { Box, Typography, Popover, Tooltip } from "@mui/material";
import {
  MyAccountAppointmentsType,
  Order,
  MyAccountContextDTO,
} from "@/types/MyAccount.types";
import style from "./MyAccountAppointments.module.scss";
import EditIcon from "./../../../../../assets/Images/icons/editIcon.svg";
import Image from "next/image";
import {
  BOOK_EYE_EXAM_PATH,
  appointmentTableHeader,
} from "@/constants/account.constants";
import {
  cancelMyAccountAppointment,
  getMyAccountAppointments,
} from "@/service/myAccountProfile.service";
import dynamic from "next/dynamic";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
  LOADING,
  NO_RECORD_FOUND,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useMyAccount } from "../../../contexts/MyAccount/MyAccountContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor } from "@mui/material";
import { useRouter } from "next/router";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "../../../../../host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import { getAllConfigurations } from "@root/host/src/service/common.service";

import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

export default function MyAccountAppointmentsTable() {
  const router = useRouter();
  const loading = useAxiosLoader();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [cancelModal, setCancelModal] = React.useState<boolean>(false);
  const [anchor, setanchor] = React.useState<HTMLImageElement | null>(null);
  const [page, setPage] = React.useState<number>(0);
  const [appointmentCount, setAppointmentCount] = React.useState<number | null>(
    null
  );
  const [filters, setFilter] = React.useState("");
  const [patientId, setPatientId] = React.useState<string>("");
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [myAccountAppointments, setMyAccountAppointments] = React.useState([]);
  const [selectedAppointmentId, setSelectedAppointmentId] =
    React.useState<number>(0);
  const handleClick = (
    event: React.MouseEvent<HTMLImageElement>,
    appointmentId: number
  ) => {
    setanchor(event.currentTarget);
    setSelectedAppointmentId(appointmentId);
  };
  const [showAppointmentEditList, setShowAppointmentEditList] =
    React.useState("");
  const { showSnackBar } = useSnackBar();
  const handleClose = () => {
    setanchor(null);
  };
  const open = Boolean(anchor);
  const id = open ? "simple-popover" : undefined;
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(appointmentTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };
  const userData: MyAccountContextDTO | undefined = useMyAccount();

  const getAppointments = async (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getMyAccountAppointments(patientId, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setMyAccountAppointments(data?.Results);
        setAppointmentCount(data?.RowCount);
      })
      .catch((err) => {
        setAppointmentCount(0);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getAppointmentsDebounced = useDebounceFunction(() => {
    if (patientId) {
      getAppointments(patientId);
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const cancelAppointment = async () => {
    const token = await fetchRecaptchaToken("My_Account_Cancel_Appointment");
    cancelMyAccountAppointment(selectedAppointmentId.toString(), token)
      .then((res) => {
        if (userData?.authData) {
          getAppointments(userData.authData?.PatientId);
        }
        AddGTMEvent({
          event: GA_TAG_EVENTS.CANCELED_APPOINTMENT,
          patientId: userData?.authData?.PatientId,
          storeAddress: userData?.authData?.StoreAddress,
          storeId: userData?.authData?.StoreId,
          storeName: userData?.authData?.StoreName,
        });
        setCancelModal(false);
        showSnackBar(
          res?.data?.Result?.SucessMessage
            ? res?.data?.Result?.SucessMessage
            : "Appointment cancelled successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        AddGTMEvent({ event: GA_TAG_EVENTS.CANCELED_APPOINTMENT });
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Description
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    getAppointmentsDebounced();
  }, [patientId, page, rowsPerPage, order, orderBy, filters]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData?.patientId);
    }
  }, [userData?.patientId]);
  function handleRescheduleClick(): void {
    router.push({
      pathname: BOOK_EYE_EXAM_PATH,
      query: { appointmentId: selectedAppointmentId, patientId: patientId },
    });
  }

  function getAppointmentShowEditList() {
    getAllConfigurations("AppointmentStatusAllowedToEdit")
      .then((res) => {
        const result = res?.data?.Result;
        setShowAppointmentEditList(result?.toLowerCase());
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  React.useEffect(() => {
    getAppointmentShowEditList();
  }, []);

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getAppointmentsDebounced();
    }
  };

  return (
    <Box
      className={`cardSection ${style.myAccountAppointmentWrapper}`}
      data-testid="appointments"
    >
      <div className={`${style.appointmentTableContainer}`}>
        <h2 className="iris_table_heading">
          My Appointments
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
            data-testid="reload-button"
            aria-labelledby="refresh_button"
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </h2>
        <div className="iris_table">
          <TableContainer
            sx={{ overflow: "auto" }}
            className={`${style.table}`}
          >
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  {appointmentTableHeader.map((header, index) => (
                    <TableCell className="tableHeadContent" key={index}>
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            data-testid={`sort-click-${header.id}`}
                            onClick={(e) => handleRequestSort(e, header.id)}
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={
                                orderBy === header?.id ? order! : "asc"
                              }
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </TableSortLabel>
                          </div>
                        ) : (
                          <span className="tableHeadText">{header.name}</span>
                        )}
                        {header.isFilter ? (
                          <div
                            className="tableHeadIcons"
                            data-testid="filter-click"
                            onClick={(e) =>
                              methods.handleFilterClick(e, header, index)
                            }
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
                {myAccountAppointments.map(
                  (row: MyAccountAppointmentsType, index: number) => (
                    <TableRow key={index}>
                      <TableCell
                        component="th"
                        scope="row"
                        className="tableRowContent"
                      >
                        <p className={style.location}>{row.Location}</p>
                        <p className={style.locationSubHeading}></p>
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {dayjs(row.DateAndTime).format(DATE_TIME_FORMAT)}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.Type}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`status-${index}`}
                      >
                        {row.Status}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.IsEditable && showAppointmentEditList.includes(
                          row.Status?.toLowerCase()
                        ) && (
                          <Tooltip title="Edit" arrow>
                            <Image
                              src={EditIcon}
                              alt="Edit"
                              height={24}
                              width={23}
                              data-testid={`${index}-popover`}
                              onClick={(e) => handleClick(e, row.Id)}
                              className={style.editIcon}
                            />
                          </Tooltip>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                )}
                {myAccountAppointments.length === 0 && loading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!loading && myAccountAppointments.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
          {myAccountAppointments.length > 0 && (
            <CustomTablePagination
              dataCount={appointmentCount ? appointmentCount : 0}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          )}
        </div>
      </div>
      <div>
        <Popover
          className={style.popover}
          id={id}
          open={open}
          anchorEl={anchor}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <Box className={style.actions}>
            <Typography
              sx={{ p: 2, cursor: "pointer" }}
              className={style.actionName}
              data-testid="Reschedule"
              onClick={() => handleRescheduleClick()}
            >
              Reschedule
            </Typography>
            <Typography
              sx={{ p: 2, cursor: "pointer" }}
              className={style.actionName}
              data-testid="Cancel"
              onClick={() => {
                setCancelModal(true);
                setanchor(null);
              }}
            >
              Cancel
            </Typography>
          </Box>
        </Popover>
        {cancelModal && (
          <ConfirmationModal
            content="Are you sure you want to cancel your appointment?"
            open={cancelModal}
            handleClose={() => {
              setCancelModal(false);
              setSelectedAppointmentId(0);
            }}
            performAction={cancelAppointment}
            Id={selectedAppointmentId && Number(selectedAppointmentId)}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        )}
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
            data-testid="table-filter"
          />
        ) : null}
      </div>
    </Box>
  );
}
