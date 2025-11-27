import { AlertColor, Box, Button, TextareaAutosize } from "@mui/material";
import React, { FunctionComponent } from "react";
import style from "./modal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { UpdateStatus } from "@/service/getDataForOperationCommandCenter";
import { SelectedStoreDTO } from "@/types/operationProcess.types";

import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const RemarkModal = ({
  handleReload,
  handleOpen,
  handleMainModalOpen,
  handleLoading,
  id,
  status,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleMainModalOpen: () => void;
  handleLoading: (loading: boolean) => void;
  id: number;
  status: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const [remark, setRemark] = React.useState<string | null>(null);

  const handleSave = () => {
    const isValidRemark = remark ? remark.length <= 50 : true;
    if (isValidRemark) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );
      const payload = {
        storeId: store ? Number(store?.Id) : 0,
        orderId: id,
        status: status,
        remark: remark,
      };

      UpdateStatus(payload)
        .then((res) => {
          handleReload();
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Status Updated Successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          handleOpen();
          handleMainModalOpen();
        })
        .catch((error) => {
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          handleLoading(false);
        });
    } else {
      showSnackBar(
        "Enter a valid remark with a max length of 50",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };
  return (
    <div className={style.remarkModalMainBox}>
      <Box className={style.remarkModalHeaderWrapper}>
        <Box className={style.remarkModalHeader}>Remark</Box>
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
      <Box className={style.editMountModalWrapper}>
        <Box sx={{ width: "100%" }}>
          <Box className={style.adjustContentWrapper}>
            <TextareaAutosize
              className={style.textArea}
              minRows={5}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter Remark"
            />
          </Box>
        </Box>
      </Box>

      <Box mt={1}>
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

export default RemarkModal;
