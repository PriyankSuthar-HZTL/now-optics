import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./TabletCheckIn.module.scss";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import {
  AlertColor,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { TabletCheckTableHeader } from "@/constants/tablet-check.constant";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { StoreDetails } from "@/types/bookEyeExamSteps.types";
import {
  AppEvents,
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import useNonInitialEffect from "../../../../host/src/hooks/useNonInitialEffect";
import { GetTabletCheckinGrid } from "@/service/tablet-checkin.service";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { TabletCheckinDTO } from "@/types/tablet-checkin.types";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { TableFilterDTO } from "../../../../host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import UpdateTabletCheckIn from "./UpdateTabletCheckIn";
import usePermission from "@root/host/src/hooks/usePermission";
import { useRouter } from "next/router";
import { Permission } from "@/constants/appointment-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import dayjs from "dayjs";

import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

function TabletCheckInTable() {
  usePermission({
    PAGE: Permission.TABLET_CHECK_IN.PAGE,
    TABS: [],
  });
  const [confirmTabletCheckIn] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.TABLET_CHECK_IN.CONFIRM_TABLET_CHECK_IN,
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();

  const [storeDetails, setStoreDetails] = useState<StoreDetails | null>(null);
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<any>("asc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("AppointmentTime");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [tabletCheckins, setTabletCheckins] = useState<TabletCheckinDTO[]>([]);
  const [totalTabletCheckins, setTotalTabletCheckins] = useState<number>(0);
  const [selectedTabletCheckIn, setSelectedTabletCheckIn] =
    useState<TabletCheckinDTO | null>(null);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(TabletCheckTableHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const router = useRouter();

  useEffect(() => {
    getStoreDetails();
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      getStoreDetails();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  const getStoreDetails = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (storeDetails) {
      setStoreDetails(JSON.parse(storeDetails));
    }
  };

  const getTabletCheckTableData = (storeId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetTabletCheckinGrid(storeId, filters, params)
      .then((res) => {
        const data: TabletCheckinDTO[] = res?.data?.Result?.Results;
        setTabletCheckins(data);
        setTotalTabletCheckins(Number(res?.data?.Result?.RowCount));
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

  const getTabletCheckTableDataDebounced = useDebounceFunction(() => {
    if (storeDetails) {
      getTabletCheckTableData(storeDetails.Id.toString());
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useNonInitialEffect(() => {
    getTabletCheckTableDataDebounced();
  }, [storeDetails, page, rowsPerPage, order, orderBy, filters]);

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

  const walkInButtonHandler = () => {
    router.push("/walk-in");
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return TabletCheckTableHeader.filter((header: any) => {
      if (header.id !== "arrived") {
        return header;
      } else if (header.id === "arrived" && confirmTabletCheckIn) {
        return header;
      }
    });
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "asc" ||
      orderBy !== "AppointmentTime" ||
      rowsPerPage !== 10 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("asc");
      setOrderBy("AppointmentTime");
      setRowsPerPage(10);
      setPage(0);
    } else {
      getTabletCheckTableDataDebounced();
    }
  };

  return (
    <>
      <div className={style.headingWrapper}>
        <h2 className="iris_table_heading">
          Self Check - In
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
        <Button className={style.walkInButton} onClick={walkInButtonHandler}>
          Walk-In
        </Button>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => {
                            handleRequestSort(e, header.name);
                          }}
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
                          className="tableHeadIcons"
                          data-testid="filter-click"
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
                        </div>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tabletCheckins.map((row, index) => (
                <TableRow key={index}>
                  {confirmTabletCheckIn && (
                    <TableCell className="tableRowContent">
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={selectedTabletCheckIn?.Id === row.Id}
                            onChange={() => {
                              setSelectedTabletCheckIn(row);
                            }}
                            className={style.viewDeactivatedStoreCheckBox}
                          />
                        }
                        label=""
                      />
                    </TableCell>
                  )}
                  <TableCell className="tableRowContent">
                    {row.AppointmentTime &&
                      dayjs(row.AppointmentTime).format("hh:mm A")}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.LastName}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.FirstName}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.DobString}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.AppointmentType}
                  </TableCell>
                </TableRow>
              ))}
              {tabletCheckins.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && tabletCheckins.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={totalTabletCheckins}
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
            data-testid="table-filter"
          />
        ) : null}
      </div>
      <PrimaryModal
        modalOpen={selectedTabletCheckIn ? true : false}
        setModalOpen={() => {
          setSelectedTabletCheckIn(null);
        }}
        modalInner={
          <UpdateTabletCheckIn
            handleClose={(reload?: boolean) => {
              if (reload && storeDetails) {
                getTabletCheckTableData(storeDetails.Id.toString());
              }
              setSelectedTabletCheckIn(null);
            }}
            tabletCheckInData={selectedTabletCheckIn}
          />
        }
        cstmStyle={"tabletCheckInModal"}
      />
    </>
  );
}

export default TabletCheckInTable;
