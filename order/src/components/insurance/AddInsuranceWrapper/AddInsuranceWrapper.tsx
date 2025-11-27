import { AlertColor, Box, Typography } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { EnterInsPlanInfoFormProps } from "@root/patient/src/types/Patient.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";
import style from "./AddInsuranceWrapper.module.scss";

const AddInsuranceModal = dynamic(() => import("patient/EnterInsuranceForm"), {
  ssr: false,
}) as React.FunctionComponent<EnterInsPlanInfoFormProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

interface AddInsuranceWrapperProps {
  patientId: string;
  handleClose: () => void;
  setSnackBar: (message: string, type: AlertColor) => void;
  isAddInsuranceFromOrder: boolean;
  handleCloseInsurance: () => void;
}

function AddInsuranceWrapper(props: AddInsuranceWrapperProps) {
  const {
    patientId,
    handleClose,
    setSnackBar,
    isAddInsuranceFromOrder,
    handleCloseInsurance,
  } = props;
  return (
    <Box className={style.addInsuranceContainer}>
      <Box>
        <Typography className={style.modalHeading}>Add Insurance</Typography>
      </Box>
      <Box
        className={style.crossIconWrapper}
        onClick={handleClose}
        data-testid="close-icon"
      >
        <IconSVG
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="#4d4d4d"
          name="modal_cross"
        />
      </Box>
      <div>
        <AddInsuranceModal
          patientId={patientId}
          handleClose={handleCloseInsurance}
          setSnackBar={setSnackBar}
          isAddInsuranceFromOrder={isAddInsuranceFromOrder}
        />
      </div>
    </Box>
  );
}

export default AddInsuranceWrapper;
