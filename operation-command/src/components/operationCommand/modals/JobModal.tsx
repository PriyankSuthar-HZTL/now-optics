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
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import {
  GetMasterLookupType,
  JobTransferPost,
} from "@/service/getDataForOperationCommandCenter";
import { MasterLookUpDTO } from "@/types/modal.types";
import { MASTER_LOOKUP_TYPE } from "@/constants/Operation_Process_Filter.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { TRANSFER_JOB_ERROR_CODE } from "@/constants/Operation_ErrorCode.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const JobModal = ({
  handleReload,
  handleOpen,
  handleLoading,
  selectedOrder,
  loading,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: OperationProcessType | null;
  loading: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const [transferReasonData, setTransferReasonData] = React.useState<
    MasterLookUpDTO[]
  >([]);
  const [selectedReasonValue, setSelectedReasonValue] = React.useState("");
  const [remark, setRemark] = React.useState<string>("");
  const [codeError, setCodeError] = React.useState("");

  const getTransferReasonCode = () => {
    handleLoading(true);
    GetMasterLookupType(MASTER_LOOKUP_TYPE.JobTransferReason)
      .then((res) => {
        const data = res?.data?.Result;
        const temp = data.filter(
          (item: MasterLookUpDTO) => item.Code === "CUTOUT"
        );
        setTransferReasonData(temp);
      })
      .catch((err) => {
        showSnackBar(
          err.err.response.data.Error.Message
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
    getTransferReasonCode();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleSave = () => {
    if (selectedReasonValue) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );
      const payload = {
        orderId: Number(selectedOrder?.Id),
        storeId: store ? Number(store?.Id) : 0,
        reasonId: Number(selectedReasonValue),
        remarks: remark,
      };

      JobTransferPost(payload)
        .then((res) => {
          handleReload();
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Job Transfer Successfully",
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
          if (
            err.response.data.Error.Code &&
            (err.response.data.Error.Code ===
              TRANSFER_JOB_ERROR_CODE.FRAME_OUT_OF_STOCK ||
              err.response.data.Error.Code ===
                TRANSFER_JOB_ERROR_CODE.LENS_NOT_FOUND)
          ) {
            handleReload();
            handleOpen();
          }
        })
        .finally(() => {
          handleLoading(false);
        });
    } else {
      setCodeError("Please Select Transfer Reason Code");
    }
  };
  return (
    <div className={style.jobModalMainBox}>
      <Box className={style.jobModalHeaderWrapper}>
        <Box className={style.jobModalHeader}>Transfer Job</Box>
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
      <Box className={style.jobModalWrapper}>
        <Box className={style.jobModalContentWrapper} mt={2}>
          <Box className={style.jobModalTitleWrapper}>
            <Box component="h1" className={style.jobModalTitle}>
              Order Number
            </Box>
          </Box>
        </Box>
        <Box className={style.jobModalContentWrapper}>
          <TextField
            disabled
            type="number"
            variant="outlined"
            className={style.modalTextFiled}
            value={selectedOrder?.OrderNumber}
            InputProps={{
              style: {
                width: "100%",
                height: "40px",
                borderRadius: "10px",
                margin: 0,
                backgroundColor: "var(--primary-border)",
              },
            }}
          />
        </Box>

        <Box mt={2}>
          <Box component="h1" className={style.jobModalTitle} mb={2}>
            Transfer Reason *
          </Box>
        </Box>

        <Box sx={{ width: "100%" }}>
          <Select
            aria-label="Transfer Reason Code"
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
              <p className="dropDownPlaceHolderTxt">
                Select Transfer Reason Code
              </p>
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
            <Box className="errorMessage" ml={1} mt={1}>
              {codeError}
            </Box>
          )}
        </Box>

        <Box className={style.jobModalContentWrapper} mt={2}>
          <Box className={style.jobModalTitleWrapper}>
            <Box component="h1" className={style.jobModalTitle}>
              Remark
            </Box>
          </Box>
        </Box>
        <Box className={style.jobModalContentWrapper}>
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
          disabled={loading}
        >
          Transfer
        </Button>
      </Box>
    </div>
  );
};

export default JobModal;
