import {
  Modal,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import styles from "./StockQuantityModal.module.scss";
import {
  GetQueryParamsType,
  Order,
  stockQuantityDataType,
  stockQuantityModalPropsType,
} from "@/types/ProductDetail.types";
import crossIcon from "../../../../../../../assets/Images/icons/crossIcon.svg";
import Image from "next/image";
import {
  getProximityStoreStockQuantity,
  getSelectedStoreStockQuantity,
} from "@/service/order.service";
import { stockQuantityHeader } from "@/constants/productDetail.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const StockQuantityModal = ({
  isVisible,
  toggle,
  productVariantId,
  productVariantNumber,
  productCode,
  currentStockQuantity,
}: stockQuantityModalPropsType) => {
  const [allStoresData, setAllStoresData] = useState<stockQuantityDataType[]>(
    []
  );
  const [isAllStores, setIsAllStores] = useState<boolean>(false);
  const [currentStore, setCurrentStore] = useState<{
    name: string;
    id: string;
    storeNumber: string;
  }>({ name: "", id: "", storeNumber: "" });
  const [storeCount, setStoreCount] = React.useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [filters, setFilter] = React.useState("");
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(stockQuantityHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    getListdata();
  }, [page, rowsPerPage, order, filters, isAllStores]);

  useEffect(() => {
    const currentStore = localStorage.getItem("selectedStore");
    if (currentStore) {
      const store = JSON.parse(currentStore);
      setCurrentStore({
        name: "",
        id: store.Id,
        storeNumber: store.StoreNumber,
      });
    }
  }, []);

  const getListdata = () => {
    const selectedStore = localStorage.getItem("selectedStore");

    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
      sortDescending: order === "desc",
    };

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    if (selectedStore) {
      const storeId = JSON.parse(selectedStore).Id;

      if (isAllStores) {
        getSelectedStoreStockQuantity(productVariantId, storeId, params)
          .then((res) => {
            const data = res?.data?.Result;
            setAllStoresData(data?.Results);
            setPage(data?.CurrentPage - 1);
            setStoreCount(data?.RowCount);
          })
          .catch((err) => {
            setAllStoresData([]);
            setPage(0);
            setStoreCount(0);
            const message =
              err && err.response?.data?.Error?.Message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
            showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          });
      } else {
        getProximityStoreStockQuantity(productVariantId, storeId, params)
          .then((res) => {
            const data = res?.data?.Result;
            setAllStoresData(data?.Results);
            setPage(data?.CurrentPage - 1);
            setStoreCount(data?.RowCount);
          })
          .catch((err) => {
            setAllStoresData([]);
            setPage(0);
            setStoreCount(0);
            const message =
              err && err.response?.data?.Error?.Message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
            showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          });
      }
    }
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <Modal
      open={isVisible}
      onClose={toggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-testid="stock-quantity-modal"
    >
      <div className={styles.stockQuantityModalContainer}>
        <Image
          src={crossIcon}
          alt="cross-icon"
          height={16}
          width={16}
          className={styles.crossIcon}
          onClick={toggle}
        />

        {/* TODO: Update current store data while Integrating API   */}
        <div className={styles.topCard}>
          <div>
            <span className={styles.topCardHeadings}>Product info</span>
            <span>{`${productCode} | SKU ${productVariantNumber}`}</span>
          </div>
          <div>
            <span className={styles.topCardHeadings}>Store</span>
            <span>{currentStore.storeNumber}</span>
          </div>
          {Number(currentStockQuantity) > 0 && (
            <div>
              <span className={styles.topCardHeadings}>Stock Quantity</span>
              <span>{currentStockQuantity}</span>
            </div>
          )}
        </div>

        <div className={styles.headingAndSwitch}>
          <span className={styles.heading}>Stock Count View</span>
          <div className={styles.switchContainer}>
            <span>Proximity Stores</span>
            <Switch
              checked={isAllStores}
              onChange={(e) => setIsAllStores(e.target.checked)}
            />
            <span>All Stores</span>
          </div>
        </div>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table aria-label="">
              <TableHead>
                <TableRow>
                  {stockQuantityHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            className="tableHeadIcons"
                            data-testid={`sort-click-${header.id}`}
                            onClick={(e) => handleRequestSort(e, header.id)}
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={orderBy === header.id ? order : "asc"}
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
                            onClick={(e) =>
                              methods?.handleFilterClick(e, header, index)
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
                {allStoresData?.map(
                  (stockQuantity: stockQuantityDataType, index: number) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {stockQuantity.StoreNumber}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {stockQuantity.StoreLocation}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {stockQuantity.StoreQuantity}
                        </TableCell>
                      </TableRow>
                    );
                  }
                )}
                {allStoresData?.length === 0 && (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6} className={styles.loadingScreenText}>
                      No record found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          {allStoresData.length > 0 && (
            <CustomTablePagination
              dataCount={storeCount}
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
        </div>
      </div>
    </Modal>
  );
};

export default StockQuantityModal;
