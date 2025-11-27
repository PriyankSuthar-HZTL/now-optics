import {
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
} from "@mui/material";
import PrintIcon from "../../../../assets/Images/icons/printIcon.svg";
import style from "./PendingCartTable.module.scss";
import {
  ORDERTYPECODES,
  PENDING_CART_TABLE_HEADER,
} from "@/constants/pendingCart.constants";
import dynamic from "next/dynamic";
import IconSpectable from "@root/assets/Images/icons/icon-spectable.svg";
import IconContacts from "@root/assets/Images/icons/icon-contacts.svg";
import IconExam from "@root/assets/Images/icons/icon-exam.svg";
import IconOTC from "@root/assets/Images/icons/icon-otc.svg";
import IconLC from "@root/assets/Images/icons/icon-lc.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ChangeEvent, useEffect, useState } from "react";
import { Order } from "@root/patient/src/types/MyAccount.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import {
  deletePendingCartItems,
  getPendingCartGrid,
} from "@/service/pendingCart.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { PendingCartDataDTO } from "@/types/PendingCart.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import Image from "next/image";
import { useRouter } from "next/router";
import { setSelectedPatientToLocalStorage } from "@root/host/src/utils/common.utils";
import Checkbox from "@mui/material/Checkbox";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/order-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { useDispatch } from "react-redux";
import {
  pendingCartCountApiCall,
  updateCartId,
} from "@root/host/src/store/reducer/cartIdReducer";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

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
const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PendingCartTable = () => {
  usePermission({ PAGE: Permission.PENDING_CART.PAGE, TABS: [] });
  const isLoading = useAxiosLoader();
  const [canDelete] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PENDING_CART.DELETE_CART,
    })
  ) as boolean[];
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [storeId, setStoreId] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [selectedCarts, setSelectedCarts] = useState<number[]>([]);
  const [pendingCartData, setPendingCartData] = useState<PendingCartDataDTO[]>(
    []
  );
  const [pendingCartDataCount, setPendingCartDataCount] = useState<
    number | null
  >(null);
  const router = useRouter();
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PENDING_CART_TABLE_HEADER, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { showSnackBar } = useSnackBar();
  const handleTableSort = (orderBy: string) => {
    const isAsc = orderBy === orderBy && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(orderBy);
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("selectedStore")]);

  useEffect(() => {
    dispatch(pendingCartCountApiCall(true));

    return () => {
      dispatch(pendingCartCountApiCall(false));
    };
  }, []);

  const getPendingCartTableData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getPendingCartGrid(storeId, params, filters)
      .then((res) => {
        const result = res?.data?.Result;
        if (!result?.Results) {
          setPendingCartDataCount(0);
          setPendingCartData([]);
          return;
        }
        setPendingCartData(result?.Results);
        setPendingCartDataCount(result?.RowCount);
      })
      .catch((error) => {
        setPendingCartDataCount(0);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPendingCartTableDataDebounced = useDebounceFunction(() => {
    if (!storeId) return;
    getPendingCartTableData();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getPendingCartTableDataDebounced();
  }, [page, rowsPerPage, order, orderBy, filters, storeId]);

  function patientNameClick(row: PendingCartDataDTO): void {
    router.push(`/patient/${row.PatientId}`);
  }

  function handleActionItemClick(row: PendingCartDataDTO): void {
    setSelectedPatientToLocalStorage(
      {},
      {
        Id: row.PatientId,
        storeCartId: row.Id,
      }
    );
    router.push(`/cart?patientId=${row.PatientId}&cartId=${row.Id}`);
  }

  function handleDelete(): void {
    deletePendingCartItems(selectedCarts)
      .then((res) => {
        dispatch(updateCartId(selectedCarts[0]));
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (page > 0 && pendingCartData.length === 1) {
          setPage(page - 1);
        } else {
          getPendingCartTableData();
        }
        setSelectedCarts([]);
        setConfirmationModal(false);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  function handelCartSelection(
    e: ChangeEvent<HTMLInputElement>,
    row: PendingCartDataDTO
  ): void {
    const index = selectedCarts.indexOf(row.Id);
    if (e.target.checked) {
      selectedCarts.push(row.Id);
    } else {
      selectedCarts.splice(index, 1);
    }
    setSelectedCarts([...selectedCarts]);
  }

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
      getPendingCartTableDataDebounced();
    }
  };

  return (
    <div className={`cardSection ${style.pendingCartTableWrapper}`}>
      <div className={style.header}>
        <h2 className={`iris_table_heading`}>
          Pending Cart{" "}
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
        {canDelete && (
          <Button
            onClick={() => setConfirmationModal(true)}
            className={style.deleteButton}
            disabled={selectedCarts.length === 0}
          >
            Delete
          </Button>
        )}
      </div>
      <div className="iris_table">
        <TableContainer
          sx={{
            overflow: "auto",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                {PENDING_CART_TABLE_HEADER.map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click`}
                          onClick={(e) => handleTableSort(header.id)}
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
              {pendingCartData &&
                pendingCartData.length > 0 &&
                pendingCartData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      <Checkbox
                        checked={selectedCarts.includes(row.Id)}
                        onChange={(e) => handelCartSelection(e, row)}
                        disabled={!row?.IsAllowedToDelete}
                      />
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.Id}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.StoreNumber}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.PatientId}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      <div
                        onClick={() => patientNameClick(row)}
                        style={{ cursor: "pointer" }}
                      >
                        {" "}
                        {row.PatientName}
                      </div>
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      <div className={style.actionIconWrapper}>
                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.Spectacle.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.Spectacle.code
                            )) && (
                            <Image
                              src={IconSpectable}
                              alt="icon-spectable"
                              height={18}
                              width={58}
                            />
                          )}
                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.Contacts.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.Contacts.code
                            )) && (
                            <Image
                              src={IconContacts}
                              alt="icon-contacts"
                              height={18}
                              width={58}
                            />
                          )}
                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.Exam.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.Exam.code
                            )) && (
                            <Image
                              src={IconExam}
                              alt="icon-exam"
                              height={18}
                              width={58}
                            />
                          )}
                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.Otc.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.Otc.code
                            )) && (
                            <Image
                              src={IconOTC}
                              alt="icon-otc"
                              height={18}
                              width={58}
                            />
                          )}
                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.LoyaltyClub.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.LoyaltyClub.code
                            )) && (
                            <Image
                              src={IconLC}
                              alt="icon-lc"
                              height={18}
                              width={58}
                            />
                          )}

                        {row?.OrderTypeCsv &&
                          (row?.OrderTypeCsv?.split(",").includes(
                            ORDERTYPECODES.Warranty.Id
                          ) ||
                            row?.OrderTypeCsv?.split(",").includes(
                              ORDERTYPECODES.Warranty.code
                            )) && <p>WR</p>}
                      </div>
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.OrderCategory}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      ${row.Total}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.Status}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {dayjs(row.CreatedOn).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.ShippingMode}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      <Tooltip title="View cart" arrow>
                        <Image
                          src={PrintIcon}
                          alt="Print"
                          height={24}
                          width={23}
                          onClick={() => handleActionItemClick(row)}
                          style={{ cursor: "pointer" }}
                        />
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              {pendingCartData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && pendingCartData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {pendingCartData.length > 0 && (
          <CustomTablePagination
            dataCount={pendingCartDataCount ? pendingCartDataCount : 0}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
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
        {confirmationModal && (
          <ConfirmationModal
            content="Are you sure you want to delete the selected pending cart?"
            open={confirmationModal}
            handleClose={() => {
              setConfirmationModal(false);
              setSelectedCarts([]);
            }}
            performAction={() => handleDelete()}
            Id={0}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        )}
      </div>
    </div>
  );
};

export default PendingCartTable;
