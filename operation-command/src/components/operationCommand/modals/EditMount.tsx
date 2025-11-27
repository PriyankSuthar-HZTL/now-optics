import { AlertColor, Box, Button, MenuItem, Select } from "@mui/material";
import React, { FunctionComponent, useEffect } from "react";
import style from "./modal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  EditMount,
  GetEditMount,
} from "@/service/getDataForOperationCommandCenter";
import {
  EditMountDTO,
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";

import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const EditMountModal = ({
  handleReload,
  handleOpen,
  handleLoading,
  selectedOrder,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: OperationProcessType | null;
}) => {
  const { showSnackBar } = useSnackBar();
  const [dropDownData, setDropDownData] = React.useState<EditMountDTO[]>([]);
  const [selectedValue, setSelectedValue] = React.useState<number>(
    Number(selectedOrder?.FrameMountId)
  );
  const [error, setError] = React.useState("");
  const [disableSaveBtn, setDisableSaveBtn] = React.useState<boolean>(false);

  const getEditMountData = () => {
    handleLoading(true);
    GetEditMount()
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
    if (Number(selectedValue) === Number(selectedOrder?.FrameMountId)) {
      setDisableSaveBtn(true);
    } else {
      setDisableSaveBtn(false);
    }
  }, [selectedValue]);

  const handleSave = () => {
    if (selectedValue) {
      handleLoading(true);
      const store: SelectedStoreDTO = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );

      const payload = {
        storeId: store.Id,
        orderId: Number(selectedOrder?.Id),
        frameMountId: Number(selectedValue),
      };

      EditMount(payload)
        .then((res) => {
          handleReload();
          showSnackBar(
            res.data?.SuccessMessage
              ? res.data?.SuccessMessage
              : "Mount Updated Successfully",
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
      setError("Please Select Mount");
    }
  };
  useEffect(() => {
    getEditMountData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={style.editMountModalMainBox}>
      <Box className={style.editMountModalHeaderWrapper}>
        <Box className={style.editMountModalHeader}>Edit Mount</Box>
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
        <Box className={style.editMountContentWrapper} mt={2}>
          <Box className={style.editMountModalTitleWrapper}>
            <Box component="h1" className={style.editMountModalTitle} mb={2}>
              Select Edit Mount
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
            displayEmpty
            value={selectedValue.toString() || ""}
            error={Boolean(error)}
            onChange={(e) => {
              setSelectedValue(Number(e.target.value));
              setError("");
            }}
          >
            <MenuItem value="" disabled>
              <p className="dropDownPlaceHolderTxt">Select Mount</p>
            </MenuItem>
            {dropDownData.map((searchTerm) => {
              return (
                <MenuItem key={searchTerm.Id} value={searchTerm.Id}>
                  <p className="dropDownOptText">{searchTerm.Description}</p>
                </MenuItem>
              );
            })}
          </Select>
          {error && (
            <Box className="errorMessage" ml={1} mt={1}>
              {error}
            </Box>
          )}
        </Box>
      </Box>

      <Box mt={1}>
        <Button
          className={
            !disableSaveBtn
              ? `rightAlignedActionBtn ${style.occActionBtn}`
              : `rightAlignedActionBtn ${style.occActionBtn} ${style.cursorNotAllowed}`
          }
          onClick={handleSave}
          disabled={disableSaveBtn}
        >
          Save
        </Button>
      </Box>
    </div>
  );
};

export default EditMountModal;
