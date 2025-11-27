import {
  DamageLensPost,
  GetMasterLookupType,
} from "@/service/getDataForOperationCommandCenter";
import {
  DropDownActionDTO,
  LensAndFrameDataDTO,
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextareaAutosize,
} from "@mui/material";
import React, { FunctionComponent, useEffect } from "react";
import style from "./modal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { MASTER_LOOKUP_TYPE } from "@/constants/Operation_Process_Filter.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SKUDamageLens = ({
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
  const [remark, setRemark] = React.useState("");
  const [selectedValue, setSelectedValue] = React.useState("Lens");
  const [dropDownData, setDropDownData] = React.useState<DropDownActionDTO[]>(
    []
  );
  const [selectedDamageValue, setSelectedDamageValue] = React.useState("");

  const [isLeftLensScanned, setIsLeftLensScanned] = React.useState(false);
  const [isRightLensScanned, setIsRightLensScanned] = React.useState(false);
  const getAdjustmentData = () => {
    handleLoading(true);
    GetMasterLookupType(MASTER_LOOKUP_TYPE.LensBreakageReason)
      .then((res) => {
        const data = res?.data?.Result;

        setDropDownData(data);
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
  };
  useEffect(() => {
    getAdjustmentData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };
  const handleSave = () => {
    const isValidInput =
      selectedDamageValue && (isLeftLensScanned || isRightLensScanned);
    const isValidRemark = remark ? remark.length <= 50 : true;
    const isValidLens = isValidInput && isValidRemark;
    const isValidFrame = isValidRemark && selectedValue === "Frame";
    if (isValidLens || isValidFrame) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );

      const payload = {
        storeId: store ? Number(store?.Id) : 0,
        productTypeCode: selectedValue === "Lens" ? "SL" : "FR",
        orderId: Number(selectedOrder?.Id),
        breakageReasonId: selectedDamageValue
          ? Number(selectedDamageValue)
          : null,
        remarks: remark,
        isLeftLensBroken: isLeftLensScanned,
        isRightLensBroken: isRightLensScanned,
      };

      DamageLensPost(payload)
        .then((res) => {
          handleReload();
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Damage Lens Data Updated Successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          handleOpen();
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
      if (!isValidInput && selectedValue === "Lens") {
        showSnackBar(
          "Please select reason and scan atleast one lens",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (!isValidRemark) {
        showSnackBar(
          "Enter a valid remark with a max length of 50",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    }
  };

  const lensValue = lensAndFrameData?.SpectacleLensDetails
    ? `${lensAndFrameData?.SpectacleLensDetails?.LensType}(${
        lensAndFrameData?.SpectacleLensDetails?.ItemNumber
      })/${lensAndFrameData?.SpectacleLensDetails?.LensMaterial}${
        lensAndFrameData?.SpectacleLensDetails?.IsFinishedLens ? "Finished" : ""
      }`
    : "";
  const frameValue = lensAndFrameData?.FrameDetails
    ? `${lensAndFrameData?.FrameDetails?.VariantNumber}(${
        lensAndFrameData?.FrameDetails?.ItemNumber
      })/${lensAndFrameData?.FrameDetails?.FrameCategory}/${
        lensAndFrameData?.FrameDetails?.FrameMaterial
      }${
        lensAndFrameData?.FrameDetails?.Color
          ? `/${lensAndFrameData?.FrameDetails?.Color}`
          : ""
      }`
    : "";

  return (
    <div className={style.damageLensModalMainBox}>
      <Box className={style.damageModalHeaderWrapper}>
        <Box className={style.damageModalHeader}>
          Damage {selectedValue === "Lens" ? "Lens" : "Frame"}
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
      <Box className={style.damageModalContainer}>
        <Box className={style.damageContentWrapper}>
          <Box className={style.damageModalTitleWrapper}>
            <Box component="h1" className={style.damageModalTitle}>
              Order Number
            </Box>
          </Box>
          <Box className={style.damageModalDetailsWrapper}>
            <Box component="h1" className={style.damageModalDetails}>
              {selectedOrder?.OrderNumber}
            </Box>
          </Box>
        </Box>
        <Box className={style.damageContentWrapper}>
          <Box className={style.damageModalTitleWrapper}>
            <Box component="h1" className={style.damageModalTitle}>
              Damaged
            </Box>
          </Box>
          <Box className={style.damageModalDetailsWrapper}></Box>
        </Box>

        <Box>
          <FormControl>
            <RadioGroup row value={selectedValue} onChange={handleChange}>
              <FormControlLabel
                value="Lens"
                control={<Radio />}
                label="Lens"
                className={style.damageModalDetails}
              />
              {lensAndFrameData?.FrameDetails ? (
                <FormControlLabel
                  value="Frame"
                  control={<Radio />}
                  label="Frame"
                  className={style.damageModalDetails}
                />
              ) : null}
            </RadioGroup>
          </FormControl>
        </Box>
        {selectedValue === "Lens" ? (
          <Box className={style.damageContentWrapper}>
            <Box className={style.damageModalTitleWrapper}>
              <Box component="h1" className={style.damageModalTitle}>
                Lens
              </Box>
            </Box>
            <Box className={style.damageModalDetailsWrapper}>
              <Box>{lensValue}</Box>
            </Box>
          </Box>
        ) : null}
        {selectedValue === "Frame" ? (
          <Box className={style.damageContentWrapper}>
            <Box className={style.damageModalTitleWrapper}>
              <Box component="h1" className={style.damageModalTitle}>
                Frame
              </Box>
            </Box>
            <Box className={style.damageModalDetailsWrapper}>
              <Box className={style.damageModalDetailsWrapper}>
                <Box>{frameValue}</Box>
              </Box>
            </Box>
          </Box>
        ) : null}
        {selectedValue === "Lens" ? (
          <Box className={style.damageContentWrapper}>
            <Box className={style.damageModalTitleWrapper}>
              <Box component="h1" className={style.damageModalTitle}>
                Right OPC Code
              </Box>
            </Box>
            <Box className={style.damageModalDetailsWrapper}>
              <FormGroup
                row
                sx={{ margin: 0 }}
                className={style.damageModalDetails}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isRightLensScanned}
                      onChange={(e) => {
                        setIsRightLensScanned(e.target.checked);
                        if (
                          lensAndFrameData?.LeftOpcOrderLineItemId ===
                          lensAndFrameData?.RightOpcOrderLineItemId
                        ) {
                          setIsLeftLensScanned(e.target.checked);
                        }
                      }}
                    />
                  }
                  labelPlacement="start"
                  label={`${lensAndFrameData?.RightOpcCode || ""} (${Number(
                    lensAndFrameData?.RightLensQuantity || 0
                  )})`}
                />
              </FormGroup>
            </Box>
          </Box>
        ) : null}
        {selectedValue === "Lens" ? (
          <Box className={style.damageContentWrapper}>
            <Box className={style.damageModalTitleWrapper}>
              <Box component="h1" className={style.damageModalTitle}>
                Left OPC Code
              </Box>
            </Box>
            <Box className={style.damageModalDetailsWrapper}>
              <FormGroup
                row
                sx={{ margin: 0 }}
                className={style.damageModalDetails}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isLeftLensScanned}
                      onChange={(e) => {
                        setIsLeftLensScanned(e.target.checked);
                        if (
                          lensAndFrameData?.LeftOpcOrderLineItemId ===
                          lensAndFrameData?.RightOpcOrderLineItemId
                        ) {
                          setIsRightLensScanned(e.target.checked);
                        }
                      }}
                    />
                  }
                  labelPlacement="start"
                  label={`${lensAndFrameData?.LeftOpcCode || ""} (${Number(
                    lensAndFrameData?.LeftLensQuantity || 0
                  )})`}
                />
              </FormGroup>
            </Box>
          </Box>
        ) : null}
        {selectedValue === "Lens" ? (
          <Box className={style.damageContentWrapper} mt={2}>
            <Box className={style.damageModalTitleWrapper}>
              <Box component="h1" className={style.damageModalTitle} mb={2}>
                Reason *
              </Box>
            </Box>
          </Box>
        ) : null}
        {selectedValue === "Lens" ? (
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
                setSelectedDamageValue(e.target.value);
              }}
              value={selectedDamageValue}
            >
              <MenuItem value="" disabled selected>
                <p className="dropDownPlaceHolderTxt">Select Reason</p>
              </MenuItem>
              {dropDownData.map((searchTerm, index) => {
                return (
                  <MenuItem key={searchTerm.Id} value={searchTerm.Id}>
                    <p className="dropDownOptText">{searchTerm.Description}</p>
                  </MenuItem>
                );
              })}
            </Select>
          </Box>
        ) : null}
        <Box className={style.damageContentWrapper}>
          <Box className={style.damageModalTitleWrapper}>
            <Box component="h1" className={style.damageModalTitle}>
              Remark
            </Box>
          </Box>
        </Box>
        <Box className={style.damageContentWrapper}>
          <TextareaAutosize
            className={style.textArea}
            minRows={5}
            style={{ width: "100%" }}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Enter Remark"
          />
        </Box>
      </Box>

      <Box>
        <Button
          className={`${style.occActionBtn} rightAlignedActionBtn`}
          onClick={handleSave}
        >
          Save
        </Button>
      </Box>
    </div>
  );
};

export default SKUDamageLens;
