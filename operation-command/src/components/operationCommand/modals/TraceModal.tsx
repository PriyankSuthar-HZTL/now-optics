import {
  Box,
  Button,
  MenuItem,
  TextField,
  TextareaAutosize,
  Select,
  AlertColor,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect } from "react";
import style from "./modal.module.scss";
import {
  GetMasterLookupType,
  JobTraceMountPost,
} from "@/service/getDataForOperationCommandCenter";
import { MasterLookUpDTO } from "@/types/modal.types";
import {
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import { MASTER_LOOKUP_TYPE } from "@/constants/Operation_Process_Filter.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TraceModal = ({
  handleOpen,
  handleLoading,
  selectedOrder,
  handleReload,
}: {
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: OperationProcessType | null;
  handleReload: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [mountData, setMountData] = React.useState<MasterLookUpDTO[]>([]);
  const [selectedMountValue, setSelectedMountValue] = React.useState("");

  const [transferReasonData, setTransferReasonData] = React.useState<
    MasterLookUpDTO[]
  >([]);
  const [selectedReasonValue, setSelectedReasonValue] = React.useState("");
  const [remark, setRemark] = React.useState<string>("");

  const [mountError, setMountError] = React.useState("");
  const [codeError, setCodeError] = React.useState("");

  const getTransferReasonCode = () => {
    handleLoading(true);
    GetMasterLookupType(MASTER_LOOKUP_TYPE.JobTransferReason)
      .then((res) => {
        const data = res?.data?.Result;
        const temp = data.filter(
          (item: MasterLookUpDTO) => item.Code !== "CUTOUT"
        );
        setTransferReasonData(temp);
      })
      .catch((err) => {
        showSnackBar(
          err.message ? err.message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        handleLoading(false);
      });
  };
  const getMountData = () => {
    handleLoading(true);
    GetMasterLookupType(MASTER_LOOKUP_TYPE.MountType)
      .then((res) => {
        const data = res?.data?.Result;
        setMountData(data);
      })
      .catch((err) => {
        showSnackBar(
          err.message ? err.message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        handleLoading(false);
      });
  };

  const handleSave = () => {
    if (selectedMountValue && selectedReasonValue) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );
      const payload = {
        mountTypeCode: selectedMountValue,
        orderId: Number(selectedOrder?.Id),
        storeId: store ? Number(store?.Id) : 0,
        reasonId: Number(selectedReasonValue),
        remarks: remark,
      };

      JobTraceMountPost(payload)
        .then((res) => {
          handleReload();
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Trace/Mount Updated Successfully",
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
      if (!selectedMountValue) {
        setMountError("Please Select Mount Type");
      } else if (!selectedReasonValue) {
        setCodeError("Please Select Reason Code");
      }
    }
  };
  useEffect(() => {
    getTransferReasonCode();
    getMountData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={style.traceModalMainBox}>
      <Box className={style.traceModalHeaderWrapper}>
        <Box className={style.traceModalHeader}>Transfer Trace/Mount</Box>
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

      <Box className={style.traceModalWrapper}>
        <Box className={style.traceModalContentWrapper} mt={2}>
          <Box className={style.traceModalTitleWrapper}>
            <Box component="h1" className={style.traceModalTitle} mb={1}>
              Mount Type *
            </Box>
          </Box>
        </Box>
        <Box sx={{ width: "100%" }}>
          <Select
            aria-label="Store Lab"
            sx={{
              width: "100%",
              height: "40px",
              margin: "0",
              borderRadius: "10px",
            }}
            error={Boolean(mountError)}
            onChange={(e) => {
              setSelectedMountValue(e.target.value);
              setMountError("");
            }}
            displayEmpty
            value={selectedMountValue}
          >
            <MenuItem value="" disabled>
              <p className="dropDownPlaceHolderTxt">Select Mount Type</p>
            </MenuItem>
            {mountData.map((searchTerm, index) => {
              return (
                <MenuItem key={index} value={searchTerm.Code}>
                  <p className="dropDownOptText">{searchTerm.Description}</p>
                </MenuItem>
              );
            })}
          </Select>
          {mountError && (
            <Box className="errorMessage" ml={2}>
              {mountError}
            </Box>
          )}
        </Box>

        <Box className={style.traceModalContentWrapper} mt={2}>
          <Box className={style.traceModalTitleWrapper}>
            <Box component="h1" className={style.traceModalTitle}>
              Order Number
            </Box>
          </Box>
        </Box>
        <Box className={style.traceModalContentWrapper}>
          <TextField
            disabled
            variant="outlined"
            className={style.modalTextFiled}
            value={selectedOrder?.OrderNumber}
            InputProps={{
              style: {
                width: "100%",
                height: "40px",
                borderRadius: "10px",
                margin: "0",
                backgroundColor: "var(--primary-border)",
              },
            }}
          />
        </Box>

        <Box className={style.traceModalContentWrapper} mt={2}>
          <Box component="h1" className={style.traceModalTitle} mb={1}>
            Transfer Mount Reason Code *
          </Box>
        </Box>
        <Box sx={{ width: "100%" }}>
          <Select
            aria-label="Store Lab"
            sx={{
              width: "100%",
              height: "40px",
              margin: "0",
              borderRadius: "10px",
            }}
            displayEmpty
            onChange={(e) => {
              setSelectedReasonValue(e.target.value);
              setCodeError("");
            }}
            value={selectedReasonValue}
            error={Boolean(codeError)}
          >
            <MenuItem value="" disabled>
              <p className="dropDownPlaceHolderTxt">Select Reason Code</p>
            </MenuItem>
            {transferReasonData.map((searchTerm, index) => {
              return (
                <MenuItem key={searchTerm.Id} value={searchTerm.Id}>
                  <p className="dropDownOptText">{searchTerm.Description}</p>
                </MenuItem>
              );
            })}
          </Select>
          {codeError && (
            <Box className="errorMessage" ml={2}>
              {codeError}
            </Box>
          )}
        </Box>

        <Box className={style.traceModalContentWrapper} mt={2}>
          <Box className={style.traceModalTitleWrapper}>
            <Box component="h1" className={style.traceModalTitle}>
              Remark
            </Box>
          </Box>
        </Box>
        <Box className={style.traceModalContentWrapper}>
          <TextareaAutosize
            className={style.textArea}
            minRows={5}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Enter Remark"
          />
        </Box>
      </Box>

      <Box>
        <Button
          className={`rightAlignedActionBtn ${style.occActionBtn}`}
          onClick={handleSave}
        >
          Transfer
        </Button>
      </Box>
    </div>
  );
};

export default TraceModal;
