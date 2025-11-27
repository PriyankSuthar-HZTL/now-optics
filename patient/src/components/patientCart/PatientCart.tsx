import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { FunctionComponent, useEffect, useState } from "react";

import CartIcon from "@root/assets/Images/icons/cart.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import IconSpectable from "@root/assets/Images/icons/icon-spectable.svg";
import IconContacts from "@root/assets/Images/icons/icon-contacts.svg";
import IconExam from "@root/assets/Images/icons/icon-exam.svg";
import IconOTC from "@root/assets/Images/icons/icon-otc.svg";
import IconLC from "@root/assets/Images/icons/icon-lc.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CartType } from "@/types/carts.type";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CartTableHeader } from "@/constants/patientCart.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { deleteCartItem, getCartItems } from "@/service/cart.service";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  STORE_ID,
  LOADING,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";

import style from "./PatientCart.module.scss";
import commonStyle from "../../styles/Patient.module.scss";
import DeleteCartModal from "./DeleteCartModal/DeleteCartModal";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { setSelectedPatientToLocalStorage } from "@root/host/src/utils/common.utils";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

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

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PatientCart = (props: { patientId: string }) => {
  const loading = useAxiosLoader();
  const [canDeleteCart] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.CART,
    })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [carts, setCarts] = useState<CartType[]>([]);
  const [cartsCount, setCartsCount] = useState<number>(0);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("CreatedOn");
  const [currentPatientCartId, setcurrentPatientCartId] = useState<number>();
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [storeId, setStoreId] = useState<string>(`${STORE_ID}`);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CartTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const router = useRouter();
  const { showSnackBar } = useSnackBar();

  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [
    typeof window !== "undefined" && localStorage?.getItem("selectedStore"),
    router?.query?.id,
  ]);

  const getItems = () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }
    if (localStorage?.getItem("selectedStore")) {
      getCartItems(
        parseInt(props?.patientId),
        parseInt(
          JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
        ),
        params
      )
        .then((response) => {
          const data = response?.data?.Result;
          setCarts(data?.Results);
          setPage(data?.CurrentPage - 1);
          setCartsCount(data?.RowCount);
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
  };

  const getItemsDebounced = useDebounceFunction(() => {
    if (props?.patientId) {
      getItems();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getItemsDebounced();
  }, [props?.patientId, page, rowsPerPage, order, orderBy, filters]);

  const onDeleteCartItem = async () => {
    deleteCartItem(parseInt(`${currentPatientCartId}`))
      .then((response) => {
        if (response?.status === 200) {
          getItems();
          setDeleteModalOpen(false);
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const openDeleteModal = (patientCartId: number) => {
    setcurrentPatientCartId(patientCartId);
    setDeleteModalOpen(true);
  };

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

  const onClickCart = (patientCartId: number) => {
    setSelectedPatientToLocalStorage({} as selectPatientDataTypes, {
      storeCartId: patientCartId,
      Id: props?.patientId,
    });
    router.push(`/cart?patientId=${props?.patientId}&cartId=${patientCartId}`);
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "CreatedOn" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("CreatedOn");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getItemsDebounced();
    }
  };

  return (
    <div
      className={`cardSection ${commonStyle.patientPageContainer} ${style.cartContainer}`}
    >
      <div className={style.pageHeadingSection}>
        <h1 className="iris_table_heading">Cart </h1>
        <div className={style.headingIcon} onClick={handleReload}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="#7B7E7B"
            name="refresh_button"
          />
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {CartTableHeader.map((header, index) => (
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
                        <div
                          className={style.headerIcon}
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                          data-testid={`filter-icon-${header.id}`}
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
              {carts.map((row, index) => {
                const cartsOrderIds = row?.OrderType?.split(",");
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {row.OrderId}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Store}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div className={style.actionIconWrapper}>
                        {(cartsOrderIds?.includes("SP") ||
                          cartsOrderIds?.includes("WR")) && (
                          <Image
                            src={IconSpectable}
                            alt="icon-spectable"
                            height={18}
                            width={58}
                          />
                        )}
                        {cartsOrderIds?.includes("CL") && (
                          <Image
                            src={IconContacts}
                            alt="icon-contacts"
                            height={18}
                            width={58}
                          />
                        )}
                        {cartsOrderIds?.includes("EX") && (
                          <Image
                            src={IconExam}
                            alt="icon-exam"
                            height={18}
                            width={58}
                          />
                        )}
                        {cartsOrderIds?.includes("LC") && (
                          <Image
                            src={IconLC}
                            alt="icon-lc"
                            height={18}
                            width={58}
                          />
                        )}
                        {cartsOrderIds?.includes("OC") && (
                          <Image
                            src={IconOTC}
                            alt="icon-otc"
                            height={18}
                            width={58}
                          />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row.CreatedOn).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.CartStatus}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      ${row?.BalanceDue?.toFixed(2) ?? "0.00"}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ShippingMode}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div className={style.actionIconWrapper}>
                        <Tooltip title="Cart" arrow>
                          <Image
                            src={CartIcon}
                            alt="cart"
                            height={20}
                            width={16}
                            className={style.delImageStyle}
                            onClick={() => onClickCart(row?.Id)}
                          />
                        </Tooltip>
                        {canDeleteCart &&
                          !isCDC &&
                          !row?.ContainsOrdersCreatedByMRS && (
                            <Tooltip title="Delete" arrow>
                              <Image
                                src={DeleteIcon}
                                alt="print"
                                height={20}
                                width={16}
                                className={style.delImageStyle}
                                onClick={() => openDeleteModal(row?.Id)}
                              />
                            </Tooltip>
                          )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {carts.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && carts.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={cartsCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
      </div>
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods?.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
        />
      ) : null}
      {deleteModalOpen && (
        <DeleteCartModal
          deleteModalOpen={deleteModalOpen}
          setDeleteModalOpen={setDeleteModalOpen}
          onOk={onDeleteCartItem}
        />
      )}
    </div>
  );
};

export default PatientCart;
