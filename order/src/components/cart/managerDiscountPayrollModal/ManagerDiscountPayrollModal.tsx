import { Button, Divider, Modal, TextField } from "@mui/material";
import styles from "./ManagerDiscountPayrollModal.module.scss";
import { ManagerDiscountPayrollModalProps } from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import { isAlphaNumeric } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ManagerDiscountPayrollModal = (
  props: ManagerDiscountPayrollModalProps
) => {
  const {
    isVisible,
    toggle,
    managerDiscountPayrollId,
    setManagerDiscountPayrollId,
    codeApplied,
    addPromotionInCart,
  } = props;

  const [managerDiscountPayrollIdError, setManagerDiscountPayrollIdError] =
    useState("");
  const handleClose = () => toggle();

  const handlyAddClick = () => {
    if (managerDiscountPayrollId === "") {
      setManagerDiscountPayrollIdError("Please enter manager payroll id");
      return;
    } else if (!isAlphaNumeric.test(managerDiscountPayrollId)) {
      setManagerDiscountPayrollIdError("Please enter valid manager payroll id");
      return;
    } else {
      addPromotionInCart(codeApplied);
      setManagerDiscountPayrollIdError("");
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
        <div className={styles.headingwrapper}>
          <h1 className={styles.headingText}>Enter Manager Payroll Id</h1>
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
        </div>
        <Divider className={styles.lineColor} />
        <div>
          <TextField
            placeholder="Enter Manager Payroll Id"
            required
            value={managerDiscountPayrollId}
            onChange={(e) => {
              setManagerDiscountPayrollId(e.target.value);
              setManagerDiscountPayrollIdError("");
            }}
            className={styles.textInput}
            error={managerDiscountPayrollIdError ? true : false}
            helperText={
              managerDiscountPayrollIdError ? managerDiscountPayrollIdError : ""
            }
          />
        </div>
        <div className={styles.buttonWrapper}>
          <Button className={styles.applyButton} onClick={handlyAddClick}>
            APPLY
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ManagerDiscountPayrollModal;
