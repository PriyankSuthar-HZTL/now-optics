import {
  Box,
  Button,
  MenuItem,
  TextField,
  TextareaAutosize,
  Select,
  AlertColor,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect } from "react";
import style from "./modal.module.scss";
import {
  AdjustInventoryPost,
  GetAdjustmentReason,
} from "@/service/getDataForOperationCommandCenter";
import {
  AdjustmentReasonDTO,
  LensAndFrameDataDTO,
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  onlyNumberRegex,
} from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AdjustInventory = ({
  handleReload,
  handleOpen,
  handleLoading,
  selectedOrder,
  lensAndFrameData,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: OperationProcessType | null;
  lensAndFrameData: LensAndFrameDataDTO | null;
}) => {
  const { showSnackBar } = useSnackBar();
  const [dropDownData, setDropDownData] = React.useState<AdjustmentReasonDTO[]>(
    []
  );
  const [qty, setQty] = React.useState<number | null>(null);
  const [remark, setRemark] = React.useState<string | null>(null);
  const [selectedValue, setSelectedValue] = React.useState("");
  const [error, setError] = React.useState("");
  const [RemarkError, setRemarkError] = React.useState("");
  const [valueError, setValueError] = React.useState("");

  const [value, setValue] = React.useState("leftLens");
  const [selectedOpcCode, setSelectedOpcCode] = React.useState(
    lensAndFrameData?.LeftOpcCode
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
    if ((event.target as HTMLInputElement).value === "leftLens") {
      setSelectedOpcCode(lensAndFrameData?.LeftOpcCode);
    } else {
      setSelectedOpcCode(lensAndFrameData?.RightOpcCode);
    }
  };

  const getAdjustmentData = () => {
    handleLoading(true);
    GetAdjustmentReason()
      .then((res) => {
        const data = res?.data?.Result;
        setDropDownData(
          data.filter(
            (reason: AdjustmentReasonDTO) =>
              reason.AdjustmentReason.includes("(-)") ||
              reason.AdjustmentReason.includes("(+)")
          )
        );
      })
      .catch((err) => {
        handleReload();
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        handleLoading(false);
      });
  };
  useEffect(() => {
    getAdjustmentData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleSave = () => {
    const isValidQty =
      qty && onlyNumberRegex.test(qty.toString()) && qty.toString().length <= 6;
    const isValidRemark = remark ? remark.length <= 50 : true;
    if (selectedValue && isValidQty && isValidRemark) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );
      const variantId =
        value === "leftLens"
          ? lensAndFrameData?.LeftOpcProductVariantId
          : lensAndFrameData?.RightOpcProductVariantId;
      const payload = {
        storeId: store ? Number(store?.Id) : 0,
        productVariantId: Number(variantId),
        adjustmentReasonId: Number(selectedValue),
        remarks: remark || "",
        quantity: Number(qty),
        orderId: Number(selectedOrder?.Id),
      };

      AdjustInventoryPost(payload)
        .then((res) => {
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Inventory Adjusted Successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          handleOpen();
          handleReload();
        })
        .catch((err) => {
          showSnackBar(
            err.response.data.Error.Message
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          handleLoading(false);
        });
    } else {
      if (!isValidQty) {
        setError("Enter a valid number with a max length of 6");
      } else if (!selectedValue) {
        setValueError("Select a reason");
      } else if (!isValidRemark) {
        showSnackBar(
          "Enter a valid remark with a max length of 50",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    }
  };
  return (
    <div className={style.adjustMountModalMainBox}>
      <Box className={style.adjustModalHeaderWrapper}>
        <Box className={style.adjustModalHeader}>
          Adjust Inventory {selectedOpcCode ? `(${selectedOpcCode})` : null}
        </Box>
        <Button className={style.crossBtn} onClick={handleOpen}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.adjustModalWrapper}>
        <FormControl>
          <Box className={style.adjustContentWrapper} mt={2}>
            <Box className={style.adjustModalTitleWrapper}>
              <Box component="h1" className={style.adjustModalTitle} mt={1}>
                Select OPC Code
              </Box>
            </Box>
          </Box>
          <RadioGroup
            row
            aria-labelledby="demo-row-radio-buttons-group-label"
            name="row-radio-buttons-group"
            value={value}
            onChange={handleChange}
          >
            <FormControlLabel
              value="leftLens"
              control={<Radio />}
              label={`Left OPC Code - ${lensAndFrameData?.LeftOpcCode} `}
              className="radioBtn"
            />
            <FormControlLabel
              value="reftLens"
              control={<Radio />}
              label={`Right OPC Code - ${lensAndFrameData?.RightOpcCode} `}
              className="radioBtn"
            />
          </RadioGroup>
        </FormControl>
        <Box className={style.adjustContentWrapper}>
          <Box className={style.adjustModalTitleWrapper}>
            <Box component="h1" className={style.adjustModalTitle}>
              Adjust Quantity *
            </Box>
          </Box>
        </Box>
        <Box className={style.adjustContentWrapper}>
          <TextField
            type="string"
            variant="outlined"
            className={style.modalTextFiled}
            onChange={(e) => {
              const inputValue = Number(e.target.value);

              if (!isNaN(inputValue)) {
                setQty(inputValue);
                setError("");
                if (inputValue.toString().length > 6) {
                  setError("Enter a valid quantity with a max length of 6");
                }
              } else {
                setError("Enter a valid quantity with a max length of 6");
              }
            }}
            placeholder="123"
            InputProps={{
              style: {
                width: "100%",
                height: "40px",
                borderRadius: "10px",
                margin: 0,
              },
            }}
            helperText={error}
            error={Boolean(error)}
          />
        </Box>
        <Box className={style.adjustContentWrapper} mt={2}>
          <Box className={style.adjustModalTitleWrapper}>
            <Box component="h1" className={style.adjustModalTitle} mb={2}>
              Reason *
            </Box>
          </Box>
        </Box>
        <Box sx={{ width: "100%" }}>
          <Select
            sx={{
              width: "100%",
              height: "40px",
              margin: "0",
              borderRadius: "10px",
            }}
            aria-label="Reason"
            displayEmpty
            onChange={(e) => {
              setSelectedValue(e.target.value);
              setValueError("");
            }}
            value={selectedValue}
            error={Boolean(valueError)}
          >
            <MenuItem value="" disabled selected>
              <p className="dropDownPlaceHolderTxt">Select Reason</p>
            </MenuItem>
            {dropDownData.map((searchTerm, index) => {
              return (
                <MenuItem
                  key={searchTerm.AdjustmentId}
                  value={searchTerm.AdjustmentId}
                >
                  <p className="dropDownOptText">
                    {searchTerm.AdjustmentReason}
                  </p>
                </MenuItem>
              );
            })}
          </Select>
          {valueError && (
            <Box className="errorMessage" ml={2}>
              {valueError}
            </Box>
          )}
        </Box>

        <Box className={style.adjustContentWrapper} mt={2}>
          <Box className={style.adjustModalTitleWrapper}>
            <Box component="h1" className={style.adjustModalTitle}>
              Remark
            </Box>
          </Box>
        </Box>
        <Box className={style.adjustContentWrapper}>
          <TextareaAutosize
            className={style.textArea}
            minRows={5}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Enter Remark"
          />
        </Box>
      </Box>

      <Box mt={6}>
        <Button
          className={`${style.occActionBtn} rightAlignedActionBtn`}
          onClick={handleSave}
        >
          Adjust Inventory
        </Button>
      </Box>
    </div>
  );
};

export default AdjustInventory;
