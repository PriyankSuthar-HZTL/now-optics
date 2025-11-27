import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { Box, Button } from "@mui/material";
import style from "./MyAccountOrderHistory.module.scss";
import PrintIcon from "../../../../../assets/Images/icons/printIcon.svg";
import reorderIcon from "../../../../../assets/Images/icons/reorderIcon.svg";
import Image from "next/image";
import {
  SEE_ALL_CONTACTS_PATH,
  SEE_ALL_FRAMES_PATH,
  orderHistoryHeader,
} from "../../../constants/account.constants";
import {
  MyAccountContextDTO,
  MyAccountOrderHistory,
  Order,
  myAccountReorderDTO,
} from "../../../types/MyAccount.types";
import dynamic from "next/dynamic";
import { customPaginationDTO } from "@/types/customPagination.types";
import RepeatOrderModal from "./repeatOrderModal/RepeatOrderModal";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import dayjs from "dayjs";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useMyAccount } from "../../../contexts/MyAccount/MyAccountContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor, Tooltip } from "@mui/material";
import {
  getMyAccountOrderHistory,
  getOrderReceiptDetails,
  repeatMyAccountOrder,
} from "@/service/myAccountProfile.service";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import OrderHistoryReceipt from "./OrderHistoryReceipt";
import { useRouter } from "next/router";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
import { DEBOUNCE_TIME_FOR_FUNCTION } from "../../../../../host/src/constants/common.constants";
import ReorderAndSave from "../../common/easyReorder/SubscriptionTable";
import { isEnableForTenant } from "@root/host/src/utils/tenant.utils";
import ReloadIconBlue from "../../../../../assets/Images/icons/reloadIconBlue.svg";
import ReorderPreviousSidePanel from "../../common/easyReorder/reorderPrevious/ReorderPreviousSidePanel";
import { getDefaultStoreIdFromLocalStorage, getDefaultStoreNumberFromLocalStorage } from "@root/host/src/utils/common.utils";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<customPaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export default function MyAccountOrderHistoryTable() {
  const ENABLE_REORDER = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;
  const loading = useAxiosLoader();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [page, setPage] = React.useState<number>(0);
  const [patientId, setPatientId] = React.useState<string>("");
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [repeatOrder, setRepeatOrder] = React.useState<boolean>(false);
  const [orderCount, setOrderCount] = React.useState<number | null>(null);
  const [filters, setFilter] = React.useState("");
  const [selectedOrderForReorderId, setSelectedOrderForReorderId] = React.useState("");
  const [viewReceipt, setViewReceipt] = React.useState(false);
  // TODO REMOVE ANY BEFORE PR
  const [orderReceiptData, setOrderReceiptData] = React.useState<any>({});
  const [myAccountOrderHistoryData, setMyAccountOrderHistoryData] =
    React.useState([]);
  const [selectedOrderId, setSelectedOrderId] = React.useState(0);
  const [showPreviousReorderSidePanel, setShowPreviousReorderSidePanel] =
    React.useState(false);
  const { showSnackBar } = useSnackBar();
  const [storeNumber, setStoreNumber] = React.useState<number>(
    Number(getDefaultStoreNumberFromLocalStorage())
  );
  const [storeId, setStoreId] = React.useState<number>(
    Number(getDefaultStoreIdFromLocalStorage())
  );
  const userData: MyAccountContextDTO | undefined = useMyAccount();
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(orderHistoryHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const router = useRouter();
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

  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreNumber(
        JSON.parse(localStorage?.getItem("selectedStore") as string)
          ?.StoreNumber
      );
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  const getMyAccountOrders = async (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getMyAccountOrderHistory(patientId, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setMyAccountOrderHistoryData(data?.Results);
        setOrderCount(data?.RowCount);
      })
      .catch((err) => {
        setOrderCount(0);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getMyAccountOrdersDebounced = useDebounceFunction(() => {
    if (patientId) {
      getMyAccountOrders(patientId);
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  React.useEffect(() => {
    getMyAccountOrdersDebounced();
  }, [page, rowsPerPage, order, orderBy, patientId, filters]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData.patientId);
    }
  }, [userData?.patientId]);

  function handleViewReceipt(Id: number): void {
    getOrderReceiptDetails(Id.toString())
      .then((res) => {
        const result = res?.data?.Result;
        setOrderReceiptData(result);
        setViewReceipt(true);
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
  const handleRepeatOrder = async (orderGroupId: number) => {
    const payload: myAccountReorderDTO = {
      OrderGroupId: orderGroupId || selectedOrderId,
      PatientId: Number(patientId),
      OrderIdcsv: "",
      StoreNumber: getDefaultStoreNumberFromLocalStorage().toString(),
    };
    const token = await fetchRecaptchaToken("My_Account_Repeat_Order");
    repeatMyAccountOrder(payload, token)
      .then((res) => {
        setRepeatOrder(false);
        showSnackBar(
          res?.data?.SuccessMessage
            ? res?.data?.SuccessMessage
            : "Items Added to Cart Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        router.push("/cart");
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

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
      getMyAccountOrdersDebounced();
    }
  };

  const showColumn = (headerId: string) => {
    if (headerId === "reorder" || headerId === "Quantities") {
      // Note: Added common hardcoded condition for PEG UI. later we will handle from api.
      return isEnableForTenant();
    }
    return true;
  };

  return (
    <Box className={`cardSection ${style.myAccountOrderHistoryWrapper}`}>
      <div
        className={`${style.orderTableContainer}`}
        data-testid="order-history"
      >
        <h2 className="iris_table_heading">
          {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
          {isEnableForTenant() ? "Order History" : "Receipts"}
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
        <div className={`iris_table`}>
          <TableContainer sx={{ overflow: "auto" }}>
            <Table
              aria-label="a dense table"
              className={style.orderHistoryTable}
            >
              {myAccountOrderHistoryData.length > 0 && (
                <TableHead>
                  <TableRow>
                    {orderHistoryHeader.map(
                      (header, index) =>
                        showColumn(header.id) && (
                          <TableCell className="tableHeadContent" key={index}>
                            <div className="textIconWrapper">
                              {header.isSort ? (
                                <div
                                  data-testid={`sort-click-${header.id}`}
                                  onClick={(e) =>
                                    handleRequestSort(e, header.id)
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
                                <span className="tableHeadText">
                                  {header.id === "reorder"
                                    ? ENABLE_REORDER === "true"
                                      ? "One click reorder"
                                      : "Reorder"
                                    : header.name}
                                </span>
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
                        )
                    )}
                  </TableRow>
                </TableHead>
              )}
              <TableBody>
                {myAccountOrderHistoryData.map(
                  (row: MyAccountOrderHistory, index) => (
                    <TableRow key={index}>
                      <TableCell
                        component="th"
                        scope="row"
                        className="tableRowContent"
                      >
                        {row.Id}
                      </TableCell>
                      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                      {isEnableForTenant() && (
                        <TableCell
                          className="tableRowContent"
                          data-testid={`quantity-${index}`}
                        >
                          {row.Quantities} items
                        </TableCell>
                      )}
                      <TableCell className="tableRowContent">
                        {dayjs(row.CreatedOn).format(DATE_TIME_FORMAT)}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.Status}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        ${row.Total.toFixed(2)}
                      </TableCell>
                      <TableCell className={`tableRowContent`} align="left">
                        <Box className={style.actions}>
                          <Tooltip title="View Receipt" arrow>
                            <Image
                              src={PrintIcon}
                              alt="print"
                              height={24}
                              width={25}
                              className={style.printIcon}
                              onClick={() => handleViewReceipt(row.Id)}
                            />
                          </Tooltip>
                        </Box>
                      </TableCell>
                      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                      {isEnableForTenant() && (
                        <TableCell className={`tableRowContent`} align="left">
                          <Box className={style.actions}>
                            {row.IsEligibleForOrderRepeat && (
                              <Tooltip title="One Click Reorder" arrow>
                                <Image
                                  src={reorderIcon}
                                  alt="reorder"
                                  height={24}
                                  width={25}
                                  className={style.reorderIcon}
                                  onClick={() => {
                                    if (ENABLE_REORDER === "true") {
                                      handleRepeatOrder(row.Id);
                                    } else {
                                      setRepeatOrder(true);
                                      setSelectedOrderId(row.Id);
                                    }
                                  }}
                                />
                              </Tooltip>
                            )}
                          </Box>
                        </TableCell>
                      )}
                      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                      {isEnableForTenant() && ENABLE_REORDER === "true" && (
                        <TableCell className={`tableRowContent`} align="left">
                          <Box className={style.actions}>
                            {/* NOTe: need to add flag based on which we will show the icon for reorder and save */}
                            { row.IsEligibleForOrderSubscription && 
                              <Tooltip title="Reorder And Save" arrow>
                                <Image
                                  src={ReloadIconBlue}
                                  alt="reloadIcon"
                                  height={18}
                                  width={18}
                                  onClick={() => {
                                    setShowPreviousReorderSidePanel(true);
                                    setSelectedOrderForReorderId(row.Id.toString());
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                            }
                          </Box>
                        </TableCell>
                      )}
                    </TableRow>
                  )
                )}
                {myAccountOrderHistoryData.length === 0 && loading && (
                  <LoadingScreen screenType={LOADING} />
                )}
              </TableBody>
            </Table>
          </TableContainer>
          {myAccountOrderHistoryData.length > 0 && (
            <CustomTablePagination
              dataCount={orderCount ? orderCount : 0}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          )}
        </div>
        {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api.  */}
        {isEnableForTenant() &&
          orderCount === 0 &&
          myAccountOrderHistoryData.length === 0 && (
            <EmptyScreen
              message=""
              actions={true}
              button1Text="See all frames"
              button2Text="See all contacts"
              buttonAction1={() => {
                router.push(SEE_ALL_FRAMES_PATH);
              }}
              buttonAction2={() => {
                router.push(SEE_ALL_CONTACTS_PATH);
              }}
            />
          )}
        {repeatOrder && (
          <RepeatOrderModal
            setRepeatOrderModal={setRepeatOrder}
            repeatOrderModal={repeatOrder}
            handleYesClick={handleRepeatOrder}
          />
        )}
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
      {viewReceipt && (
        <PrimaryModal
          modalOpen={viewReceipt}
          modalInner={
            <OrderHistoryReceipt
              setViewReceipt={setViewReceipt}
              data={orderReceiptData}
              showPrintButton={true}
              showPrintJobSheetButton={false}
            />
          }
          cstmStyle={"orderReceiptPdf"}
        />
      )}
      {showPreviousReorderSidePanel && (
        <ReorderPreviousSidePanel
          openSidePanel={showPreviousReorderSidePanel}
          setOpenSidePanel={setShowPreviousReorderSidePanel}
          orderGroupId={selectedOrderForReorderId}
          patientId={patientId}
          storeId={storeId}
          refreshOrderHistory={getMyAccountOrdersDebounced}
        />
      )}
      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnableForTenant() && ENABLE_REORDER === "true" && (
        <ReorderAndSave patientId={patientId} />
      )}
    </Box>
  );
}
