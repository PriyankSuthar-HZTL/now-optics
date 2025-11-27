import { Button, Modal, TextField } from "@mui/material";
import styles from "./ManagerCredentialModal.module.scss";
import { ManagerCredentialModalProps } from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import { isAlphaNumeric } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ManagerCredentialModal = (props: ManagerCredentialModalProps) => {
  const {
    isVisible,
    toggle,
    managerPayrollId,
    setManagerPayrollId,
    codeApplied,
    addPromotionInCart,
  } = props;

  const [managerPayrollIdError, setManagerPayrollIdError] = useState("");
  const handleClose = () => toggle();

  const handlyAddClick = () => {
    if (managerPayrollId === "") {
      setManagerPayrollIdError("Please enter manager payroll id");
      return;
    } else if (!isAlphaNumeric.test(managerPayrollId)) {
      setManagerPayrollIdError("Please enter valid manager payroll id");
      return;
    } else {
      addPromotionInCart(codeApplied);

      setManagerPayrollIdError("");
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
            placeholder="Enter Manager Payroll Id"
            required
            value={managerPayrollId}
            onChange={(e) => {
              setManagerPayrollId(e.target.value);
              setManagerPayrollIdError("");
            }}
            className={styles.textInput}
            error={managerPayrollIdError ? true : false}
            helperText={managerPayrollIdError ? managerPayrollIdError : ""}
          />
        </div>
        <Button className={styles.applyButton} onClick={handlyAddClick}>
          ADD
        </Button>
      </div>
    </Modal>
  );
};

export default ManagerCredentialModal;
