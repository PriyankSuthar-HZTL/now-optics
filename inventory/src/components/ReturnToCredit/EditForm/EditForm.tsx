import React, { FC } from "react";
import styles from "./EditForm.module.scss";
import { Grid, InputLabel, TextField } from "@mui/material";
import { EditFormDetailsDTO } from "@/types/types";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DATE_TIME_FORMAT } from "@root/host/src/constants/common.constants";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";

interface EditFormProps {
  formDetails: EditFormDetailsDTO;
  shippedDate: Dayjs | null;
  setShippedDate: React.Dispatch<React.SetStateAction<Dayjs | null>>;
  disableAllFields: boolean;
  storeNumber: string;
}

const EditForm: FC<EditFormProps> = ({ formDetails, shippedDate, setShippedDate, disableAllFields, storeNumber }) => {
  // const storeId = JSON.parse(localStorage?.getItem("selectedStore") as string)?.StoreNumber ?? "";
  return (
    <div className={styles.container}>
      <Grid container columnSpacing={2} rowSpacing={1}>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Store
          </InputLabel>
          <TextField
            margin="normal"
            fullWidth
            id="store"
            placeholder={"Store"}
            name="store"
            type="text"
            disabled 
            className={`${styles.textInput}`}
            value={storeNumber}
          />
        </Grid>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            RMA Number
          </InputLabel>
          <TextField
            margin="normal"
            fullWidth
            id="store"
            placeholder={"NA"}
            name="store"
            type="text"
            disabled
            className={`${styles.textInput}`}
            value={formDetails.rmaNumber}
          />
        </Grid>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Shipped Date
          </InputLabel>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimePicker
              aria-label="ShippedDate"
              className={`${styles.textInput}`}
              sx={{ width: "100%" }}
              value={dayjs(shippedDate).isValid() ? dayjs(shippedDate) : null}
              format={DATE_TIME_FORMAT}
              onChange={(value) => setShippedDate(value)}
              slotProps={{
                textField: {
                  error: false,
                },
                popper: { placement: "right-end" },
              }}
              disabled={disableAllFields}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={6}>
          <InputLabel className={styles.inputLabel} htmlFor="redemptionQty">
            Tracking Number
          </InputLabel>
          <TextField
            margin="normal"
            fullWidth
            id="store"
            placeholder={"NA"}
            name="store"
            type="text"
            className={`${styles.textInput}`}
            disabled
            value={formDetails.trackingNumber}
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default EditForm;
