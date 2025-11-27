import React, { useState, useEffect } from "react";
import style from "./RemakeExchange.module.scss";
import dynamic from "next/dynamic";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";

import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  AlertColor,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import {
  FrameSelectionTableHeader,
  RemakeExchangeStep2TableHeader,
  productSelectionStep2Constants,
} from "@/constants/exchangeMenu.constants";
import {
  FrameTableDTO,
  RemakeExchangeStep2TableDataResultDTO,
  SelectOption,
  remakeExchangeDTO,
} from "@/types/exchangeMenu.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import SingleSelect from "@/components/common/multiselect/SingleSelect";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import {
  getBarcodeApi,
  getProductTypeApi,
} from "@/service/exchangeMenu.service";
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const AddPOFModal = dynamic(() => import("host/AddPOFModal"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const ProductSelectionStep2 = (props: {
  formData: remakeExchangeDTO;
  setFormData: React.Dispatch<React.SetStateAction<remakeExchangeDTO>>;
  handleNext: () => void;
  frameSelectTableData: FrameTableDTO[];
  remakeExchangeData: any;
  setIsPofEdit?: React.Dispatch<React.SetStateAction<boolean>>;
  setIsPsfEdit?: React.Dispatch<React.SetStateAction<boolean>>;
  setIsContinueWithOriginalFrame?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}) => {
  const {
    remakeExchangeData,
    setIsPofEdit,
    setIsPsfEdit,
    setIsContinueWithOriginalFrame,
  } = props;
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [orderBy, setOrderBy] = React.useState<string | null>("Code");
  const [order, setOrder] = React.useState<Order>("desc");
  const [getModalOpen, setModalOpen] = useState(false);
  const [isloadingTable, setLoadingTable] = useState<boolean>(false);
  const [dataRowCount, setDataDataRowCount] = useState<number>(0);
  const [tableData, setTableData] = useState<FrameTableDTO[]>([]);

  const [barcodeOptions, setBarcodeOptions] = useState<SelectOption[]>([]);
  const [barcodeSelectData, setBarcodeSelectData] = useState<
    SelectOption | any
  >(props.formData?.productSelectionStep2?.barcode?.valueObject || null);
  const [getBarcodeText, setBarcodeText] = useState<string>("");
  const [getloading, setLoading] = useState<boolean>(false);
  const [productTypeData, setProductTypeData] = useState<SelectOption>();
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(RemakeExchangeStep2TableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [isPurchangeOriginalFrameShow, setIsPurchangeOriginalFrameShow] =
    useState<boolean>(true);
  const handleSort = (
    fieldKey: keyof RemakeExchangeStep2TableDataResultDTO
  ) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  useEffect(() => {
    let isFR = false;
    const _lineItem = props.remakeExchangeData?.LineItem?.filter(
      (item: any) => item.ProductTypeCode === "FR"
    );
    if (_lineItem?.length > 0) {
      if (_lineItem[0].ProductTypeCode === "FR") {
        isFR = true;
      } else {
        isFR = false;
      }
    }

    if (
      props.remakeExchangeData !== undefined &&
      props.remakeExchangeData?.pof === null &&
      isFR
    ) {
      setIsPurchangeOriginalFrameShow(true);
    } else {
      setIsPurchangeOriginalFrameShow(false);
    }
  }, []);

  useEffect(() => {
    setTableData(props?.frameSelectTableData);
  }, [props.frameSelectTableData]);

  useEffect(() => setLoadingTable(true), [tableData]);

  useEffect(() => {
    if (getBarcodeText.length >= 3) {
      setLoading(true);
      getBarcodeApi(getBarcodeText, productTypeData?.Id?.toString() || "0")
        .then((res) => {
          setBarcodeOptions(res.data.Result.Data);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getBarcodeText]);
  useEffect(() => {
    getProductTypeApi()
      .then((res) => {
        res.data.Result.map((item: SelectOption) =>
          item.Code === "FR" ? setProductTypeData(item) : null
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, []);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const headers = () => {
    return FrameSelectionTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      }
    });
  };
  const getBasicInformationFormData = (
    value: string | number | boolean,
    key: string = ""
  ) => {
    if (key === "searchProduct") {
      props.setFormData((prev: any) => {
        return {
          ...prev,
          remakeExchangeTypeStep1: {
            ...prev.remakeExchangeTypeStep1,
          },
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            purchaseOriginalFrame: {
              value: false,
              error: false,
              errorMessage: "",
            },
            continueWithOriginalFrame: {
              value: false,
              error: false,
              errorMessage: "",
            },
            barcode: {
              value: null,
              error: false,
              errorMessage: "",
            },
            addPOF: {
              value: null,
              error: false,
              errorMessage: "",
              valueObject: null,
              isSearchPOF: false,
            },
            [key]: {
              value: value,
              error: false,
              errorMessage: "",
            },
          },
        };
      });
    } else if (key === "purchaseOriginalFrame") {
      props.setFormData((prev: any) => {
        return {
          ...prev,
          remakeExchangeTypeStep1: {
            ...prev.remakeExchangeTypeStep1,
          },
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            searchProduct: {
              value: false,
              error: false,
              errorMessage: "",
            },
            continueWithOriginalFrame: {
              value: false,
              error: false,
              errorMessage: "",
            },
            barcode: {
              value: null,
              error: false,
              errorMessage: "",
            },
            addPOF: {
              value: null,
              error: false,
              errorMessage: "",
              valueObject: null,
              isSearchPOF: false,
            },
            [key]: {
              value: value,
              error: false,
              errorMessage: "",
              valueObject: props.remakeExchangeData,
            },
          },
        };
      });
    } else {
      props.setFormData((prev: any) => {
        return {
          ...prev,
          remakeExchangeTypeStep1: {
            ...prev.remakeExchangeTypeStep1,
          },
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            [key]: {
              value: value,
              error: false,
              errorMessage: "",
            },
          },
        };
      });
    }
  };
  const handleChangeSingleselectDropDown = (
    newValue: SelectOption,
    keyName: string
  ) => {
    switch (keyName) {
      case "barcode":
        setBarcodeSelectData(newValue);
        props.setFormData((prev: any) => {
          return {
            ...prev,
            remakeExchangeTypeStep1: {
              ...prev.remakeExchangeTypeStep1,
            },
            productSelectionStep2: {
              ...prev.productSelectionStep2,
              barcode: {
                value: newValue?.Id || null,
                error: false,
                errorMessage: "",
                valueObject: newValue,
              },
              addPOF: {
                value: null,
                error: false,
                errorMessage: "",
                valueObject: null,
                isSearchPOF: false,
              },
            },
          };
        });
        break;
    }
  };
  const continueWithOrignalFrame = () => {
    setIsContinueWithOriginalFrame && setIsContinueWithOriginalFrame(true);
    let isContinueWithOriginalFrame = true;

    if (
      isContinueWithOriginalFrame == true &&
      (remakeExchangeData?.pof == null ||
        remakeExchangeData?.pof?.ProductVariantId > 0)
    ) {
      setIsPsfEdit && setIsPsfEdit(true);
    } else if (
      isContinueWithOriginalFrame == true &&
      remakeExchangeData?.pof != null
    ) {
      setIsPofEdit && setIsPofEdit(true);
    } else {
      if (
        remakeExchangeData?.pof &&
        remakeExchangeData?.pof.ProductVariantId === null
      ) {
        setIsPofEdit && setIsPofEdit(true);
      }
      if (
        remakeExchangeData?.pof &&
        remakeExchangeData?.pof.ProductVariantId !== null
      ) {
        setIsPsfEdit && setIsPsfEdit(true);
      }
    }
    props.setFormData((prev: any) => {
      return {
        ...prev,
        remakeExchangeTypeStep1: {
          ...prev.remakeExchangeTypeStep1,
        },
        productSelectionStep2: {
          ...prev.productSelectionStep2,
          barcode: {
            value: null,
            error: false,
            errorMessage: "",
          },
          searchProduct: {
            value: false,
            error: false,
            errorMessage: "",
          },
          purchaseOriginalFrame: {
            value: false,
            error: false,
            errorMessage: "",
          },
          continueWithOriginalFrame: {
            value: true,
            error: false,
            errorMessage: "",
          },
          addPOF: {
            value: null,
            error: false,
            errorMessage: "",
            valueObject: null,
            isSearchPOF: false,
          },
        },
      };
    });
    props.handleNext();
  };

  return (
    <>
      <Grid item xs={12} md={3}>
        <Box className={style.checkBoxContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="searchProduct"
                className={style.checkBox}
                data-testid="searchProduct-checkbox"
                size="small"
                onChange={(e) =>
                  getBasicInformationFormData(e.target.checked, "searchProduct")
                }
                checked={
                  props.formData?.productSelectionStep2?.searchProduct?.value ||
                  false
                }
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Search Product</span>
            }
          />
        </Box>
      </Grid>
      <Grid item xs={12} md={3}>
        {isPurchangeOriginalFrameShow ? (
          <Box className={style.checkBoxContainer}>
            <FormControlLabel
              className={style.checkBoxLabel}
              control={
                <Checkbox
                  name="purchaseOriginalFrame"
                  className={style.checkBox}
                  data-testid="islocked-checkbox"
                  size="small"
                  onChange={(e) =>
                    getBasicInformationFormData(
                      e.target.checked,
                      "purchaseOriginalFrame"
                    )
                  }
                  checked={
                    props.formData?.productSelectionStep2?.purchaseOriginalFrame
                      ?.value || false
                  }
                />
              }
              label={
                <span className={style.checkBoxLabelText}>
                  Purchase Original Frame
                </span>
              }
            />
          </Box>
        ) : null}
      </Grid>
      <Grid item xs={12} md={3} className={style.centerAlignment}>
        <Button
          className={style.secondaryBtn}
          onClick={continueWithOrignalFrame}
        >
          Continue with Original Frame
        </Button>
      </Grid>
      <Grid item xs={12} md={2} className={style.centerAlignment}>
        <Button
          className={style.addBtn}
          onClick={() => {
            props.setFormData((prev: any) => {
              return {
                ...prev,
                remakeExchangeTypeStep1: {
                  ...prev.remakeExchangeTypeStep1,
                },
                productSelectionStep2: {
                  ...prev.productSelectionStep2,
                  barcode: {
                    value: null,
                    error: false,
                    errorMessage: "",
                  },
                  searchProduct: {
                    value: false,
                    error: false,
                    errorMessage: "",
                  },
                  purchaseOriginalFrame: {
                    value: false,
                    error: false,
                    errorMessage: "",
                  },
                  continueWithOriginalFrame: {
                    value: false,
                    error: false,
                    errorMessage: "",
                  },
                },
              };
            });
            setModalOpen(true);
          }}
        >
          Add POF
        </Button>
        <PrimaryModal
          modalOpen={getModalOpen}
          setModalOpen={setModalOpen}
          modalInner={
            <AddPOFModal
              setModalOpen={setModalOpen}
              setIsReload={setIsReload}
              isReload={isReload}
              formData={props.formData}
              setFormData={props.setFormData}
              handleNext={props.handleNext}
            />
          }
          cstmStyle={"addNewUserModalWrapper"}
        />
      </Grid>
      {props.formData?.productSelectionStep2?.searchProduct?.value ? (
        <Grid item xs={12} md={4}>
          <Box>
            <SingleSelect
              data-testid="barcode-test-id"
              changeHandler={handleChangeSingleselectDropDown}
              list={barcodeOptions}
              keyName={"barcode"}
              value={barcodeSelectData as any}
              onChange={setBarcodeText}
              loading={getloading}
              placeHolderText={
                productSelectionStep2Constants.PLACEHOLDER.BARCODE
              }
              err={props?.formData?.productSelectionStep2?.barcode || false}
            />
          </Box>
        </Grid>
      ) : null}

      {(props.formData?.productSelectionStep2?.barcode?.valueObject?.Id !==
        undefined &&
        props.formData?.productSelectionStep2?.barcode?.valueObject?.Id !==
          null &&
        props.formData?.productSelectionStep2?.addPOF?.valueObject == null) ||
      (props.formData.productSelectionStep2?.purchaseOriginalFrame
        ?.valueObject !== undefined &&
        isPurchangeOriginalFrameShow &&
        props.formData?.productSelectionStep2?.addPOF?.valueObject == null) ? (
        <Grid item xs={12} md={12}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">{header.name}</span>
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.length > 0 && isloadingTable ? (
                    tableData?.map((row: FrameTableDTO, index: number) => {
                      return (
                        <TableRow
                          key={index}
                          data-testid="user-setup-user-table-rows"
                        >
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-first-name`}
                          >
                            {row.ProductName}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-last-name`}
                          >
                            {row.ListPrice !== row.Price ? (
                              <span>
                                <del>${row.ListPrice}</del>{" "}
                                <span>${row.Price}</span>
                              </span>
                            ) : row.ListPrice === row.Price ? (
                              "$" + row.Price
                            ) : (
                              "$0.00"
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={2}>
                        {isloadingTable ? "No Record Found" : "Loading..."}
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        </Grid>
      ) : null}
    </>
  );
};

export default ProductSelectionStep2;
