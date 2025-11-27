import {
  ChangeStatus,
  GetAllowedStatus,
} from "@/service/getDataForOperationCommandCenter";
import { GetUserStoreDetails } from "@/service/virtualOptician.service";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { StatusUpdateModalDTO } from "@/types/modal.types";
import {
  DropDownActionDTO,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  TextareaAutosize,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import ImageCaptureModal from "./ImageCaptureModal";
import style from "./modal.module.scss";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const StatusModal = ({
  handleOpen,
  handleLoading,
  selectedOrder,
  handleHistory,
  handleReload,
  handleShowMsg,
}: StatusUpdateModalDTO) => {
  const isCDC: boolean = Boolean(Number(localStorage.getItem("isCDCUser")));
  const [selectedValue, setSelectedValue] = React.useState(
    selectedOrder?.CurrentOrderStatusCodeId?.toString() || ""
  );
  const [remark, setRemark] = React.useState(
    selectedOrder?.CurrentOrderStatusRemark || ""
  );
  const [imageCaptureModalOpen, setImageCaptureModalOpen] = useState(false);
  const [options, setOptions] = React.useState<DropDownActionDTO[]>([]);
  const [error, setError] = React.useState(false);
  const [captureImage, setCaptureImage] = React.useState<string[] | null>(null);

  const [isSave] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.STATUS_MODAL,
    })
  ) as boolean[];

  const getDropDownAction = () => {
    handleLoading(true);
    GetAllowedStatus(selectedOrder?.Id.toString() || "")
      .then((res) => {
        const data = res?.data?.Result;
        const isExist = data.some(
          (obj: { Id: number }) =>
            obj.Id === selectedOrder?.CurrentOrderStatusCodeId
        );
        if (!isExist) {
          data.push({
            Id: Number(selectedOrder?.CurrentOrderStatusCodeId),
            Code: selectedOrder?.StatusCode || "",
            Description: selectedOrder?.StatusName || "",
          });
        }
        setOptions(data);
      })
      .catch((err) => {
        const msg =
          err.response.data.Error.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        handleShowMsg(msg, true);
      })
      .finally(() => {
        handleLoading(false);
      });
  };
  const handleSave = () => {
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );

    const dispensedCode = options.find(
      (option) => option.Id === Number(selectedValue)
    )?.Code;

    const handleStatusChange = (id?: string[]) => {
      let payload: any = {
        storeId: store ? Number(store?.Id) : 0,
        orderId: Number(selectedOrder?.Id),
        orderStatusId: Number(selectedValue),
        remark: remark,
      };

      if (id) {
        payload["PaperCaptureId"] = id;
      }

      handleLoading(true);

      ChangeStatus(payload)
        .then((res) => {
          const msg =
            res?.data?.SuccessMessage || "Order Status Updated Successfully";
          handleShowMsg(msg, false);
          handleReload();
          handleOpen();
        })
        .catch((err) => {
          const msg =
            err.response.data.Error.Message ||
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          handleShowMsg(msg, true);
        })
        .finally(() => {
          handleLoading(false);
        });
    };

    if (selectedValue) {
      if (
        dispensedCode === "DI" &&
        selectedOrder &&
        selectedOrder?.OrderTypeCode === "SP" &&
        store.IsVODispenseCamEnabled
      ) {
        if (captureImage !== null && captureImage.length > 0) {
          handleStatusChange(captureImage);
        } else {
          handleStatusChange();
        }
      } else {
        if (selectedValue) {
          handleStatusChange();
        } else {
          handleShowMsg("Please Select Order Status", true);
          setError(true);
        }
      }
    } else {
      handleOpen();
    }
  };

  useEffect(() => {
    getDropDownAction();
  }, []);

  const handleImageCaptureModalOpen = () => {
    const dispenceCode = options.find(
      (option) => option.Id === Number(selectedValue)
    )?.Code;
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );
    if (
      store?.StoreNumber &&
      dispenceCode === "DI" &&
      selectedOrder &&
      selectedOrder.OrderTypeCode === "SP"
    ) {
      handleLoading(true);
      GetUserStoreDetails(store.StoreNumber)
        .then(({ data }) => {
          const storeDteails = data.Result;
          store.IsVODispenseCamEnabled = storeDteails?.IsVODispenseCamEnabled;
          localStorage.setItem("selectedStore", JSON.stringify(store));
          if (storeDteails?.IsVODispenseCamEnabled) {
            setImageCaptureModalOpen(true);
          }
          handleLoading(false);
        })
        .catch((err) => {
          const msg = err.response
            ? err.response.data.Error.Description
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          handleShowMsg(msg, true);
          handleLoading(false);
        });
    }
  };

  useEffect(() => {
    handleImageCaptureModalOpen();
  }, [selectedValue]);

  return (
    <>
      <div className={style.statusModalMainBox}>
        <Box className={style.statusModalHeaderWrapper}>
          <Box className={style.statusModalHeader}>Change Order Status</Box>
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
        <Box className={style.statusModalWrapper}>
          <Box className={style.statusContentWrapper} mt={2}>
            <Box className={style.statusModalTitleWrapper}>
              <Box component="h1" className={style.statusModalTitle} mb={2}>
                Order Status*
              </Box>
            </Box>
          </Box>
          <Box sx={{ width: "100%" }}>
            <Select
              aria-label="Mount Type"
              sx={{
                width: "100%",
                height: "40px",
                margin: "0",
                borderRadius: "10px",
              }}
              displayEmpty
              value={selectedValue}
              onChange={(e) => {
                setSelectedValue(e.target.value);
                setError(false);
                if (
                  Number(e.target.value) !==
                  Number(selectedOrder?.CurrentOrderStatusCodeId)
                ) {
                  setRemark("");
                } else {
                  setRemark(selectedOrder?.CurrentOrderStatusRemark || "");
                }
              }}
              error={error}
            >
              <MenuItem value="" disabled>
                <p className="dropDownPlaceHolderTxt">Select Order Status</p>
              </MenuItem>
              {options.map((searchTerm, index) => {
                return (
                  <MenuItem key={searchTerm.Id} value={searchTerm.Id}>
                    <p className="dropDownOptText">{searchTerm.Description}</p>
                  </MenuItem>
                );
              })}
            </Select>
          </Box>

          <Box className={style.statusContentWrapper} mt={2}>
            <Box className={style.statusModalTitleWrapper}>
              <Box component="h1" className={style.statusModalTitle}>
                Order Number
              </Box>
            </Box>
          </Box>
          <Box className={style.statusContentWrapper}>
            <TextField
              disabled
              type="number"
              variant="outlined"
              className={style.modalTextFiled}
              value={selectedOrder?.OrderNumber || ""}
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

          <Box className={style.statusContentWrapper} mt={2}>
            <Box className={style.statusModalTitleWrapper}>
              <Box component="h1" className={style.statusModalTitle}>
                Remark
              </Box>
            </Box>
          </Box>
          <Box className={style.statusContentWrapper}>
            <TextareaAutosize
              className={style.textArea}
              minRows={5}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Enter Remark"
              value={remark}
            />
          </Box>
        </Box>

        <Box mt={6} display={"flex"} justifyContent={"flex-end"}>
          {isSave ? (
            <Button className={style.occActionBtn} onClick={handleSave}>
              Save
            </Button>
          ) : null}
          {!isCDC ? (
            <Button className={style.historyBtn} onClick={handleHistory}>
              Show History
            </Button>
          ) : null}
        </Box>
      </div>
      <PrimaryModal
        cstmStyle="operationCommandImageCaptureModal"
        modalOpen={imageCaptureModalOpen}
        setModalOpen={setImageCaptureModalOpen}
        preventBackdropClick={true}
        modalInner={
          <ImageCaptureModal
            handleOpen={setImageCaptureModalOpen}
            selectedOrder={selectedOrder!}
            handleLoading={handleLoading}
            handleClose={() => setSelectedValue("")}
            handleSetId={(id: string[]) => setCaptureImage(id)}
            handleShowMsg={handleShowMsg}
            handleOnSuccess={() => {
              handleOpen();
              handleReload();
            }}
          />
        }
      />
    </>
  );
};

export default StatusModal;
