import { ProximityHeader } from "@/constants/Operation_Process.constants";
import { GetProximityJobs } from "@/service/getDataForOperationCommandCenter";
import { Order } from "@/types/baseInput.types";
import {
  ProximityJobsDTO,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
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
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { formatDate } from "@root/host/src/utils/common.utils";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import dynamic from "next/dynamic";
import React, {
  FunctionComponent,
  MouseEvent,
  useEffect,
  useState,
} from "react";
import style from "../OperationCommand.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import RemarkModal from "./RemarkModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const ProximityModal = ({
  handleReload,
  handleOpen,
  handleLoading,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [isShowTable, isActionBtn] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.PROXIMITY_MODAL,
    })
  ) as boolean[];

  const [jobsData, setJobsData] = useState<ProximityJobsDTO[]>([]);
  const [page, setPage] = useState<number>(0);
  const [order, setOrder] = useState<Order>("asc");
  const [orderBy, setOrderBy] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [jobDataCount, setJobDataCount] = useState<number>(0);
  const [filters, setFilters] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ProximityHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });
  const [loading, setLoading] = useState<boolean>(false);
  const [remarkModalOpen, setRemarkModalOpen] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<number>(0);
  const [selectedStatus, setSelectedStatus] = useState<boolean>(false);

  const handleRequestSort = (event: MouseEvent<unknown>, property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getTableData = () => {
    handleLoading(true);
    setLoading(true);
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    if (store) {
      GetProximityJobs(store.Id.toString(), filters || "", params)
        .then((res) => {
          const data = res?.data?.Result;
          setJobsData(data?.Results);
          setJobDataCount(Number(data?.RowCount));
        })
        .catch((err) => {
          if (err.response.status === 404) {
            setJobsData([]);
            setJobDataCount(0);
          } else {
            showSnackBar(
              err.response.data.Error.Message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
        })
        .finally(() => {
          handleLoading(false);
          setLoading(false);
        });
    } else {
      handleLoading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    getTableData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage, order, orderBy, filters]);

  return (
    <>
      <Box className={style.skuModalHeaderWrapper}>
        <Box className={style.skuModalHeader}>Incoming Proximity Jobs</Box>
        <Button className={style.crossBtn} onClick={handleOpen}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box sx={{ maxWidth: 1200, overflow: "hidden" }}>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {ProximityHeader.map((header, index) => {
                    return (
                      <TableCell
                        sx={{ width: header.width }}
                        key={index}
                        className="tableHeadContent"
                      >
                        <div className="textIconWrapper">
                          {header.id !== "Action" ? (
                            <div className={style.tableIconWrapper}>
                              <div
                                className="tableHeadIcons"
                                role="button"
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                              {header.id !== "OrderDate" &&
                              header.id !== "EstimatedDate" ? (
                                <div
                                  role="button"
                                  onClick={(e) =>
                                    methods.handleFilterClick(e, header, index)
                                  }
                                  style={{ alignItems: "center" }}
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
                          ) : (
                            <div className="tableHeadText">{header.name}</div>
                          )}
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>

              {isShowTable && jobsData && jobsData.length ? (
                <TableBody>
                  {jobsData.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.StoreId}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.OrderNumber}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.PatientName}
                        </TableCell>

                        <TableCell className="tableRowContent">
                          {row.OrderDate && formatDate(row.OrderDate)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.EstimatedDate && formatDate(row.EstimatedDate)}
                        </TableCell>

                        <TableCell className="tableRowContent">
                          {isActionBtn && (
                            <Box className={style.proximityBtnWrapper}>
                              <Button
                                className={style.acceptBtn}
                                style={{ padding: "10px 22px" }}
                                onClick={() => {
                                  setRemarkModalOpen(true);
                                  setSelectedId(row.Id);
                                  setSelectedStatus(true);
                                }}
                              >
                                Accept
                              </Button>
                              <Button
                                className={style.rejectBtn}
                                style={{ padding: "10px 22px" }}
                                onClick={() => {
                                  setRemarkModalOpen(true);
                                  setSelectedId(row.Id);
                                  setSelectedStatus(false);
                                }}
                              >
                                Reject
                              </Button>
                            </Box>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              ) : (
                <TableBody>
                  {" "}
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6}>
                      <Box component="text" className="noRecordFoundTxt">
                        {loading ? "Loading..." : "Proximity jobs not found"}
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </TableContainer>
          <CustomTablePagination
            dataCount={jobDataCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
          {anchorEl ? (
            <TableFilter
              open={filterOpen}
              anchorEl={anchorEl}
              handleClose={methods.handleFilterClose}
              options={filterOptions}
              filterStateValues={activeFilter}
              setFilterStateValues={methods.setFilterStateValue}
              handleFilterClear={methods.handleFilterClear}
            />
          ) : null}
          <PrimaryModal
            cstmStyle="operationCommandRemarkModal"
            modalOpen={remarkModalOpen}
            setModalOpen={setRemarkModalOpen}
            modalInner={
              <RemarkModal
                handleOpen={() => setRemarkModalOpen(false)}
                handleLoading={(loading: boolean) => setLoading(loading)}
                handleReload={handleReload}
                handleMainModalOpen={handleOpen}
                id={selectedId}
                status={selectedStatus}
              />
            }
          />
        </div>
      </Box>
    </>
  );
};

export default ProximityModal;
