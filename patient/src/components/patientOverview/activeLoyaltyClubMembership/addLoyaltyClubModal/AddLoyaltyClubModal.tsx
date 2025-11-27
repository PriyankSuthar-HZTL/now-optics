import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import Button from "@mui/material/Button";
import TableRow from "@mui/material/TableRow";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import TableSortLabel from "@mui/material/TableSortLabel";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { orderTypeCode } from "@root/order/src/constants/productDetail.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { AlertColor, Radio } from "@mui/material";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { eyeExamAddToCartPayloadType } from "@root/host/src/types/eyeExamFlow.types";
import { setSelectedPatientToLocalStorage } from "@root/host/src/utils/common.utils";
import {
  AddLoyaltyClubHeader,
  LoyaltyClubOrderHeader,
} from "@/constants/patientOverview.constants";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  ORDER_CATEGORY_CODE,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  getLoyaltyClubOrder,
  getLoyaltyClubOrderGroup,
  getLoyaltyClubs,
  getLoyaltyContactClub,
} from "@/service/patientOverview.service";
import {
  AddLoyaltyClubModalPropsTypes,
  LoyaltyClubOrderDataType,
  LoyaltyClubOrderGroupDataType,
  LoyaltyListDataType,
} from "@/types/addLoyaltyClub.types";

import style from "./AddLoyaltyClubModal.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const AddLoyaltyClubModal = ({
  isVisible,
  toggle,
  patientId,
  canAddLoyaltyClub,
  setModalOpen,
}: AddLoyaltyClubModalPropsTypes) => {
  const [loyaltyListData, setLoyaltyListData] = useState<
    LoyaltyListDataType[] | []
  >([]);
  const [selectedType, setSelectedType] = useState<LoyaltyListDataType | null>(
    null
  );
  const [orderData, setOrderData] = useState<
    LoyaltyClubOrderDataType[] | LoyaltyClubOrderGroupDataType[] | null
  >(null);
  const [selectedOrder, setSelectedOrder] = useState<number | undefined>(
    undefined
  );
  const [selectedOrderGroupId, setSelectedOrderGroupId] = useState<
    number | undefined
  >(undefined);
  const [orderCount, setOrderCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const store = localStorage.getItem("selectedStore");
  const { showSnackBar } = useSnackBar();
  const router = useRouter();

  const [loyaltyListDataFilters, setLoyaltyListDataFilter] = React.useState("");
  const {
    anchorEl: anchorElLoyaltyList,
    filterOptions: filterOptionsLoyaltyList,
    filterOpen: filterOpenLoyaltyList,
    activeFilter: activeFilterLoyaltyList,
    methods: methodsLoyaltyList,
  } = useTableFilter(AddLoyaltyClubHeader, (filters) => {
    setPage(0);
    setLoyaltyListDataFilter(filters);
  });

  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(LoyaltyClubOrderHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  useEffect(() => {
    getData();
  }, [loyaltyListDataFilters]);

  useEffect(() => {
    if (
      selectedType?.LoyaltyAttachType === "NT" &&
      selectedType?.Code !== "VC2" &&
      selectedType?.Code !== "VC4"
    ) {
      setOrderData(null);
      setFilter("");
    }
    if (loyaltyListData) getOrderData();
    setSelectedOrder(0);
  }, [selectedType, page, rowsPerPage, order, orderBy, filters]);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getData = () => {
    if (store && patientId) {
      const storeId: string = JSON.parse(store).Id;
      const params: any = {};

      if (loyaltyListDataFilters) {
        params.filters = loyaltyListDataFilters;
      } else {
        delete params.filters;
      }

      getLoyaltyClubs(storeId, params)
        .then((res) => {
          setLoyaltyListData(res?.data?.Result?.Results);
        })
        .catch((err) =>
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          )
        );
    }
  };

  const getOrderData = () => {
    setLoading(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    if (patientId) {
      if (selectedType?.LoyaltyAttachType === "OG") {
        getLoyaltyClubOrderGroup(patientId, params)
          .then((res) => {
            const data = res?.data?.Result;
            setOrderData(data?.Results);
            setOrderCount(data?.RowCount);
            setLoading(false);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            setOrderData(null);
            setLoading(false);
          });
      } else if (selectedType?.LoyaltyAttachType === "O") {
        getLoyaltyClubOrder(patientId, params)
          .then((res) => {
            const data = res?.data?.Result;
            setOrderData(data?.Results);
            setOrderCount(data?.RowCount);
            setLoading(false);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            setOrderData(null);
            setLoading(false);
          });
      } else if (
        selectedType?.LoyaltyAttachType === "NT" &&
        (selectedType?.Code === "VC2" || selectedType?.Code === "VC4")
      ) {
        getLoyaltyContactClub(patientId, params)
          .then((res) => {
            const data = res?.data?.Result;
            setOrderData(data?.Results);
            setOrderCount(data?.RowCount);
            setLoading(false);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            setOrderData(null);
            setLoading(false);
          });
      }
    }
  };

  const handleAddToCart = async () => {
    let payload: eyeExamAddToCartPayloadType;
    if (store && patientId) {
      payload = {
        CreatedByStoreId: JSON.parse(store).Id,
        CreatedForStoreId: JSON.parse(store).Id,
        PatientId: Number(patientId),
        OrderCategoryCode: ORDER_CATEGORY_CODE.NEW,
        orders: [
          {
            OrderTypeCode: orderTypeCode.LOYALTY_CLUB.code,
            LineItems: [
              {
                ProductVariantId: Number(selectedType?.ProductVariantId),
                MasterProductId: Number(selectedType?.MasterProductId),
                Quantity: 1,
              },
            ],
            ParentOrderId: selectedOrder,
            ParentOrderGroupId: selectedOrderGroupId,
          },
        ],
      };

      associateAddToCart(payload)
        .then((res) => {
          if (patientId) {
            setSelectedPatientToLocalStorage({} as selectPatientDataTypes, {
              storeCartId: res?.data?.Result?.Id,
            });
            toggle();
            router.push(
              `/cart?patientId=${patientId}&cartId=${res?.data?.Result?.Id}`
            );
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <Box className={style.addLoyaltyClubModalContainer}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        data-testid="add-loyalty-container"
      >
        <Typography
          id="modal-modal-title"
          variant="h6"
          component="h2"
          data-testid="add-loyalty-list-heading"
          className={style.headingText}
        >
          {"Add Loyalty Club"}
        </Typography>
        <Button className={style.crossBtn} onClick={() => setModalOpen(false)}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <hr className={style.hr} />
      <Box
        className={style.innerContainer}
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div className={`iris_table ${style.addLoyaltyTable}`}>
          <TableContainer
            sx={{ overflow: "auto" }}
            className={style.appointmentsList}
          >
            <Table aria-label="">
              <TableHead>
                <TableRow className={style.appointmentListRow}>
                  <TableCell className="tableHeadContent"></TableCell>
                  {AddLoyaltyClubHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        <div>
                          <span className="tableHeadText">{header.name}</span>
                        </div>
                        {header.isFilter ? (
                          <div
                            onClick={(e) =>
                              methodsLoyaltyList?.handleFilterClick(
                                e,
                                header,
                                index
                              )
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
                {loyaltyListData?.length > 0
                  ? loyaltyListData?.map(
                      (loyalty: LoyaltyListDataType, index: number) => {
                        return (
                          <TableRow key={index}>
                            <TableCell className="tableRowContent">
                              <Radio
                                onChange={() => setSelectedType(loyalty)}
                                checked={
                                  selectedType?.MasterProductId ===
                                  loyalty.MasterProductId
                                }
                              />
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {loyalty.Code}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {loyalty.Description}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              $
                              {loyalty.RetailPrice === 0
                                ? loyalty.RetailPrice
                                : loyalty.RetailPrice.toFixed(2)}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              $
                              {loyalty.FinalPrice === 0
                                ? loyalty.FinalPrice
                                : loyalty.FinalPrice.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        );
                      }
                    )
                  : loyaltyListData.length === 0 && (
                      <TableRow
                        className={style.noRecordFoundText}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell colSpan={6} data-testid="empty-cell">
                          {loading ? LOADING : NO_RECORD_FOUND}
                        </TableCell>
                      </TableRow>
                    )}
              </TableBody>
            </Table>
            {anchorElLoyaltyList ? (
              <TableFilter
                open={filterOpenLoyaltyList}
                anchorEl={anchorElLoyaltyList}
                handleClose={methodsLoyaltyList?.handleFilterClose}
                options={filterOptionsLoyaltyList}
                filterStateValues={activeFilterLoyaltyList}
                setFilterStateValues={methodsLoyaltyList.setFilterStateValue}
                handleFilterClear={methodsLoyaltyList.handleFilterClear}
              />
            ) : null}
          </TableContainer>
        </div>
        {selectedType &&
          (selectedType?.LoyaltyAttachType !== "NT" ||
            selectedType?.Code === "VC2" ||
            selectedType?.Code === "VC4") && (
            <div className={`iris_table ${style.addLoyaltyTable}`}>
              <Typography
                id="modal-modal-title"
                variant="h6"
                component="h2"
                data-testid="add-loyalty-list-heading"
                className={style.headingTextRelatedOrder}
              >
                {"Related Order"}
              </Typography>
              <hr className={style.hr} />
              <TableContainer
                sx={{ overflow: "auto" }}
                className={style.appointmentsList}
              >
                <Table aria-label="">
                  <TableHead>
                    <TableRow className={style.appointmentListRow}>
                      <TableCell className="tableHeadContent"></TableCell>
                      {LoyaltyClubOrderHeader.map((header, index) => (
                        <TableCell key={index} className="tableHeadContent">
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                data-testid={`sort-click-${header.id}`}
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order! : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            )}
                            {header.isFilter ? (
                              <div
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
                  {orderData && orderData?.length > 0 ? (
                    <TableBody>
                      {orderData?.map(
                        (
                          order:
                            | LoyaltyClubOrderDataType
                            | LoyaltyClubOrderGroupDataType,
                          index: number
                        ) => {
                          return (
                            <TableRow key={index}>
                              <TableCell className="tableRowContent">
                                <Radio
                                  onChange={() => {
                                    setSelectedOrder(order.OrderId);
                                    setSelectedOrderGroupId(order.OrderGroupId);
                                  }}
                                  checked={selectedOrder === order.OrderId}
                                />
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {order?.OrderNumber}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {order.OrderGroupId}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                $
                                {order?.TotalAmount
                                  ? order?.TotalAmount === 0
                                    ? order?.TotalAmount
                                    : Number(order?.TotalAmount).toFixed(2)
                                  : order.MaxRetailPrice === 0
                                  ? order.MaxRetailPrice
                                  : Number(order.MaxRetailPrice).toFixed(2)}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {typeof order.OrderType === "string"
                                  ? order.OrderType
                                  : order?.OrderType?.map(
                                      (type: string, orderTypeIndex: number) =>
                                        `${type}${
                                          orderTypeIndex <
                                          order.OrderType.length - 1
                                            ? ", "
                                            : ""
                                        }`
                                    )}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {
                                  dayjs(order.ProcessedDate).format(
                                    DATE_FORMAT
                                  ) as string
                                }
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {order.IsPaymentDue.toString()}
                              </TableCell>
                            </TableRow>
                          );
                        }
                      )}
                    </TableBody>
                  ) : loading ? (
                    <TableRow>
                      <Typography className={style.noRecordFoundText}>
                        {LOADING}
                      </Typography>
                    </TableRow>
                  ) : (
                    <TableRow>
                      <Typography className={style.noRecordFoundText}>
                        {NO_RECORD_FOUND}
                      </Typography>
                    </TableRow>
                  )}
                </Table>
                {orderData && orderData?.length > 0 && (
                  <CustomTablePagination
                    dataCount={orderCount as number}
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
                    handleClose={methods?.handleFilterClose}
                    options={filterOptions}
                    filterStateValues={activeFilter}
                    setFilterStateValues={methods.setFilterStateValue}
                    handleFilterClear={methods.handleFilterClear}
                  />
                ) : null}
              </TableContainer>
            </div>
          )}
        {canAddLoyaltyClub && (
          <Button
            className={
              (selectedType?.LoyaltyAttachType === "NT" &&
                selectedType?.Code !== "VC2" &&
                selectedType?.Code !== "VC4") ||
              (selectedType && selectedOrder)
                ? `rightAlignedActionBtn ${style.continueButton}`
                : `rightAlignedActionBtn ${style.continueButtonDisabled}`
            }
            disabled={
              (selectedType?.LoyaltyAttachType === "NT" &&
                selectedType?.Code !== "VC2" &&
                selectedType?.Code !== "VC4") ||
              (selectedType && selectedOrder)
                ? false
                : true
            }
            onClick={handleAddToCart}
          >
            ADD TO CART
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default AddLoyaltyClubModal;
