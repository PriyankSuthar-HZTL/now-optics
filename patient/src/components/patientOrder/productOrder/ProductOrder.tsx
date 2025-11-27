import React, { FunctionComponent, useEffect, useState } from "react";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  AlertColor,
  Tooltip,
  Button,
  Menu,
  MenuItem,
  TableSortLabel,
  Box,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import printerIcon from "@root/assets/Images/icons/printer.svg";
import { ProductOrderCol } from "@/constants/patientOrder.constants";
import style from "../PatientOrder.module.scss";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import useTableUtilities from "@/hooks/useTableUtilities";
import { OrderGroupDTO } from "@/types/orderTab.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getProductOrder } from "@/service/patientOrder.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  LOADING,
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
import exchangeIcon from "@root/assets/Images/icons/exchange.svg";
import Image from "next/image";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import JobSheet from "../orderJobSheet/JobSheet";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { useRouter } from "next/router";
import { orderTypeCode } from "../../../../../order/src/constants/productDetail.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Uphold from "./uphold/Uphold";
import { putIsHoldUnholdApi } from "@/service/exchangeMenu.service";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/patient-permission.constant";
import { TableHeaderOptions } from "@/types/BaseInput.types";
import { AdvancedSearchFormPayloadType } from "@root/host/src/types/AdvancedSearchForm.types";
import { GetAdvancedSearchData } from "@root/host/src/service/search.service";
import ContactRemakeExchangeModal from "./ContactRemakeExchangeModal/ContactRemakeExchangeModal";
import {
  SelectedOrderDTO,
  StatusHistoryModalDTO,
  StatusUpdateModalDTO,
} from "@root/operation-command/src/types/modal.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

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

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const StatusModal = dynamic(() => import("OperationCommand/StatusModal"), {
  ssr: false,
}) as React.FunctionComponent<StatusUpdateModalDTO>;
const StatusHistoryModal = dynamic(
  () => import("OperationCommand/StatusHistoryModal"),
  {
    ssr: false,
  }
) as React.FunctionComponent<StatusHistoryModalDTO>;

function ProductOrder(props: OrderGroupDTO) {
  const { patientId, refreshControl } = props;
  const {
    data,
    setData,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    dataCount,
    setDataCount,
    orderBy,
    setOrderBy,
    order,
    setOrder,
  } = useTableUtilities([], 0, 5, 0, "Id", "desc");
  const loading = useAxiosLoader();
  const [filters, setFilter] = React.useState("");
  const [orderNumber, setOrderNumber] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ProductOrderCol, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [selected, setSelected] = React.useState<any>(null);
  const { showSnackBar } = useSnackBar();
  const [anchorEl2, setAnchorEl2] = React.useState<null | HTMLElement>(null);
  const [selectedRow, setSelectedRow] = React.useState<any>(null);
  const [remakeExchangeModal, setRemakeExchangeModal] =
    React.useState<boolean>(false);
  const [upHoldModal, setUpHoldModal] = React.useState<boolean>(false);
  const [upHoldModalConfimationBox, setUpHoldModalConfimationBox] =
    React.useState<boolean>(false);
  const [isPofOnHold, setIsPofOnHold] = React.useState<boolean>(false);
  const [showRemkaeExchangeModal, setShowRemkaeExchangeModal] =
    React.useState<boolean>(false);
  const [isAriaHasPopup, setIsAriaHasPopup] = React.useState<boolean>(false);
  const open = Boolean(anchorEl2);
  const [isCDCUser, setIsCDCUser] = React.useState(false);
  const [selectedData, setSelectedData] = useState<SelectedOrderDTO | null>(
    null
  );
  const [modalLoading, setModalLoading] = React.useState(false);
  const [statusModalOpen, setStatusModalOpen] = React.useState(false);
  const [storeId, setStoreId] = React.useState<string | null>(null);

  const [statusHistoryModalOpen, setStatusHistoryModalOpen] =
    React.useState(false);
  const router = useRouter();
  const handleReload = () => {
    fetchData();
  };
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    row: any
  ) => {
    setSelectedRow(row);
    setAnchorEl2(event.currentTarget);

    setIsAriaHasPopup(
      event.currentTarget.getAttribute("ariaExpanded") === "true" ? true : false
    );
  };
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  useEffect(() => {
    setIsCDCUser(
      typeof window !== "undefined" && localStorage.getItem("isCDCUser") === "1"
    );
  }, [typeof window !== "undefined" && localStorage.getItem("isCDCUser")]);

  const handleClose = () => {
    setSelectedRow(null);
    setAnchorEl2(null);
  };

  const getPatientData = async (patientId: string) => {
    const payload: AdvancedSearchFormPayloadType = {
      Id: patientId,
      FirstName: null,
      LastName: null,
      Dob: null,
      Email: null,
      PhoneNumber: {
        isdcode: "",
        phonenumber: null,
      },
    };

    await GetAdvancedSearchData(payload)
      .then((res) => {
        const { Result } = res.data;

        const patientDetails: AdvancedSearchFormPayloadType = {
          Id: Result[0]?.Id,
          FirstName: Result[0]?.FirstName,
          LastName: Result[0]?.LastName,
          Dob: Result[0]?.Dob,
          Email: Result[0]?.Email,
          PhoneNumber: {
            isdcode: Result[0]?.IsdCode,
            phonenumber: Result[0]?.PhoneNumber,
          },
        };

        localStorage.setItem(
          "CurrentSelectedPatient",
          JSON.stringify(patientDetails)
        );
      })
      .catch((err) => {
        localStorage.removeItem("CurrentSelectedPatient");
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const exchangeHandler = (key: string = "") => {
    getPatientData(patientId);
    switch (key) {
      case "Warranty":
        let orderTypeId: number = getOrderTypeId(selectedRow.OrderType);
        router.push(
          `/patient/warranty?menuType=warranty_order&patientId=${patientId}&orderId=${
            selectedRow.Id || 0
          }&OrderNumber=${selectedRow.OrderNumber || ""}&OrderType=${
            selectedRow.OrderType === "Spectacle" ? true : false
          }&StoreId=${selectedRow.StoreId}&OrderTypeId=${orderTypeId}`
        );
        break;
      case "remake_exchange":
        setRemakeExchangeModal(true);
        break;
      case "Unhold POF":
        if (
          selectedRow?.OrderTypeCode !== undefined &&
          selectedRow?.OrderTypeCode === "SP" &&
          selectedRow?.POFId !== null &&
          selectedRow?.IsPOFHoldChangeAllowed === true
        ) {
          if (selectedRow?.IsPOFOnHold === true) {
            setIsPofOnHold(false);
          } else {
            setIsPofOnHold(true);
          }
          setUpHoldModalConfimationBox(true);
        }
        break;
      default:
        break;
    }
    setAnchorEl2(null);
  };
  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchData = () => {
    const params: any = tableQueryParams(page, rowsPerPage, order, orderBy);
    params.storeId = isCDCUser ? 0 : storeId;
    getProductOrder(patientId, params, filters || "")
      .then((response: any) => {
        setData(response.data.Result.Results);
        setPage(response.data?.Result?.CurrentPage - 1);
        setDataCount(response.data?.Result?.RowCount);
      })
      .catch((err: any) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const fetchDataDebounced = useDebounceFunction(() => {
    if (patientId) {
      fetchData();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const handleClickJobSheet = (orderNumber: string) => {
    setOrderNumber(orderNumber);
  };

  const handleCloseJobSheet = () => {
    setOrderNumber("");
    setSelected(null);
  };

  React.useEffect(() => {
    if (isCDCUser || storeId) fetchDataDebounced();
  }, [
    page,
    rowsPerPage,
    orderBy,
    order,
    filters,
    patientId,
    storeId,
    isCDCUser,
  ]);

  const handleRefresh = () => {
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
      fetchDataDebounced();
    }
  };

  useEffect(() => {
    props.handleRefresh(handleRefresh);
  }, [refreshControl]);

  const getOrderTypeId = (orderType: string) => {
    let orderTypeId: number = 0;
    switch (orderType) {
      case "Spectacle":
        orderTypeId = orderTypeCode["SPECTACLE"].id;
        break;
      case "Contact Lens":
        orderTypeId = orderTypeCode["CONTACT"].id;
        break;
      case "Exam":
        orderTypeId = orderTypeCode["EXAM"].id;
        break;
      case "OTC":
        orderTypeId = orderTypeCode["OTC"].id;
        break;
      case "Loyalty Club":
        orderTypeId = orderTypeCode["LOYALTY_CLUB"].id;
        break;
      default:
        break;
    }
    return orderTypeId;
  };
  const [isOrderJobSheetPermission, isWarrantyPermission, isUpholdPermission] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.PRODUCT_ORDER,
      })
    ) as boolean[];
  const showActionColumn = () => {
    if (isOrderJobSheetPermission || isUpholdPermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return ProductOrderCol.filter((header: TableHeaderOptions) => {
      if (header.name !== "Action") {
        return header;
      } else if (header.name === "Action" && showActionColumn() && !isCDCUser) {
        return header;
      }
    });
  };
  const handleShowMsg = (msg: string, err: boolean) => {
    showSnackBar(
      msg,
      err
        ? (SNACKBAR_COLOR_TYPE.ERROR as AlertColor)
        : (SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor)
    );
  };
  return (
    <>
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
                        <Box
                          data-testid={`filter-click-${header.id}`}
                          onClick={(e) => {
                            methods.handleFilterClick(e, header, index, header.defaultFilterOption);
                          }}
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </Box>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.length > 0
                ? data.map((row, index) => {
                    let _holdUnholdName = "";
                    if (
                      row?.OrderTypeCode !== undefined &&
                      row?.OrderTypeCode === "SP" &&
                      row?.POFId !== null &&
                      row?.IsPOFHoldChangeAllowed === true &&
                      selectedRow?.Id === row?.Id
                    ) {
                      if (row?.IsPOFOnHold) {
                        _holdUnholdName = "Unhold POF";
                      } else {
                        _holdUnholdName = "Hold POF";
                      }
                    }
                    return (
                      <TableRow key={index}>
                        <TableCell
                          className={`tableRowContent`}
                          data-testid={`rowData-OrderId-${row?.Id}`}
                        >
                          {row.OrderNumber}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-ProcessedDate-${row?.Id}`}
                        >
                          {dayjs(row.CreatedOn).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-StoreNumber-${row?.Id}`}
                        >
                          {row.StoreNumber}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-OrderType-${row?.Id}`}
                        >
                          {row.OrderType}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-OrderGroupId-${row?.Id}`}
                        >
                          {row.OrderGroupId}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-OrderStatus-${row?.Id}`}
                          onClick={() => {
                            if (!isCDCUser) {
                              setSelectedData({
                                ...row,
                                PatientId: patientId,
                              });
                              setStatusModalOpen(true);
                            }
                          }}
                        >
                          <Box className={!isCDCUser ? style.OrderStatus : ""}>
                            {row.OrderStatus}
                          </Box>
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`rowData-Payment-${row?.Id}`}
                        >
                          {row.Payment}
                        </TableCell>
                        {!isCDCUser && (
                          <TableCell
                            className="tableRowContent"
                            style={{ width: "80px" }}
                          >
                            {row?.OrderTypeCode !== orderTypeCode.OTC.code ||
                            (row?.OrderTypeCode === orderTypeCode.OTC.code &&
                              row?.OrderLineItems[0]?.ItemNumber !== "SH") ? (
                              <div
                                className="actionIconWrapper"
                                style={{ justifyContent: "space-between" }}
                              >
                                <Tooltip title="Jobsheet">
                                  {row.IsJobSheetAvailable &&
                                    isOrderJobSheetPermission && (
                                      <Image
                                        src={printerIcon}
                                        alt="Jobsheet"
                                        height={20}
                                        width={16}
                                        className={style.viewImageStyle}
                                        onClick={() => {
                                          handleClickJobSheet(row.OrderNumber);
                                          setSelected(row);
                                        }}
                                      />
                                    )}
                                </Tooltip>
                                <div key={"key-" + row.Id}>
                                  {(row?.IsAllowedForRemakeExchange ||
                                    row?.IsAllowedForWarranty) && (
                                    <Button
                                      style={{ padding: "0px" }}
                                      id={"basic-button" + row.Id}
                                      aria-controls={
                                        open ? "basic-menu" + row.Id : undefined
                                      }
                                      aria-haspopup={
                                        isAriaHasPopup ? "true" : undefined
                                      }
                                      aria-expanded={open ? "true" : undefined}
                                      onClick={(e) => handleClick(e, row)}
                                    >
                                      <Tooltip
                                        title={
                                          row.OrderTypeCode ===
                                            orderTypeCode.SPECTACLE.code &&
                                          row.IsAllowedForRemakeExchange
                                            ? "Remake"
                                            : row.OrderTypeCode ===
                                                orderTypeCode.CONTACT.code &&
                                              row.IsAllowedForRemakeExchange
                                            ? "Exchange"
                                            : "Remake/Exchange"
                                        }
                                      >
                                        <Image
                                          src={exchangeIcon}
                                          alt={"Exchange" + row.Id}
                                          height={20}
                                          width={16}
                                          className={style.viewImageStyle}
                                        />
                                      </Tooltip>
                                    </Button>
                                  )}
                                  <Menu
                                    id={"basic-menu" + row.Id}
                                    anchorEl={anchorEl2}
                                    open={open && selectedRow?.Id === row?.Id}
                                    onClose={handleClose}
                                    MenuListProps={{
                                      "aria-labelledby":
                                        "basic-button" + row.Id,
                                    }}
                                  >
                                    {row?.IsAllowedForWarranty && (
                                      <MenuItem
                                        onClick={() =>
                                          exchangeHandler("Warranty")
                                        }
                                        className={style.menuClassProductOrder}
                                      >
                                        Warranty
                                      </MenuItem>
                                    )}

                                    {row?.IsAllowedForRemakeExchange && (
                                      <MenuItem
                                        key={"key-remake" + row.Id}
                                        onClick={() =>
                                          exchangeHandler("remake_exchange")
                                        }
                                        className={style.menuClassProductOrder}
                                      >
                                        {row.OrderTypeCode ===
                                          orderTypeCode.SPECTACLE.code &&
                                        row.IsAllowedForRemakeExchange
                                          ? "Remake"
                                          : row.OrderTypeCode ===
                                              orderTypeCode.CONTACT.code &&
                                            row.IsAllowedForRemakeExchange
                                          ? "Exchange"
                                          : "Remake/Exchange"}
                                      </MenuItem>
                                    )}
                                    {isUpholdPermission &&
                                    _holdUnholdName !== "" &&
                                    selectedRow?.Id === row?.Id ? (
                                      <MenuItem
                                        key={"key-unhold" + row.Id}
                                        onClick={() =>
                                          exchangeHandler("Unhold POF")
                                        }
                                        className={style.menuClassProductOrder}
                                        aria-expanded={
                                          open ? "true" : undefined
                                        }
                                      >
                                        {_holdUnholdName}
                                      </MenuItem>
                                    ) : (
                                      ""
                                    )}
                                  </Menu>
                                </div>
                              </div>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })
                : null}
              {data.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && data.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <PrimaryModal
          cstmStyle="operationCommandDamageLensModal"
          modalOpen={statusModalOpen}
          setModalOpen={setStatusModalOpen}
          modalInner={
            <StatusModal
              handleOpen={() => setStatusModalOpen(false)}
              handleLoading={(loading: boolean) => setModalLoading(loading)}
              selectedOrder={selectedData}
              handleHistory={() => setStatusHistoryModalOpen(true)}
              handleReload={handleReload}
              handleShowMsg={handleShowMsg}
            />
          }
        />
        <PrimaryModal
          cstmStyle="operationCommandHistoryModal"
          modalOpen={statusHistoryModalOpen}
          setModalOpen={setStatusHistoryModalOpen}
          modalInner={
            <StatusHistoryModal
              handleOpen={() => setStatusHistoryModalOpen(false)}
              handleLoading={(loading: boolean) => setModalLoading(loading)}
              selectedOrder={selectedData}
              handleShowMsg={handleShowMsg}
            />
          }
        />
        <CustomTablePagination
          dataCount={dataCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={setRowsPerPage}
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
      {orderNumber && (
        <div data-testid="job-sheet-container">
          <JobSheet
            id={orderNumber}
            handleCloseJobSheet={handleCloseJobSheet}
            storeNumber={selected?.StoreNumber || ""}
            orderType={selected?.OrderType || ""}
            processedDate={selected?.ProcessedDate || ""}
            orderNumber={selected?.OrderNumber || ""}
          />
        </div>
      )}
      {remakeExchangeModal && (
        <ConfirmationModal
          content="Are you sure you want to cancel the original order?"
          open={remakeExchangeModal}
          handleClose={() => {
            setRemakeExchangeModal(false);
            setSelectedRow(0);
          }}
          performAction={() => {
            let orderTypeId: number = getOrderTypeId(selectedRow?.OrderType);

            if (
              selectedRow?.OrderTypeCode === orderTypeCode.CONTACT.code ||
              selectedRow?.OrderTypeCode === orderTypeCode.OTC.code
            ) {
              setRemakeExchangeModal(false);
              return setShowRemkaeExchangeModal(true);
            }

            setRemakeExchangeModal(false);

            let url = `/patient/remakeExchange?menuType=remake_exchange&patientId=${patientId}&orderId=${
              selectedRow.Id || 0
            }&OrderNumber=${selectedRow.OrderNumber || ""}&OrderType=${
              selectedRow.OrderType === "Spectacle" ? true : false
            }&StoreId=${selectedRow.StoreId}&OrderTypeId=${orderTypeId}`;

            if (selectedRow.IsRxActive) {
              url += `&PrescriptionId=${selectedRow.PrescriptionId}`;
            }

            router.push(url);
          }}
          Id={selectedRow && (selectedRow.Id as number)}
          reverseBtns={false}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
      {showRemkaeExchangeModal && (
        <PrimaryModal
          modalOpen={showRemkaeExchangeModal}
          setModalOpen={setShowRemkaeExchangeModal}
          modalInner={
            <ContactRemakeExchangeModal
              selectedRow={selectedRow}
              patientId={patientId}
              setRemakeExchangeModal={setRemakeExchangeModal}
              setShowRemkaeExchangeModal={setShowRemkaeExchangeModal}
            />
          }
        />
      )}
      {upHoldModalConfimationBox && (
        <ConfirmationModal
          content="Are you sure you want to cancel the order-pof?"
          open={upHoldModalConfimationBox}
          handleClose={() => {
            setUpHoldModalConfimationBox(false);
          }}
          performAction={() => {
            putIsHoldUnholdApi(selectedRow.Id, isPofOnHold)
              .then((res: any) => {
                let _holdName = !isPofOnHold ? "Unhold POF" : "Hold POF";
                showSnackBar(
                  "Order-pof status updated to : " +
                    _holdName +
                    " successfully",
                  SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
                );
                fetchData();
                setUpHoldModalConfimationBox(false);
              })
              .catch((err: any) => {
                showSnackBar(
                  err.response
                    ? err.response.data?.Error?.Message
                    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                  SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                );
                setUpHoldModalConfimationBox(false);
              });
          }}
          Id={selectedRow && (selectedRow.Id as number)}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        modalOpen={upHoldModal}
        setModalOpen={setUpHoldModal}
        modalInner={
          <Uphold
            setUpHoldModalConfimationBox={setUpHoldModalConfimationBox}
            setUpHoldModal={setUpHoldModal}
          />
        }
        cstmStyle={"addNewUserModalWrapper"}
      />
      <BackdropLoader openLoader={modalLoading} />
    </>
  );
}

export default ProductOrder;
