import {
  Buttontype,
  EditShitconfirmationDialogPropsDTO,
} from "../../types/appointments.types";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { DSEditShiftConfirmationDialogConstant } from "../../constants/dsEditShiftConfirmationDialog.constants";

import CustomButton from "../common/CustomButton/CustomButton";
import styles from "./DSEditShiftConfirmationDialog.module.scss";

const DSEditShiftConfirmationDialog = (
  props: EditShitconfirmationDialogPropsDTO
) => {
  const {
    isBatchEdit,
    handleEditOptionChange,
    handleSubmit,
    open,
    setOpen,
    saveButtonHandler,
  } = props;
  const editConfirmationModalClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} className={styles.editConfirmationDialog}>
      <DialogTitle>
        {DSEditShiftConfirmationDialogConstant.EDIT_RECURRING_EVENT}
      </DialogTitle>
      <DialogContent>
        <FormControl>
          <RadioGroup
            aria-labelledby="edit-recurring-confirmation-group"
            name="edit-recurring-confirmation-radio-buttons-group"
            value={isBatchEdit}
            onChange={handleEditOptionChange}
          >
            <FormControlLabel
              value={false}
              control={<Radio />}
              label={DSEditShiftConfirmationDialogConstant.THIS_EVENT}
            />
            <FormControlLabel
              value={true}
              control={<Radio />}
              label={
                DSEditShiftConfirmationDialogConstant.THIS_AND_UPCOMING_EVENT
              }
            />
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions className={styles.dialogActionWrapper}>
        <CustomButton
          buttonLabel={DSEditShiftConfirmationDialogConstant.CANCEL}
          buttonType={Buttontype.Secondary}
          clickHandler={editConfirmationModalClose}
        />
        <CustomButton
          buttonLabel={DSEditShiftConfirmationDialogConstant.SAVE}
          buttonType={Buttontype.Primary}
          clickHandler={handleSubmit(saveButtonHandler)}
        />
      </DialogActions>
    </Dialog>
  );
};

export default DSEditShiftConfirmationDialog;
