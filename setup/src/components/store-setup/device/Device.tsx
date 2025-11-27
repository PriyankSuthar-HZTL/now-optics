import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { DeviceMockDTO } from "@/types/Store.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import { DeviceHeader } from "@/constants/Device.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tooltip,
  TableSortLabel,
} from "@mui/material";
import { AlertColor } from "@mui/material";
import style from "./Device.module.scss";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";

import EditDeviceModal from "./editDeviceModal/EditDeviceModal";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { SortOrder } from "@/types/BaseInput.types";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import { GetAllStoreDeviceWithGrid } from "@/service/device.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const Device = () => {
  const [
    canUpdateStoreDevice,
    canAddStoreDevice,
    canGetAllStoreDevice,
    canRemoveDefaultStoreDevice,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.STORE_SETUP.DEVICE,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const isLoading = useAxiosLoader();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [editDeviceModalOpen, setEditDeviceModalOpen] = React.useState(false);
  const [editStoreDeviceId, setEditStoreDeviceId] = React.useState<number>(0);
  const [deviceDataRowCount, setDeviceDataRowCount] = React.useState<number>(0);
  const [deviceData, setDeviceData] = React.useState<DeviceMockDTO[]>([]);
  const [filters, setFilters] = React.useState("");
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(DeviceHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const handleReload = () => {
    getDeviceData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleEditDeviceModalOpen = (id: number) => {
    setEditDeviceModalOpen(true);
    setEditStoreDeviceId(id);
  };

  const getDeviceData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetAllStoreDeviceWithGrid(params, filters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setDeviceData(data?.Results);
        setDeviceDataRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
      })
      .catch((error) => {
        showSnackBar(
          error?.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  React.useEffect(() => {
    getDeviceData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const headers = () => {
    return DeviceHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && canUpdateStoreDevice) {
        return header;
      }
    });
  };

  return (
    <div className={style.deviceWrapper}>
      <div className={style.pageHeadingSection}>
        <Box className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Devices
          </Typography>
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
        </Box>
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
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => handleRequestSort(e, header.id)}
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
                          onClick={(e) =>
                            methods.handleFilterClick(e, header, index)
                          }
                          data-testid={`filter-icon-${header.id}`}
                          className={style.headerIcon}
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
              {deviceData.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-storeNumber-${row.StoreNumber}}`}
                    >
                      {row.StoreNumber}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-serialNumber-${row.SerialNumbers}}`}
                    >
                      {row.SerialNumbers}
                    </TableCell>

                    {canUpdateStoreDevice && (
                      <TableCell className="tableRowContent">
                        <div className={style.actionWrapper}>
                          <Tooltip title="Edit" placement="top">
                            <Image
                              src={editIcon}
                              alt="editIcon"
                              height={20}
                              width={16}
                              className={style.editImageStyle}
                              data-testid={`edit-icon-${row.StoreNumber}`}
                              onClick={() => handleEditDeviceModalOpen(row.Id)}
                            />
                          </Tooltip>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {deviceData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && deviceData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={deviceDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
      </div>
      <PrimaryModal
        cstmStyle={"editDeviceModal"}
        modalOpen={editDeviceModalOpen}
        setModalOpen={setEditDeviceModalOpen}
        modalInner={
          <EditDeviceModal
            setModalOpen={setEditDeviceModalOpen}
            editStoreId={editStoreDeviceId}
            canAddStoreDevice={canAddStoreDevice}
            canGetAllStoreDevice={canGetAllStoreDevice}
            canRemoveDefaultStoreDevice={canRemoveDefaultStoreDevice}
            getDeviceData={getDeviceData}
          />
        }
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
    </div>
  );
};

export default Device;
