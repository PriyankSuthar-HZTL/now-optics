import React, { useEffect, useRef, useState } from "react";
import styles from "./PaymentMethod.module.scss";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import Image from "next/image";
import {
  FormControlLabel,
  Checkbox,
  TextField,
  AlertColor,
  IconButton,
  Tooltip,
  Button,
} from "@mui/material";
import { FORM_ERROR_MESSAGES } from "@/constants/checkout.constants";
import { paymentMethodProps } from "@/types/Checkout.types";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  USER_TYPE as userTypeConstants,
} from "@root/host/src/constants/common.constants";
import OverrideTerminal from "./overrideTerminal/OverrideTerminal";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  applyCreditForCartData,
  removeCreditForCartData,
} from "@/service/order.service";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/order-permission.constant";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import QRCode from "react-qr-code";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const PaymentMethod = ({
  userType,
  creditInput,
  setCreditInput,
  eyeExamCredit,
  setEyeExamCredit,
  cartData,
  taxExemptValue,
  setTaxExemptValue,
  setCartData,
  terminalStatus,
  instance,
  setInstance,
  clientToken,
  setIsLoading,
  refetchCartData,
  isAgentView,
  qrCodeUrl,
  disablePaymentMethod,
  cartHasEasyReorderSubscription,
}: paymentMethodProps) => {
  const { showSnackBar } = useSnackBar();
  const brainTreeContainerRef = useRef(null);
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const checked = {
    showCreditAmount: cartData?.AppliedPatientCreditAmount ? true : false,
    showEyeExamCredit: cartData?.AppliedExamCreditAmount ? true : false,
    showOverrideTerminal:
      cartData?.CartPayments && cartData?.CartPayments?.length > 0
        ? true
        : false,
  };
  const [initialValue, setInitialValue] = useState(checked);
  const [isOverrideClicked, setIsOverrideClicked] = useState<boolean>(false);
  const [getCopyUrl, setCopyUrl] = useState<boolean>(false);

  const [getOverrideTerminalPermissionOnCheckout] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission?.TERMINAL_CART_PERMISSION,
    })
  ) as boolean[];

  useEffect(() => {
    if (cartData?.CartPayments && cartData?.CartPayments?.length > 0) {
      setIsOverrideClicked(true);
    }
  }, [cartData?.CartPayments]);

  useEffect(() => {
    setTaxExemptValue(cartData?.IsTaxExempted as boolean);
  }, [cartData?.Id]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.name === "taxExempt") {
      setTaxExemptValue(event.target.checked);
    } else {
      setInitialValue({
        ...initialValue,
        [event.target.name]: event.target.checked,
      });
      if (event.target.name === "showOverrideTerminal") {
        setIsOverrideClicked(true);
      }
    }
  };

  const setupBraintree = async () => {
    if (!instance) {
      try {
        setIsLoading(true);
        const { create } = await import("braintree-web-drop-in");
        const dropInInstance = await create({
          authorization: clientToken,
          container: brainTreeContainerRef.current,
          card: {
            overrides: {
              fields: {
                number: {
                  maxCardLength: 16,
                },
              },
            },
          },
          translations: {
            chooseAnotherWayToPay: "Pay with a different Card",
          },
        });
        setIsLoading(false);
        setInstance(dropInInstance);
      } catch (error: any) {
        setIsLoading(false);
      }
    } else {
      try {
        instance.updateConfiguration("authorization", clientToken);
      } catch (error: any) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (
      clientToken &&
      userType !== USER_TYPE.ASSOCIATE &&
      brainTreeContainerRef
    ) {
      setupBraintree();
    }
  }, [clientToken, brainTreeContainerRef]);

  const handleCreditInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const numericValue = value;
    if (name === "creditInput") {
      if (
        !isNaN(Number(numericValue)) &&
        Number(numericValue) <= Number(cartData?.PatientCreditAmount)
      ) {
        setCreditInput({
          value: numericValue,
          error: false,
          errorMessage: "",
        });
      } else {
        setCreditInput({
          value: numericValue,
          error: true,
          errorMessage: FORM_ERROR_MESSAGES.INVALID_CREDIT_AVAILABLE,
        });
      }
    }
    if (name === "eyeExamCredit") {
      if (
        !isNaN(Number(numericValue)) &&
        Number(numericValue) <= Number(cartData?.ExamCreditAmount)
      ) {
        setEyeExamCredit({
          value: numericValue,
          error: false,
          errorMessage: "",
        });
      } else {
        setEyeExamCredit({
          value: numericValue,
          error: true,
          errorMessage: FORM_ERROR_MESSAGES.INVALID_CREDIT_AVAILABLE,
        });
      }
    }
  };

  //
  const applyPatientCredit = async () => {
    const cardId = cartData?.Id;
    const captchaToken = await fetchRecaptchaToken("apply_credit");
    if (cardId) {
      applyCreditForCartData(cardId, true, creditInput.value, captchaToken)
        .then((resp) => {
          if (resp?.data?.SuccessMessage) {
            showSnackBar(
              resp.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          refetchCartData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const removePatientCredit = async () => {
    const cardId = cartData?.Id;
    if (cardId) {
      const token = await fetchRecaptchaToken("remove_credit");
      removeCreditForCartData(cardId, true, token)
        .then((resp) => {
          if (resp?.data?.SuccessMessage) {
            showSnackBar(
              resp.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          refetchCartData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const applyExamCredit = async () => {
    const cardId = cartData?.Id;
    const captchaToken = await fetchRecaptchaToken("apply_credit");
    if (cardId) {
      applyCreditForCartData(cardId, false, eyeExamCredit.value, captchaToken)
        .then((resp) => {
          if (resp?.data?.SuccessMessage) {
            showSnackBar(
              resp.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          refetchCartData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const removeExamCredit = async () => {
    const cardId = cartData?.Id;
    const captchaToken = await fetchRecaptchaToken("remove_credit");
    if (cardId) {
      removeCreditForCartData(cardId, false, captchaToken)
        .then((resp) => {
          if (resp?.data?.SuccessMessage) {
            showSnackBar(
              resp.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          refetchCartData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(qrCodeUrl as string);
      setCopyUrl(true);

      setTimeout(() => setCopyUrl(false), 2000);
    } catch (err) {
      console.error("Failed to copy QR Code URL: ", err);
    }
  };

  return (
    <>
      {!isAgentView ? (
        <div className={styles.paymentMethod}>
          <div className={styles.creditAmount}>
            {userType === userTypeConstants.ASSOCIATE && (
              <>
                <div className={styles.taxExemptContainer}>
                  <span className={styles.title}>Payment Method</span>
                  <FormControlLabel
                    control={
                      <Checkbox
                        color="default"
                        checked={taxExemptValue}
                        onChange={handleChange}
                        name="taxExempt"
                      />
                    }
                    label="Tax Exempt"
                    className={
                      disablePaymentMethod
                        ? `${styles.checkboxLabelText} ${styles.checkboxLabelTextDisabled}`
                        : styles.checkboxLabelText
                    }
                    disabled={disablePaymentMethod}
                  />
                </div>
                <div className={styles.hr} />
              </>
            )}
            {cartData && cartData?.PatientCreditAmount > 0 && (
              <div className={styles.creditAmountContainer}>
                <div className={styles.AvailableBalanceContiner}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        color="default"
                        checked={initialValue.showCreditAmount}
                        onChange={handleChange}
                        name="showCreditAmount"
                        data-testid="toggle-credit-amount"
                      />
                    }
                    label="Credit Available"
                    className={styles.checkboxLabelText}
                  />
                  {initialValue.showCreditAmount && (
                    <span className={styles.creditAmount}>
                      ${cartData?.PatientCreditAmount.toFixed(2)}
                    </span>
                  )}
                </div>
                {initialValue.showCreditAmount && (
                  <>
                    <div className={styles.creditAmountInputContainer}>
                      <div>
                        <TextField
                          placeholder="Enter Credit Amount"
                          className={styles.textInput}
                          name="creditInput"
                          value={creditInput.value}
                          onChange={(e) => handleCreditInput(e)}
                          data-testid="credit-amount-input"
                          disabled={cartData.AppliedPatientCreditAmount}
                        />
                        {creditInput.error && (
                          <div>
                            <span className={styles.errorText}>
                              {creditInput.errorMessage}
                            </span>
                          </div>
                        )}
                      </div>
                      {cartData.AppliedPatientCreditAmount ? (
                        <Tooltip
                          title={"Remove Patient Credit"}
                          placement="top"
                        >
                          <IconButton>
                            <Image
                              height={20}
                              width={20}
                              src={DeleteIcon}
                              alt="delete-icon"
                              onClick={removePatientCredit}
                            />
                          </IconButton>
                        </Tooltip>
                      ) : (
                        <button
                          className={` ${
                            creditInput.error && styles.btnDisabled
                          } ${styles.applyCreditBtn}`}
                          onClick={applyPatientCredit}
                          type="button"
                          disabled={creditInput.error}
                        >
                          Apply
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
            {userType === userTypeConstants.ASSOCIATE && (
              <>
                <div className={styles.overrideContainer}>
                  {cartData && cartData?.ExamCreditAmount > 0 && (
                    <div>
                      <div>
                        <FormControlLabel
                          control={
                            <Checkbox
                              color="default"
                              name="showEyeExamCredit"
                              checked={initialValue.showEyeExamCredit}
                              onChange={handleChange}
                              data-testid="toggle-credit-amount"
                            />
                          }
                          label="Eye Exam Credit"
                          className={styles.checkboxLabelText}
                        />
                        {initialValue.showEyeExamCredit && (
                          <span className={styles.creditAmount}>
                            ${cartData?.ExamCreditAmount.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {initialValue.showEyeExamCredit && (
                        <>
                          <div className={styles.creditAmountInputContainer}>
                            <div>
                              <TextField
                                placeholder="Enter Amount"
                                className={styles.textInput}
                                name="eyeExamCredit"
                                value={eyeExamCredit.value}
                                onChange={(e) => handleCreditInput(e)}
                                disabled={true}
                              />
                              {eyeExamCredit.error && (
                                <div>
                                  <span className={styles.errorText}>
                                    {eyeExamCredit.errorMessage}
                                  </span>
                                </div>
                              )}
                            </div>
                            {cartData.AppliedExamCreditAmount ? (
                              <Tooltip
                                title={"Remove Exam Credit"}
                                placement="top"
                              >
                                <IconButton>
                                  <Image
                                    height={20}
                                    width={20}
                                    src={DeleteIcon}
                                    alt="delete-icon"
                                    onClick={removeExamCredit}
                                  />
                                </IconButton>
                              </Tooltip>
                            ) : (
                              <button
                                className={styles.applyCreditBtn}
                                onClick={applyExamCredit}
                                type="button"
                              >
                                Apply
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  {getOverrideTerminalPermissionOnCheckout && (
                    <div>
                      <FormControlLabel
                        control={
                          <Checkbox
                            color="default"
                            name="showOverrideTerminal"
                            checked={initialValue.showOverrideTerminal}
                            onChange={handleChange}
                            data-testid="toggle-credit-amount"
                          />
                        }
                        label={
                          terminalStatus ? "Override Terminal" : "Add Payment"
                        }
                        className={
                          cartHasEasyReorderSubscription
                            ? `${styles.checkboxLabelText} ${styles.checkboxLabelTextDisabled}`
                            : styles.checkboxLabelText
                        }
                        disabled={cartHasEasyReorderSubscription}
                      />
                    </div>
                  )}
                </div>

                <OverrideTerminal
                  overrideTerminalValue={initialValue.showOverrideTerminal}
                  cartId={cartData?.Id as string}
                  cartData={cartData}
                  setCartData={setCartData}
                  isOverrideClicked={isOverrideClicked}
                  disablePaymentMethod={disablePaymentMethod}
                  cartHasEasyReorderSubscription={
                    cartHasEasyReorderSubscription
                  }
                />
              </>
            )}
          </div>
          {userType !== userTypeConstants.ASSOCIATE && (
            <div id="dropin-container" ref={brainTreeContainerRef}></div>
          )}
        </div>
      ) : isAgentView && qrCodeUrl ? (
        <div className={styles.paymentMethodForAgent}>
          <div>
            <h2 className={styles.title}>Scan to complete payment</h2>
          </div>
          <div>
            <QRCode value={qrCodeUrl} size={150} />
          </div>
          <div className={`${styles.contentCopy}`}>
            <Button
              data-testid="copy-url"
              name="Copy URL"
              onClick={copyToClipboard}
              className={styles.btnCopy}
              size="small"
            >
              <span className={styles.btnText}> Copy URL</span>
            </Button>
            {getCopyUrl && (
              <CheckCircleOutlineIcon className={styles.copiedIcon} />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
};

export default PaymentMethod;
