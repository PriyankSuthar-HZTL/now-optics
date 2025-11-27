import { CCPA_REQUESTS_COLUMNS } from "@/constants/ccpaRequests.constants";
import { useSnackBar } from "@/contexts/SnackbarContext";
import {
  GetCCPAData,
  GetCCPAStatusDropdown,
} from "@/service/patientCommunication.service";
import {
  GetCCPADataResult,
  GetCCPADataSortFields,
  GetGridQueryFields,
  SelectOptions,
} from "@/types/ccpaRequests.types";
import { generateQueryString, getErrorMessage } from "@/utils/helpers";
import { IconButton, TableBody } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Typography from "@mui/material/Typography";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import styles from "../orderCommunication/OrderCommunication.module.scss";
import CCPAModal from "./ccpaModal";
import DetailsIcon from "@root/assets/Images/icons/detailsIcon.svg";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";
import Image from "next/image";
import Select from "../common/select";
import StatusModal from "./statusModal";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-communication-permission.constant";
import ExcelJS from 'exceljs';

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const CCPARequests = () => {
  const [canGetStatusGrid, _canAddNote, canUpdateCCPAGrid, _canGetCCPAGrid] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.PATIENT_COMMUNICATION.CCPAREQUESTS,
      })
    ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [data, setData] = useState<GetCCPADataResult | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = useState<GetCCPADataSortFields>("PatientId");
  const [filters, setFilter] = useState("");
  const [ccpaOpen, setCCPAOpen] = useState(false);
  const [ccpaModalProps, setCCPAModalProps] = useState<{
    CcpaId: number;
  }>({ CcpaId: 0 });
  const [statusTypes, setStatusTypes] = useState<SelectOptions[]>([]);
  const [statusModal, setStatusModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [statusModalProps, setStatusModalProps] = useState<{
    status: string;
    StatusId: number;
    CcpaId: number;
  }>({
    status: "",
    StatusId: 0,
    CcpaId: 0,
  });

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CCPA_REQUESTS_COLUMNS, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleRequestSort = (_: unknown, property: GetCCPADataSortFields) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleFetchTable = async () => {
    setLoading(true);
    try {
      const queryString = generateQueryString({
        filters,
        pageNumber: page + 1,
        pageSize: rowsPerPage,
        sortDescending: order === "desc",
        sortField: orderBy,
      } as GetGridQueryFields<GetCCPADataSortFields>);
      const response = await GetCCPAData(queryString);
      const result = response.data;
      setData(result.Result);
      setLoading(false);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showSnackBar(errorMessage, "error");
      setLoading(false);
    }
  };

  const handleFetchStatusTypes = async () => {
    try {
      const response = await GetCCPAStatusDropdown();
      const dropdownOptions = response.data.Result.map((item) => ({
        value: item.Id,
        label: item.Description,
      }));
      setStatusTypes(dropdownOptions);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showSnackBar(errorMessage, "error");
    }
  };


  const getColumnWidth = (column: string) => {
    if(column === 'Status') {
      return 15
    } else if(column === 'Telephone') {
      return 15
    } else if(column === 'Email') {
      return 30
    }else if(column === 'Website') {
      return 30
    } else {
      return column.length+1;
    }
  }

  
  const createAndDownloadCcpaXlsx = (rows: any[]) => {

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet 1');
    worksheet.columns = [...Object.keys(rows[0]).map(column => {
      return { header: column, key: column, width: getColumnWidth(column) }
    })]
    rows.forEach((row: any) => {
      delete row.Id;
      delete row.action;
      worksheet.addRow(row);
    });

    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `CCPA_Requests.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    });

  }

  const handleExport = () => {
    try {
      const rows =
        data?.Results?.map((row) => {
          return {
            Status:
              statusTypes.find((item) => item.value === row.StatusId)?.label ||
              "",
            PatientId: row.PatientId,
            "First Name": row.FirstName,
            "Last Name": row.LastName,
            Telephone: row.Telephone,
            Email: row.Email,
            "Date of Birth": dayjs(row.DateOfBirth).isValid()
              ? dayjs(row.DateOfBirth).format(DATE_FORMAT)
              : "",
            "Date of Request": dayjs(row.DateOfRequest).isValid()
              ? dayjs(row.DateOfRequest).format(DATE_FORMAT)
              : "",
            Website: row.Website,
            "Send me a copy of my information": row.SendCopy ? "Yes" : "No",
            "Delete my personal information": row.DeleteCopy ? "Yes" : "No",
            "Opt out of promotional communication": row.PromotionalCommunication
              ? "Yes"
              : "No",
          };
        }) || [];
        createAndDownloadCcpaXlsx(rows)
      //Commenting for future reference 
      // get the max width for each property using length and store it in an array of numbers
      // length of each columns in the export sheet
      // const maxLengths = [
      //   {
      //     width: rows.reduce(
      //       (max, row) => Math.max(max, (row.Status as string).length + 2),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) => Math.max(max, String(row.PatientId).length + 2),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) =>
      //         Math.max(max, (row["First Name"] as string).length + 5),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) =>
      //         Math.max(max, (row["Last Name"] as string).length + 5),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) => Math.max(max, (row.Telephone as string).length + 5),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) => Math.max(max, (row.Email as string).length),
      //       0 + 5
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) =>
      //         Math.max(max, (row["Date of Birth"] as string).length + 2),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) =>
      //         Math.max(max, (row["Date of Request"] as string).length + 2),
      //       0
      //     ),
      //   },
      //   {
      //     width: rows.reduce(
      //       (max, row) => Math.max(max, (row.Website as string).length),
      //       0
      //     ),
      //   },
      //   { width: "Send me a copy of my information".length },
      //   { width: "Delete my personal information".length },
      //   { width: "Opt out of promotional communication".length },
      // ];

      // const ws = utils.json_to_sheet(rows);
      // const wb = utils.book_new();

      // ws["!cols"] = maxLengths;

      // utils.book_append_sheet(wb, ws, "CCPA Requests");
      // writeFile(wb, "CCPA_Requests.xlsx", {
      //   compression: true,
      // });
      showSnackBar("CCPA Requests exported successfully", "success");
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showSnackBar(errorMessage, "error");
    }
  };

  useEffect(() => {
    handleFetchTable();
  }, [page, rowsPerPage, order, orderBy, filters]);

  useEffect(() => {
    handleFetchStatusTypes();
  }, []);

  return (
    <>
      <Box className={styles.orderCommunicationHeader}>
        <Box className={styles.headerLeft}>
          <Typography className="iris_table_heading" component={"h3"}>
            CCPA Requests
          </Typography>
          <Button onClick={handleFetchTable} className={styles.reloadButton}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </Box>
        <Box className={styles.headerRight}>
          <Box>
            <Button className={styles.addButton} onClick={handleExport}>
              Export To Excel
            </Button>
          </Box>
        </Box>
      </Box>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {CCPA_REQUESTS_COLUMNS.map((header, index) => {

                  if(header.id === "Action" && !canGetStatusGrid) return null;

                  return (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            data-testid={`sort-click-${header.id}`}
                            onClick={(e) =>
                              handleRequestSort(
                                e,
                                header.id as GetCCPADataSortFields
                              )
                            }
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={orderBy === header.id ? order! : "asc"}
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
                          <Button
                            data-testid={`filter-click-${header.id}`}
                            onClick={(e) => {
                              methods.handleFilterClick(e, header, index);
                            }}
                          >
                            <IconSVG
                              width="20"
                              height="16"
                              viewBox="0 0 20 16"
                              fill="#7B7E7B"
                              name="filter_solid_icon"
                            />
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data?.Results?.length > 0 &&
                data?.Results?.map((row, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell className={`tableRowContent`}>
                        <Select
                          options={statusTypes}
                          value={row.StatusId}
                          id="StatusDropdown"
                          fullWidth
                          onChange={(e) => {
                            const value = e.target.value as number;
                            const status = (statusTypes.find(
                              (item) => item.value === value
                            )?.label || "") as string;
                            setStatusModalProps({
                              status,
                              StatusId: value,
                              CcpaId: row.Id,
                            });
                            setStatusModal(true);
                          }}
                          disabled={!canUpdateCCPAGrid}
                        />
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.PatientId}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.FirstName}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.LastName}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {formatPhoneNumber(row.Telephone, true)}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.Email}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {dayjs(row.DateOfBirth).isValid() &&
                          dayjs(row.DateOfBirth).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {dayjs(row.DateOfRequest).isValid() &&
                          dayjs(row.DateOfRequest).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        <a href={row.Website} target="_blank" rel="noreferrer">
                          {row.Website}
                        </a>
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.SendCopy ? "Yes" : "No"}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.DeleteCopy ? "Yes" : "No"}
                      </TableCell>
                      <TableCell className={`tableRowContent`}>
                        {row.PromotionalCommunication ? "Yes" : "No"}
                      </TableCell>
                      {canGetStatusGrid && (
                        <TableCell className={`tableRowContent`}>
                          <IconButton
                            onClick={() => {
                              setCCPAOpen(true);
                              setCCPAModalProps({ CcpaId: row.Id });
                            }}
                          >
                            <Image
                              src={DetailsIcon}
                              width={17}
                              height={18}
                              alt="Details icon"
                            />
                          </IconButton>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              {data?.Results?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={13} className="tableRowContent">
                    <Typography component={"span"}>
                      {loading ? "Loading..." : NO_RECORD_FOUND}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={data?.RowCount || 0}
          page={page}
          setPage={setPage}
          setRowsPerPage={setRowsPerPage}
          rowsPerPage={rowsPerPage}
        />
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
      <CCPAModal
        open={ccpaOpen}
        setOpen={setCCPAOpen}
        closeModal={() => setCCPAOpen(false)}
        {...ccpaModalProps}
      />

      <StatusModal
        closeModal={() => setStatusModal(false)}
        open={statusModal}
        setOpen={setStatusModal}
        {...statusModalProps}
        fetchMainGrid={handleFetchTable}
      />
    </>
  );
};

export default CCPARequests;
