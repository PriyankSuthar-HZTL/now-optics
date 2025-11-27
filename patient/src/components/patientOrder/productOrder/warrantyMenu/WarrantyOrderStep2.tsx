import React, { useState, useEffect } from "react";
import style from "./WarrantyOrder.module.scss";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";

import {
  Button,
  Checkbox,
  FormControlLabel,
  AlertColor,
  RadioGroup,
  Radio,
  TableContainer,
  Grid,
  TableHead,
  Table,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { productSelectionStep2Constants } from "@/constants/exchangeMenu.constants";
import {
  SelectOption,
} from "@/types/exchangeMenu.types";
import SingleSelect from "@/components/common/multiselect/SingleSelect";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import {
  getBarcodeApi,
  getProductTypeApi,
} from "@/service/exchangeMenu.service";
import { FrameTableDTO, warrantyOrderDTO } from "@/types/warrantyOrder.types";
import { FrameSelectionTableHeader } from "@/constants/warranty.constants";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const AddPOFModal = dynamic(() => import("host/AddPOFModal"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const WarrantyOrderStep2 = (props: {
  formData: warrantyOrderDTO;
  setFormData: React.Dispatch<React.SetStateAction<warrantyOrderDTO>>;
  handleNext: () => void;
  type: string;
  warrantyId: number;
  frameSelectTableData: FrameTableDTO[];
  orderDetailsData: any;
  currentStockQuantity: number;
  dcStockQuantity: number;
  setIsPofEdit?: React.Dispatch<React.SetStateAction<boolean>>;
  setIsPsfEdit?: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { showSnackBar } = useSnackBar();
  const [isReload, setIsReload] = useState(false);
  const [isloadingTable, setLoadingTable] = useState<boolean>(false);
  const [getModalOpen, setModalOpen] = useState(false);
  const [isPurchangeOriginalFrameShow, setIsPurchangeOriginalFrameShow] =
    useState<boolean>(true);

  const [tableData, setTableData] = useState<FrameTableDTO[]>([]);
  const [barcodeOptions, setBarcodeOptions] = useState<SelectOption[]>([]);
  const [barcodeSelectData, setBarcodeSelectData] = useState<
    SelectOption | any
  >(props.formData?.productSelectionStep2?.barcode?.valueObject || null);
  const [getBarcodeText, setBarcodeText] = useState<string>("");
  const [getloading, setLoading] = useState<boolean>(false);
  const [productTypeData, setProductTypeData] = useState<SelectOption>();
  const { orderDetailsData } = props;

  useEffect(() => {
    if (
      props.formData.productSelectionStep2?.purchaseOriginalFrame?.value ===
      true
    ) {
      let isFR = false;
      const _lineItem = props.orderDetailsData?.LineItem?.filter(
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
        props.orderDetailsData !== undefined &&
        props.orderDetailsData?.pof === null &&
        isFR
      ) {
        setIsPurchangeOriginalFrameShow(true);
        props.setFormData((prev: any) => {
          return {
            ...prev,
            productSelectionStep2: {
              ...prev.productSelectionStep2,
              purchaseOriginalFrame: {
                value:
                  props.formData.productSelectionStep2?.searchProduct?.value ||
                  props.formData.productSelectionStep2?.addPOF?.valueObject !==
                    null ||
                  props.formData.productSelectionStep2
                    ?.continueWithOriginalFrame?.value
                    ? false
                    : true,
                error: false,
                errorMessage: "",
                valueObject: props.orderDetailsData,
              },
            },
          };
        });
      } else {
        setIsPurchangeOriginalFrameShow(false);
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
                valueObject: null,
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
            },
          };
        });
      }
    } else if (
      props.formData.productSelectionStep2?.continueWithOriginalFrame?.value ===
      true
    ) {
    }
  }, [props.orderDetailsData]);

  useEffect(() => {
    let isFR = false;
    const _lineItem = props.orderDetailsData?.LineItem?.filter(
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
      props.orderDetailsData !== undefined &&
      props.orderDetailsData?.pof === null &&
      isFR
    ) {
    } else {
      getBasicInformationFormData(true, "searchProduct");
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
              valueObject: props.orderDetailsData,
            },
          },
        };
      });
    } else {
      props.setFormData((prev: any) => {
        return {
          ...prev,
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
    props.setFormData((prev: any) => {
      return {
        ...prev,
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
      <div className={style.formRowContainer} style={{ marginTop: "15px" }}>
        <div style={{ width: "20%" }}>
          <FormControlLabel
            className={style.checkBoxLabel}
            style={{ paddingLeft: "20px" }}
            control={
              <Checkbox
                name="searchProduct"
                className={style.checkBox}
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
        </div>
        <div
          className={style.formRowContainer}
          style={{ paddingLeft: "18px", justifyContent: "flex-end" }}
        >
          <RadioGroup
            row
            name="selectedOptions"
            value={props.formData?.productSelectionStep2?.selectedOptions?.value.toString()}
            onChange={(e) => {
              const selectedValue = e.target.value === "true";
              getBasicInformationFormData(selectedValue, "selectedOptions");
            }}
          >
            <FormControlLabel
              control={<Radio />}
              label={`Store Stock (Qty - ${props.currentStockQuantity})`}
              value={true.toString()}
              disabled={props.currentStockQuantity === 0}
              className={style.radioButtonLabel}
            />
            <FormControlLabel
              control={<Radio />}
              label={`Request CDC (Qty - ${props.dcStockQuantity})`}
              value={false.toString()}
              disabled={props.dcStockQuantity === 0}
              className={style.radioButtonLabel}
            />
          </RadioGroup>

          {isPurchangeOriginalFrameShow ? (
            <FormControlLabel
              className={style.checkBoxLabel}
              control={
                <Checkbox
                  name="purchaseOriginalFrame"
                  className={style.checkBox}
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
          ) : null}
          {props.type == "lens" && (
            <>
              <Button
                className={style.secondaryBtn}
                onClick={continueWithOrignalFrame}
              >
                Continue With Original Frame
              </Button>
              <Button
                className={style.addPofBtn}
                style={{ marginLeft: "10px" }}
                onClick={() => {
                  props.setFormData((prev: any) => {
                    return {
                      ...prev,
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
            </>
          )}
        </div>
      </div>
      <div
        className={style.formRowContainer}
        style={{ width: "30%", paddingLeft: "20px" }}
      >
        <div className={style.formFieldContainer}>
          {props.formData?.productSelectionStep2?.searchProduct?.value ? (
            <SingleSelect
              changeHandler={handleChangeSingleselectDropDown}
              list={barcodeOptions as any}
              keyName={"barcode"}
              value={barcodeSelectData as any}
              onChange={setBarcodeText}
              loading={getloading}
              placeHolderText={
                productSelectionStep2Constants.PLACEHOLDER.BARCODE
              }
              err={props?.formData?.productSelectionStep2?.barcode || false}
            />
          ) : null}
        </div>
      </div>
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

export default WarrantyOrderStep2;
