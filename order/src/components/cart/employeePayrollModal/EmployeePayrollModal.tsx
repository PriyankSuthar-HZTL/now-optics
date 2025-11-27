import { Button, Modal, TextField } from "@mui/material";
import styles from "./EmployeePayrollModal.module.scss";
import { EmployeePayrollModalProps } from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import { isAlphaNumeric } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const EmployeePayrollModal = (props: EmployeePayrollModalProps) => {
  const {
    isVisible,
    toggle,
    employeePayrollId,
    setEmployeePayrollId,
    codeApplied,
    addPromotionInCart,
  } = props;

  const [employeePayrollIdError, setEmployeePayrollIdError] = useState("");
  const handleClose = () => toggle();

  const handlyAddClick = () => {
    if (employeePayrollId === "") {
      setEmployeePayrollIdError("Please enter employee payroll id");
      return;
    } else if (!isAlphaNumeric.test(employeePayrollId)) {
      setEmployeePayrollIdError("Please enter valid employee payroll id");
      return;
    } else {
      addPromotionInCart(codeApplied);

      setEmployeePayrollIdError("");
    }
  };
  return (
    <Modal
      open={isVisible}
      onClose={toggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-testid="prescription-addpromocode-modal"
    >
      <div className={styles.innerContainer}>
        <div
          className={styles.closeIconWrapper}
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
        </div>
        <div>
          <TextField
            placeholder="Enter Employee Payroll Id"
            required
            value={employeePayrollId}
            onChange={(e) => {
              setEmployeePayrollId(e.target.value);
              setEmployeePayrollIdError("");
            }}
            className={styles.textInput}
            error={employeePayrollIdError ? true : false}
            helperText={employeePayrollIdError ? employeePayrollIdError : ""}
          />
        </div>
        <Button className={styles.applyButton} onClick={handlyAddClick}>
          ADD
        </Button>
      </div>
    </Modal>
  );
};

export default EmployeePayrollModal;
