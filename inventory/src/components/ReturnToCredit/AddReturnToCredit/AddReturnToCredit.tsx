import { AlertColor, Box, Button, Typography } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useState, FC } from "react";
import styles from "./AddReturnToCredit.module.scss";
import AddForm from "../AddForm/AddForm";
import {
  AddReturnToCreditDTO,
  ReturnToCreditDetailDTO,
  SaveReturnToCreditDTO,
} from "@/types/types";
import AddTable from "../AddTable/AddTable";
import { saveReturnToCredit } from "@/service/returnToCredit.service";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppSelector } from "@root/host/src/store/useStore";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

interface AddReturnToCreditProps {
  handleCloseModal: () => void;
}

const AddReturnToCredit: FC<AddReturnToCreditProps> = ({
  handleCloseModal,
}) => {
  const initialFormData: AddReturnToCreditDTO = {
    orderNumber: "",
    productName: "",
    qty: 0,
    upcNumber: "0",
    orderId: 0,
    productVariantId: 0,
  };
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const [tableData, setTableData] = useState<AddReturnToCreditDTO[]>([]);
  const [formData, setFormData] =
    useState<AddReturnToCreditDTO>(initialFormData);
  const [selectedStoreIdInDc, setSelectedStoreIdInDc] = useState<number>(0);
  const { showSnackBar } = useSnackBar();

  const addDataToTable = (storeId: number) => {
    setTableData([...tableData, formData]);
    setFormData(initialFormData);
    setSelectedStoreIdInDc(storeId);
  };

  const handleDelete = (id: number) => {
    const newTableData = [...tableData];
    newTableData.splice(id, 1);
    setTableData(newTableData);
  };

  const handleSave = () => {
    const data: SaveReturnToCreditDTO = {
      storeId: isCDC
        ? selectedStoreIdInDc.toString()
        : JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id ??
          "",
      returnToCreditDetail: [],
    };

    tableData.map((row) => {
      const returnToCreditDetailData: ReturnToCreditDetailDTO = {
        productVariantId: row.productVariantId.toString(),
        orderId: row.orderId,
        quantity: row.qty,
      };
      data.returnToCreditDetail.push(returnToCreditDetailData);
    });

    saveReturnToCredit(data)
      .then((data) => {
        showSnackBar(
          data.data.SuccessMessage,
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

  const checkExistingUPC = (): boolean => {
    const upc = tableData.map((data) => data.upcNumber);
    if (upc.includes(formData.upcNumber)) {
      showSnackBar(
        "The product with this UPC number is already added to the table",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return true;
    }
    return false;
  };

  return (
    <Box className={styles.modalWrapper}>
      <Box className={styles.modalHeader}>
        <Typography variant="h1" className={styles.modalTitle}>
          Add Return To Credit
        </Typography>
        <Button sx={{ minWidth: "0px" }} onClick={handleCloseModal}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <AddForm
        addDataToTable={addDataToTable}
        formData={formData}
        setFormData={setFormData}
        checkExistingUPC={checkExistingUPC}
      />
      <Box className={styles.tableWrapper}>
        <AddTable tableData={tableData} handleDelete={handleDelete} />
      </Box>
      <Box className={styles.saveButtonContainer}>
        <div className={tableData.length < 1 ? styles.cursorNotAllowed : ""}>
          <Button
            className={styles.saveButton}
            onClick={handleSave}
            disabled={tableData.length < 1}
          >
            Save
          </Button>
        </div>
      </Box>
    </Box>
  );
};

export default AddReturnToCredit;
