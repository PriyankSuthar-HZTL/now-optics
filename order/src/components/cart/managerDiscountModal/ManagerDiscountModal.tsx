import { Button, Divider, Modal, TextField } from "@mui/material";
import styles from "./ManagerDiscountModal.module.scss";
import { ManagerDiscountModalProps } from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import ManagerDiscountPayrollModal from "../managerDiscountPayrollModal/ManagerDiscountPayrollModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ManagerDiscountModal = (props: ManagerDiscountModalProps) => {
  const {
    isVisible,
    toggle,
    managerDiscountAmount,
    setManagerDiscountAmount,
    managerDiscountConfigData,
    codeApplied,
    addPromotionInCart,
    totalPurchasePrice,
    setManagerDiscountPayrollId,
    managerDiscountPayrollId,
    userTypeCodesForManagerCredential,
  } = props;
  const isNumericDec = /^\d*\.?\d{0,2}$/;

  const [managerDiscountAmountError, setManagerDiscountAmountError] =
    useState("");
  const handleClose = () => toggle();
  const [openManagerDiscountPayrollModal, setOpenManagerDiscountPayrollModal] =
    useState(false);

  const maxDiscountAllowedIfNotManager =
    totalPurchasePrice *
    ((managerDiscountConfigData?.MaxAllowedDiscounts?.Other as number) / 100);

  const handlyAddClick = () => {
    if (!managerDiscountAmount) {
      setManagerDiscountAmountError("Please enter discount amount");
      return;
    } else if (!isNumericDec.test(managerDiscountAmount.toString())) {
      setManagerDiscountAmountError("Please enter valid discount amount");
      return;
    } else if (
      !userTypeCodesForManagerCredential.includes(
        managerDiscountConfigData?.UserType as string
      ) &&
      Number(managerDiscountAmount) > maxDiscountAllowedIfNotManager
    ) {
      setOpenManagerDiscountPayrollModal(true);
    } else if (
      userTypeCodesForManagerCredential.includes(
        managerDiscountConfigData?.UserType as string
      ) ||
      (!userTypeCodesForManagerCredential.includes(
        managerDiscountConfigData?.UserType as string
      ) &&
        Number(managerDiscountAmount) <= maxDiscountAllowedIfNotManager)
    ) {
      addPromotionInCart(codeApplied);
      setManagerDiscountAmountError("");
    } else {
      addPromotionInCart(codeApplied);
      setManagerDiscountAmountError("");
    }
  };
  return (
    <>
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
            <h1 className={styles.headingText}>Enter Discount Amount</h1>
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
              placeholder="Enter Discount Amount"
              required
              value={managerDiscountAmount}
              type="number"
              inputProps={{
                maxLength: 5,
                onWheel: (e: any) => {
                  e.preventDefault();
                  e.target.blur();
                },
              }}
              onChange={(e) => {
                const value = e.target.value.trim();
                if (isNumericDec.test(value)) {
                  setManagerDiscountAmount(value);
                  setManagerDiscountAmountError("");
                }
              }}
              className={styles.textInput}
              error={managerDiscountAmountError ? true : false}
              helperText={
                managerDiscountAmountError ? managerDiscountAmountError : ""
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
      {openManagerDiscountPayrollModal && (
        <ManagerDiscountPayrollModal
          toggle={() => {
            setManagerDiscountPayrollId("");
            setOpenManagerDiscountPayrollModal(
              !openManagerDiscountPayrollModal
            );
            toggle();
          }}
          isVisible={openManagerDiscountPayrollModal}
          managerDiscountPayrollId={managerDiscountPayrollId}
          setManagerDiscountPayrollId={setManagerDiscountPayrollId}
          codeApplied={codeApplied}
          addPromotionInCart={addPromotionInCart}
        />
      )}
    </>
  );
};

export default ManagerDiscountModal;
