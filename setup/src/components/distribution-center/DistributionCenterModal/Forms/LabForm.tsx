import React from "react";
import styles from "./Forms.module.scss";
import TextFieldBox from "./common/TextFieldBox";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Checkbox from "@mui/material/Checkbox";
import Box from "@mui/material/Box";
import { LabType } from "@/types/DistributionCenter.types";
import SelectFieldBox from "./common/SelectFieldBox";
import { Controller, useFormContext } from "react-hook-form";
import { Button, FormControlLabel } from "@mui/material";

export type Prop = {
  closeAcordian: (expanded: number) => void;
  labTypes: LabType[];
  editMode: boolean;
  updateLabDetails: () => void
};

const LabForm: React.FC<Prop> = ({ closeAcordian, labTypes, editMode, updateLabDetails }) => {
  const { control } = useFormContext();

  return (
    <>
      <div className={styles.formsBody}>
        <div className={styles.formsHeader}>
          <Typography variant="h6" component="h6" className={styles.heading}>
            Lab
          </Typography>
          <IconButton
            className={styles.expandIcon}
            onClick={() => closeAcordian(0)}
          >
            <ExpandLessIcon />
          </IconButton>
        </div>
        <div className={styles.formInputInformation}>
          <SelectFieldBox
            label={"Lab Type *"}
            placeholder={"Lab Type"}
            options={[...labTypes]}
            formKey="Lab.LabTypeId"
          />
          <TextFieldBox
            label={"Innovation URL"}
            placeholder={"Innovation URL"}
            formKey="Lab.InnovationUrl"
          />
          <TextFieldBox
            label={"RXI Folder"}
            placeholder={"RXI Folder"}
            formKey="Lab.Rxifolder"
          />
        </div>
        <div className={styles.formInputInformation}>
          <Controller
            name="Lab.IsOperational"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Box className={styles.checkBoxWrapper}>
                <FormControlLabel
                  onChange={(e) => onChange(e)}
                  checked={value}
                  control={<Checkbox />}
                  label={<Typography component={'span'} className={styles.checkBoxLabel}>Is Operational?</Typography>}
                  labelPlacement="start"
                />
              </Box>
            )}
          />

          <Controller
            name="Lab.CanAcceptSafetyJob"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Box className={styles.checkBoxWrapper}>
                <FormControlLabel
                  onChange={(e) => onChange(e)}
                  checked={value}
                  control={<Checkbox />}
                  label={<Typography component={'span'} className={styles.checkBoxLabel}>Can Accept Safety Jobs</Typography>}
                  labelPlacement="start"
                />
              </Box>
            )}
          />

          <Controller
            name="Lab.CanShipToPatient"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Box className={styles.checkBoxWrapper}>
                <FormControlLabel
                  onChange={(e) => onChange(e)}
                  checked={value}
                  control={<Checkbox />}
                  label={<Typography component={'span'} className={styles.checkBoxLabel}>Can Ship To Patient</Typography>}
                  labelPlacement="start"
                />
              </Box>
            )}
          />
        </div>
      </div>
      {editMode && (
        <div className={styles.formActionContainer}>
          <Button
            fullWidth
            variant="contained"
            type="button"
            className={`rightAlignedActionBtn ${styles.updateBtn}`}
            onClick={updateLabDetails}
          >
            Update
          </Button>
        </div>
      )}
    </>
  );
};

export default LabForm;
