import { CLCalculatorDataDTO } from "@/types/contactLensCalculator.types";
import style from "../ContactLensCalculator.module.scss";
import {
  AlertColor,
  Autocomplete,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getProductDropdownForRebate } from "@/service/contactLensCalculator.service";
import React from "react";

interface ProductCalculatorTableProps {
  rightEyeData: CLCalculatorDataDTO | null;
  leftEyeData: CLCalculatorDataDTO | null;
  setEyeData: React.Dispatch<
    React.SetStateAction<{
      rightEye: CLCalculatorDataDTO | null;
      leftEye: CLCalculatorDataDTO | null;
    }>
  >;
  selectedProduct: {
    rightEyeProduct: {};
    leftEyeProduct: {};
  };
  setSelectedProduct: React.Dispatch<
    React.SetStateAction<{
      rightEyeProduct: {};
      leftEyeProduct: {};
    }>
  >;
  resetEyeData: (eye: string) => void;
}
const ProductCalculatorTable = (props: ProductCalculatorTableProps) => {
  const {
    rightEyeData,
    leftEyeData,
    selectedProduct,
    setSelectedProduct,
    resetEyeData,
  } = props;
  const { showSnackBar } = useSnackBar();
  const [isProductLoading, setIsProductLoading] =
    React.useState<boolean>(false);
  const debounceTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const [productData, setProductData] = React.useState<any[]>([]);
  const [inputValue, setInputValue] = React.useState({
    rightEyeInputValue: rightEyeData?.Product.Description,
    leftEyeInputValue: leftEyeData?.Product.Description,
  });

  const combinedData = [rightEyeData, leftEyeData];

  const getProductData = async (searchText: string) => {
    getProductDropdownForRebate(searchText)
      .then((response) => {
        setIsProductLoading(false);
        setProductData(response.data.Result);
      })
      .catch((err) => {
        setIsProductLoading(false);
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className={`iris_table ${style.tableWrapper}`}>
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              <TableCell className="">
                <span className=""></span>
              </TableCell>
              <TableCell className="tableHeadContent" sx={{ width: "25%" }}>
                <span className={style.tableHeadText}>Product</span>
              </TableCell>
              <TableCell className="tableHeadContent">
                <span className={style.tableHeadText}>
                  Wear <br></br> Schedule
                </span>
              </TableCell>
              <TableCell className="tableHeadContent" colSpan={2}>
                <span className={style.tableHeadText}>Box Price</span>
              </TableCell>
              <TableCell className="tableHeadContent">
                <span className={style.tableHeadText}>
                  Annual <br></br> New Wearer
                </span>
              </TableCell>
              <TableCell className="tableHeadContent">
                <span className={style.tableHeadText}>
                  6 Month <br></br> New Wearer
                </span>
              </TableCell>
              <TableCell className="tableHeadContent">
                <span className={style.tableHeadText}>
                  3 Month <br></br> New Wearer
                </span>
              </TableCell>
              <TableCell className="tableHeadContent">
                <span className={style.tableHeadText}>
                  Annual <br></br> Repurchase
                </span>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {combinedData && (
              <>
                <TableRow key={0}>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    Right Eye
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "25%" }}
                  >
                    <Autocomplete
                      options={productData || []}
                      className={style.autocomplete}
                      getOptionLabel={(option) => option?.Description || ""}
                      noOptionsText="No record found"
                      filterOptions={(options) => options}
                      inputValue={inputValue.rightEyeInputValue as string}
                      value={selectedProduct.rightEyeProduct}
                      onInputChange={(event, newInputValue, reason) => {
                        if (reason !== "reset") {
                          setInputValue({
                            ...inputValue,
                            rightEyeInputValue: newInputValue,
                          });
                        }
                        if (debounceTimeoutRef.current) {
                          clearTimeout(debounceTimeoutRef.current);
                        }
                        if (newInputValue.length >= 3 && reason === "input") {
                          debounceTimeoutRef.current = setTimeout(() => {
                            getProductData(newInputValue);
                          }, DEBOUNCE_TIME);
                        }
                      }}
                      onChange={(event, newValue) => {
                        resetEyeData("rightEye");
                        setSelectedProduct({
                          ...selectedProduct,
                          rightEyeProduct: newValue,
                        });
                        setInputValue({
                          ...inputValue,
                          rightEyeInputValue: newValue?.Description || "",
                        });
                      }}
                      loading={isProductLoading}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="outlined"
                          name="productId"
                          id="productId"
                        />
                      )}
                    />
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {rightEyeData?.WearSchedule}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "100px" }}
                  >
                    <p>
                      {rightEyeData?.BoxPriceSupplies[0].BoxPrice
                        ? `$${rightEyeData?.BoxPriceSupplies[0].BoxPrice}`
                        : rightEyeData
                        ? "-"
                        : ""}
                    </p>
                    {rightEyeData?.BoxPriceSupplies[0].Supply && (
                      <p>{rightEyeData?.BoxPriceSupplies[0].Supply} Pack</p>
                    )}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "100px" }}
                  >
                    <p>
                      {rightEyeData?.BoxPriceSupplies[1]?.BoxPrice
                        ? `$${rightEyeData.BoxPriceSupplies[1].BoxPrice}`
                        : rightEyeData
                        ? "-"
                        : ""}
                    </p>
                    {rightEyeData?.BoxPriceSupplies[1]?.Supply && (
                      <p>{rightEyeData?.BoxPriceSupplies[1]?.Supply} Pack</p>
                    )}
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {rightEyeData?.AnnualNewWearer
                      ? `$${rightEyeData?.AnnualNewWearer}`
                      : leftEyeData?.AnnualNewWearer
                      ? `$${leftEyeData?.AnnualNewWearer}`
                      : ""}
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {rightEyeData?.SixMonthsNewWearer
                      ? `$${rightEyeData?.SixMonthsNewWearer}`
                      : leftEyeData?.SixMonthsNewWearer
                      ? `$${leftEyeData?.SixMonthsNewWearer}`
                      : ""}
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {rightEyeData?.ThreeMonthsNewWearer
                      ? `$${rightEyeData?.ThreeMonthsNewWearer}`
                      : leftEyeData?.ThreeMonthsNewWearer
                      ? `$${leftEyeData?.ThreeMonthsNewWearer}`
                      : ""}
                  </TableCell>
                  <TableCell
                    rowSpan={2}
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {rightEyeData?.AnnualRepurchase
                      ? `$${rightEyeData?.AnnualRepurchase}`
                      : leftEyeData?.AnnualRepurchase
                      ? `$${leftEyeData?.AnnualRepurchase}`
                      : ""}
                  </TableCell>
                </TableRow>
                <TableRow key={1}>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    Left Eye
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "25%" }}
                  >
                    <Autocomplete
                      options={productData || []}
                      className={style.autocomplete}
                      getOptionLabel={(option) => option?.Description || ""}
                      noOptionsText="No record found"
                      filterOptions={(options) => options}
                      inputValue={inputValue.leftEyeInputValue as string}
                      value={selectedProduct.leftEyeProduct}
                      onInputChange={(event, newInputValue, reason) => {
                        if (reason !== "reset") {
                          setInputValue({
                            ...inputValue,
                            leftEyeInputValue: newInputValue,
                          });
                        }
                        if (debounceTimeoutRef.current) {
                          clearTimeout(debounceTimeoutRef.current);
                        }
                        if (newInputValue.length >= 3 && reason === "input") {
                          getProductData(newInputValue);
                        }
                      }}
                      onChange={(event, newValue) => {
                        resetEyeData("leftEye");
                        setSelectedProduct({
                          ...selectedProduct,
                          leftEyeProduct: newValue,
                        });
                        setInputValue({
                          ...inputValue,
                          leftEyeInputValue: newValue?.Description || "",
                        });
                      }}
                      loading={isProductLoading}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="outlined"
                          name="productId"
                          id="productId"
                        />
                      )}
                    />
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                  >
                    {leftEyeData?.WearSchedule}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "100px" }}
                  >
                    <p>
                      {leftEyeData?.BoxPriceSupplies[0].BoxPrice
                        ? `$${leftEyeData?.BoxPriceSupplies[0].BoxPrice}`
                        : leftEyeData
                        ? "-"
                        : ""}
                    </p>
                    {leftEyeData?.BoxPriceSupplies[0].Supply && (
                      <p>{leftEyeData?.BoxPriceSupplies[0].Supply} Pack</p>
                    )}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.tableBodyData}`}
                    sx={{ width: "100px" }}
                  >
                    <p>
                      {leftEyeData?.BoxPriceSupplies[1]?.BoxPrice
                        ? `$${leftEyeData?.BoxPriceSupplies[1]?.BoxPrice}`
                        : leftEyeData
                        ? "-"
                        : ""}
                    </p>
                    {leftEyeData?.BoxPriceSupplies[1]?.Supply && (
                      <p>{leftEyeData?.BoxPriceSupplies[1]?.Supply} Pack</p>
                    )}
                  </TableCell>
                </TableRow>
              </>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ProductCalculatorTable;
