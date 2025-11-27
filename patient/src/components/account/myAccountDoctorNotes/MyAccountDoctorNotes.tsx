import {
  AlertColor,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { useEffect, useState } from "react";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import styles from "./MyAccountDoctorNotes.module.scss";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getDoctorConsultationNotesGrid } from "@/service/myAccountProfile.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SortOrder } from "@/types/MyAccount.types";
import { doctorNotesHeader } from "@/constants/account.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export const MyAccountDoctorNotes = () => {
  const [notesData, setNotesData] = useState<any>([]);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [RowCount, setRowCount] = useState<number>(0);
  const isLoading = useAxiosLoader();

  const { showSnackBar } = useSnackBar();

  const handleReload = () => {
    getPatientNotesData();
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(doctorNotesHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const headers = () => {
    return doctorNotesHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action") {
        return header;
      }
    });
  };

  const handleSort = (fieldKey: string) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getPatientNotesData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getDoctorConsultationNotesGrid(params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setNotesData(data?.Results);
        setRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getPatientNotesData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const formatConsultationDate = (
    consultationDate: string | Date | undefined
  ) => {
    if (!consultationDate) {
      return "";
    }

    const date = new Date(consultationDate);
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const yyyy = date.getFullYear();

    return `${mm}/${dd}/${yyyy}`;
  };

  return (
    <Box className={`cardSection`} data-testid="doctor-consultation">
      <span className={styles.header}>
        <h2 className="iris_table_heading">Doctor Notes</h2>
        <Button
          onClick={() => {
            if (filters) {
              methods.reset();
            } else {
              handleReload();
            }
          }}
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
      </span>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header: any, index: number) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={() => handleSort(header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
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
              {notesData.map((row: any, index: number) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.ConsultationDate
                        ? formatConsultationDate(row?.ConsultationDate)
                        : ""}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Topic}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                      dangerouslySetInnerHTML={{
                        __html: row?.ConsultationNotes,
                      }}
                    ></TableCell>
                  </TableRow>
                );
              })}
              {notesData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && notesData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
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
      <CustomTablePagination
        dataCount={RowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};
