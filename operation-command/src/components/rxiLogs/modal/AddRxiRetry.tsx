import { AlertColor, Box, Button } from "@mui/material";
import React, { FunctionComponent } from "react";
import style from "./AddRxiRetry.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { AddNewRXILog } from "@/service/rxilogs.service";
import { RXI_SUCCESS_MESSAGE } from "@/constants/rxiLogs.constants";
import { RXIOrderDTO } from "@/types/rxiLogs.types";
import dayjs from "dayjs";
import { UtcToEstConverter } from "../RXILogsTable";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddRxiRetry = ({
  handleReload,
  handleOpen,
  handleLoading,
  selectedOrder,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: RXIOrderDTO | null;
}) => {
  const { showSnackBar } = useSnackBar();

  const handleAddRXI = () => {
    handleLoading(true);
    AddNewRXILog({
      orderId: Number(selectedOrder?.OrderId),
    })
      .then((res) => {
        showSnackBar(
          res.data?.SuccessMessage
            ? res.data?.SuccessMessage
            : RXI_SUCCESS_MESSAGE.RXI_ADD_NEW_ORDER_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleReload();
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
  };

  return (
    <div className={style.addRxiRetryMainBox}>
      <Box className={style.addRxiRetryHeaderWrapper}>
        <Box className={style.addRxiRetryHeader}>Add RXI Retry</Box>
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
      <Box className={style.addRxiRetryWrapper}>
        <Box className={style.editMountContentWrapper} mt={2}>
          <Box className={style.addRxiRetryTitleWrapper}>
            <Box component="h1" className={style.addRxiRetryTitle} mb={2}>
              Are you sure you want to resend the RXI for below order?
            </Box>
            <Box component="h2" className={style.addRxiRetryData} mb={2}>
              Order Number : {selectedOrder?.OrderNumber}
            </Box>
            <Box component="h2" className={style.addRxiRetryData} mb={2}>
              Order Status : {selectedOrder?.CurrentOrderStatus}
            </Box>
            <Box component="h2" className={style.addRxiRetryData} mb={2}>
              Store Number : {selectedOrder?.CreatedByStoreNumber}
            </Box>
            <Box component="h2" className={style.addRxiRetryData} mb={2}>
              Order Date:{" "}
              {selectedOrder?.ProcessRxidate
                ? dayjs(UtcToEstConverter(selectedOrder.ProcessRxidate)).format(
                    DATE_TIME_FORMAT
                  )
                : "NA"}
            </Box>
          </Box>
        </Box>
      </Box>
      <Box mt={1} className={style.btnWrapper}>
        <Button className={style.noBtn} onClick={handleOpen}>
          No
        </Button>
        <Button className={style.yesBtn} onClick={handleAddRXI}>
          Yes
        </Button>
      </Box>
    </div>
  );
};

export default AddRxiRetry;
