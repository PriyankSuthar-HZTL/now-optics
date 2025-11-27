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
  Tooltip,
  Typography,
  TableSortLabel,
  IconButton,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./CompanyType.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import EditCompanyType from "./EditCompanyType/EditCompanyType";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { Order } from "@/types/BaseInput.types";
import { CompanyTypeTableDataResultDTO } from "@/types/masterSetup.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { GetCompanyTypeGrid } from "@/service/masterSetup.service";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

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

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

type Props = {
  tab: string;
  tabHeader: any;
};

const CompanyType: FC<Props> = ({ tab, tabHeader }) => {
  const [companyTypeUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.COMPANY_TYPE,
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();
  const loading = useAxiosLoader();
  const [companyTypeData, setCompanyTypeData] = useState<
    CompanyTypeTableDataResultDTO[]
  >([]);
  const [rowCount, setRowCount] = useState<number>(0);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [selectedCompanyTypeId, setSelectedCompanyTypeId] = useState<number>(0);
  const [filters, setFilter] = useState("");

  const handleReload = () => {
    getCompanyTypeTableData();
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleSort = (fieldKey: keyof CompanyTypeTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getCompanyTypeTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetCompanyTypeGrid(params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setCompanyTypeData(data?.Results);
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
    getCompanyTypeTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const showActionColumn = () => {
    return companyTypeUpdate;
  };

  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <>
      <BackdropLoader openLoader={loading} />
      <div>
        <Box className={style.Container}>
          <Box className={style.Header}>
            <Box className={style.headerLeft}>
              <Typography className="iris_table_heading">{tab}</Typography>
              <Button
                className={`${style.reloadButton} reloadButton`}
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
            </Box>
          </Box>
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
                              onClick={() =>
                                handleSort(
                                  header.id as keyof CompanyTypeTableDataResultDTO
                                )
                              }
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
                  {companyTypeData.map((row, index) => {
                    return (
                      <TableRow
                        data-testid="user-setup-user-table-rows"
                        key={index}
                      >
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.Description}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-first-name`}
                        >
                          {row?.Code}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.StatusHotLineReceipt}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.RemoteEdgeLimit}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.CanTraceFrame ? "Yes" : "No"}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.CanAcceptJob ? "Yes" : "No"}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.CanOnlyAcceptFinishLens ? "Yes" : "No"}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.CanAcceptNonFinishLensWithArc ? "Yes" : "No"}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row?.MaximumPartialRefundPercentage}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell
                            className="tableRowContent"
                            id={style.actionBtnContainer}
                          >
                            <div
                              className="actionIconWrapper"
                              style={{ alignItems: "center" }}
                            >
                              {companyTypeUpdate && (
                                <Tooltip title="Edit" placement="top">
                                  <IconButton>
                                    <Image
                                      src={editIcon}
                                      height={20}
                                      width={20}
                                      id={style.editIcon}
                                      alt="edit icon"
                                      data-testid={"edit-button"}
                                      onClick={() => {
                                        setModalOpen(true);
                                        setSelectedCompanyTypeId(row?.Id);
                                      }}
                                    />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </div>
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                  {companyTypeData.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && companyTypeData.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
          <PrimaryModal
            modalOpen={getModalOpen}
            setModalOpen={setModalOpen}
            modalInner={
              <EditCompanyType
                selectedCompanyTypeId={selectedCompanyTypeId}
                setModalOpen={setModalOpen}
                getCompanyTypeTableData={getCompanyTypeTableData}
              />
            }
            cstmStyle={"addLabTypeStatusModal"}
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
              data-testid="table-filter"
            />
          ) : null}
          <CustomTablePagination
            dataCount={rowCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        </Box>
      </div>
    </>
  );
};

export default CompanyType;
