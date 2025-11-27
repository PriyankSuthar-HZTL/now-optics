import { AlertColor, Box, Button, Typography } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useState, FC, useEffect } from "react";
import styles from "./EditReturnToCredit.module.scss";
import { EditFormDetailsDTO, EditReturnToCreditDTO } from "@/types/types";
import {
  getReturnFormDetailsById,
  submitReturnToCredit,
  updateReturnToCredit,
} from "@/service/returnToCredit.service";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import EditTable from "../EditTable/EditTable";
import EditForm from "../EditForm/EditForm";
import dayjs, { Dayjs } from "dayjs";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

interface EditReturnToCreditProps {
  editId: number;
  handleCloseModal: (updateGrid: boolean) => void;
  editFormDetails: EditFormDetailsDTO;
  showSubmitButton: boolean;
  storeNumber: string;
}

const EditReturnToCredit: FC<EditReturnToCreditProps> = ({
  editId,
  handleCloseModal,
  editFormDetails,
  showSubmitButton,
  storeNumber,
}) => {
  const [tableData, setTableData] = useState<EditReturnToCreditDTO[]>([]);

  const { showSnackBar } = useSnackBar();

  const fetchReturnFormDetails = (id: number) => {
    getReturnFormDetailsById(id)
      .then((data: any) => {
        setTableData(data?.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const [shippedDate, setShippedDate] = useState<Dayjs | null>(null);

  useEffect(() => {
    setShippedDate(dayjs(editFormDetails.shippedDate ?? ""));
  }, []);

  useEffect(() => {
    if (editId !== -1) fetchReturnFormDetails(editId);
  }, [editId]);

  const handleUpdate = () => {
    if (!dayjs(shippedDate).isValid()) {
      showSnackBar(
        "Please select a Shipped Date",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const date = shippedDate?.toISOString() as string;
    updateReturnToCredit(editId, date)
      .then((data) => {
        handleCloseModal(true);
        showSnackBar(
          "Return To Credit updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSubmitReturnToCredit = () => {
    submitReturnToCredit(editId)
      .then((res) => {
        handleCloseModal(true);
        showSnackBar(
          "Return To Credit submitted successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <Box className={styles.modalWrapper}>
      <Box className={styles.modalHeader}>
        <Typography variant="h1" className={styles.modalTitle}>
          Edit Return To Credit - {editId}
        </Typography>
        <Button
          sx={{ minWidth: "0px" }}
          onClick={() => handleCloseModal(false)}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <EditForm
        formDetails={editFormDetails}
        shippedDate={shippedDate}
        setShippedDate={setShippedDate}
        disableAllFields={showSubmitButton}
        storeNumber={storeNumber}
      />
      <Box className={styles.tableWrapper}>
        <EditTable
          tableData={tableData}
          returnToCreditId={editId}
          fetchTableData={() => fetchReturnFormDetails(editId)}
          showEditQuantity={showSubmitButton}
        />
      </Box>
      <Box className={styles.updateButtonContainer}>
        <Button
          className={styles.updateButton}
          onClick={() =>
            showSubmitButton ? handleSubmitReturnToCredit() : handleUpdate()
          }
        >
          {showSubmitButton ? "Save" : "Update"}
        </Button>
      </Box>
    </Box>
  );
};

export default EditReturnToCredit;
