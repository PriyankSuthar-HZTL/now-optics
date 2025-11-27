import React, { FunctionComponent, useEffect, useState } from "react";
import i18n from "@root/host/src/language/i18n";
import styles from "./OrderSummary.module.scss";
import { orderSummaryProps } from "@/types/Checkout.types";
import { USER_TYPE as userTypeConstants } from "@root/host/src/constants/common.constants";
import { Checkbox } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { CartData } from "@/types/Cart.types";
import { orderTypeCode } from "@/constants/productDetail.constants";
import PrimaryModal from "@root/host/src/components/primary_modal/PrimaryModal";
import ConsentPrivacyPolicy from "@root/host/src/components/consentPrivacyPolicy/ConsentPrivacyPolicy";
import ConsentMessage from "@root/host/src/components/UserMarketingConsent/consentMessage";
import Link from "next/link";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const OrderSummary = ({
  userType,
  handlePayment,
  cartData,
  storeClosingStatus,
  setStoreClosingAPiCall,
  storeClosingAPiCall,
  enableRetryPayment,
  seconds,
  getCartPaymentStatus,
  terminalStatus,
  isConcentChecked,
  setIsConcentChecked,
  isAgentView,
  qrCodeUrl,
}: orderSummaryProps) => {
  const [showModal, setShowModal] = React.useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<string | null>("en");
  const [excessPayment, setExcessPayment] = useState(false);
  const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

  useEffect(() => {
    if (
      cartData &&
      cartData?.TotalPatientResponsibility <
        cartData?.TotalPayment + cartData?.AppliedPatientCreditAmount
    ) {
      setExcessPayment(true);
    } else {
      setExcessPayment(false);
    }
  }, [cartData]);

  useEffect(() => {
    const newLanguage = localStorage.getItem("language");
    i18n.changeLanguage(newLanguage as string);
    setCurrentLanguage(newLanguage);
  }, [typeof window !== "undefined" && localStorage.getItem("language")]);

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  useEffect(() => {
    if (seconds === 0 && !enableRetryPayment) {
      getCartPaymentStatus();
    }
  }, [seconds]);

  const checkCartOrderForFullPayment = (cartData: CartData) => {
    const hasSPorCLAndNotInsured = cartData?.CartOrders.some(
      (item) =>
        (item.OrderTypeCode === orderTypeCode.SPECTACLE.code ||
          item.OrderTypeCode === orderTypeCode.CONTACT.code) &&
        !item.IsInsured
    );

    return hasSPorCLAndNotInsured;
  };

  return (
    <div className={styles.orderSummary}>
      <div className={styles.titleContainer}>
        <h2 className={styles.title}>Order Summary</h2>
        {!isAgentView &&
          cartData &&
          userType === userTypeConstants.ASSOCIATE &&
          !checkCartOrderForFullPayment(cartData) && (
            <span className={styles.fullPaymentText}>
              *Full payment is required to process the cart
            </span>
          )}
      </div>
      <div className={styles.item}>
        <span className={styles.itemName}>Subtotal:</span>
        <span className={styles.itemPrice}>{`$${
          cartData
            ? cartData?.TotalPatientResponsibilityForSubTotal?.toFixed(2)
            : "0.00"
        }`}</span>
      </div>
      <hr />
      {cartData && !cartData?.IsExamOnlyOrder && (
        <div className={styles.item}>
          <span className={styles.itemName}>Shipping:</span>
          <span className={styles.itemPrice}>
            {cartData?.ShippingCharge
              ? `$${cartData?.ShippingCharge?.toFixed(2)}`
              : "FREE"}
          </span>
        </div>
      )}
      {cartData && cartData?.TotalPromotion > 0 && (
        <div className={styles.item}>
          <span className={styles.itemName}>Promotions Applied:</span>
          <span className={styles.itemPrice}>
            -${cartData ? cartData?.TotalPromotion?.toFixed(2) : "0.00"}
          </span>
        </div>
      )}
      {cartData && cartData?.TotalDiscount > 0 && (
        <div className={styles.item}>
          <span className={styles.itemName}>Discount:</span>
          <span className={styles.itemPrice}>
            -${cartData ? cartData?.TotalDiscount?.toFixed(2) : "0.00"}
          </span>
        </div>
      )}
      {cartData && cartData?.TotalLoyaltyClubBenefit > 0 && (
        <div className={styles.item}>
          <span className={styles.itemName}>Loyalty Benefits:</span>
          <span className={styles.itemPrice}>
            -$
            {cartData ? cartData?.TotalLoyaltyClubBenefit?.toFixed(2) : "0.00"}
          </span>
        </div>
      )}
      {EASY_REORDER_ENABLE === "true" &&
        cartData &&
        cartData?.TotalOrderSubscriptionBenefit > 0 && (
          <div className={styles.item}>
            <span className={styles.itemName}>Reorder &amp; Save:</span>
            <span className={styles.itemPrice}>
              -$
              {cartData
                ? cartData?.TotalOrderSubscriptionBenefit?.toFixed(2)
                : "0.00"}
            </span>
          </div>
        )}
      <div className={styles.item}>
        <span className={styles.itemName}>Tax:</span>
        <span className={styles.itemPrice}>{`$${
          cartData ? cartData?.TotalTax?.toFixed(2) : "0.00"
        }`}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.total}>Total:</span>
        <span className={styles.itemPrice}>{`$${
          cartData
            ? userType === userTypeConstants.PATIENT
              ? (
                  cartData?.TotalPatientResponsibility -
                  cartData?.AppliedPatientCreditAmount
                )?.toFixed(2)
              : cartData?.TotalPatientResponsibility?.toFixed(2)
            : "0.00"
        }`}</span>
      </div>
      {userType === userTypeConstants.ASSOCIATE && (
        <>
          <div className={styles.item}>
            <span className={styles.itemName}>Payment Amount:</span>
            <span className={styles.itemPrice}>
              {cartData
                ? `-$${(
                    cartData?.TotalPayment +
                    cartData?.AppliedPatientCreditAmount
                  )?.toFixed(2)}`
                : "$0.00"}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.total}>Balance:</span>
            <span className={styles.itemPrice}>
              {cartData
                ? `$${(
                    cartData?.TotalPatientResponsibility -
                    cartData?.TotalPayment -
                    cartData?.AppliedPatientCreditAmount
                  )?.toFixed(2)}`
                : "$0.00"}
            </span>
          </div>{" "}
        </>
      )}
      {excessPayment &&
        userType === userTypeConstants.ASSOCIATE &&
        !isAgentView && (
          <div className={styles.excessPaymentMessageContainer}>
            <span className={styles.excessPaymentAlert}>
              Payment amount applied is incorrect, correct payment amount to
              process
            </span>
          </div>
        )}
      <div className={styles.buttonsContainer}>
        {userType === userTypeConstants.ASSOCIATE && !isAgentView && (
          <button
            className={`${styles.prepaidButton} ${
              !storeClosingStatus || !enableRetryPayment || excessPayment
                ? styles.disabledButton
                : ""
            }`}
            onClick={() => handlePayment(false)}
            disabled={
              !storeClosingStatus || !enableRetryPayment || excessPayment
                ? true
                : false
            }
          >
            Prepaid{"   "}
            <IconSVG
              width="8"
              height="11"
              viewBox="0 0 10 15"
              fill="none"
              name="arrow_right"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </button>
        )}
        {isAgentView && qrCodeUrl ? (
          <button
            className={styles.prepaidButton}
            onClick={() => getCartPaymentStatus()}
          >
            Payment Submitted
          </button>
        ) : (
          <button
            className={`${styles.prepaidButton} ${
              userType === userTypeConstants.ASSOCIATE &&
              (!storeClosingStatus || !enableRetryPayment || excessPayment)
                ? styles.disabledButton
                : ""
            }`}
            onClick={() => {
              handlePayment(true);
            }}
            disabled={
              userType === userTypeConstants.ASSOCIATE &&
              (!storeClosingStatus || !enableRetryPayment || excessPayment)
                ? true
                : false
            }
          >
            Process{"   "}
            <IconSVG
              width="8"
              height="11"
              viewBox="0 0 10 15"
              fill="none"
              name="arrow_right"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />{" "}
          </button>
        )}
      </div>
      {!enableRetryPayment &&
        userType === userTypeConstants.ASSOCIATE &&
        !isAgentView && (
          <div className={styles.refreshContainer}>
            <div
              className={styles.refreshBtn}
              onClick={() => getCartPaymentStatus()}
            >
              <IconSVG
                width="16"
                height="13"
                viewBox="0 0 16 13"
                fill="#7B7E7B"
                name="reload_icon"
              />
            </div>
            {seconds
              ? `Auto Refresh will be in ${formatTime(seconds)}`
              : "Wait Time is over"}
          </div>
        )}
      {!storeClosingStatus && userType === userTypeConstants.ASSOCIATE && (
        <div className={styles.closingStatusMessageContainer}>
          <span className={styles.textStyle}>
            Please mark closing for the day{" "}
            <span
              className={styles.linkStyle}
              onClick={() => setStoreClosingAPiCall(!storeClosingAPiCall)}
            >
              Click to Reload
            </span>
          </span>
        </div>
      )}
      {(userType === userTypeConstants.PATIENT || !userType || isAgentView) && (
        <div className={styles.concentContainerWrapper}>
          <div>
            <p className={styles.concentDescription}>
              {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P5")}
              {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P9")}
              {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P7")}
              <Link
                className={styles.privacyModalLink}
                target="_blank"
                href={"/privacy-policy/"}
              >
                {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P8")}
              </Link>
            </p>
          </div>
          <div className={styles.concentContainer}>
            <Checkbox
              checked={isConcentChecked}
              onChange={() => {
                setIsConcentChecked && setIsConcentChecked((prev) => !prev);
              }}
              className={styles.concentChekcBox}
              color="default"
            />
            <p className={styles.concentDescription}>
              <ConsentMessage />
            </p>
          </div>
        </div>
      )}
      <PrimaryModal
        modalOpen={showModal}
        setModalOpen={setShowModal}
        modalInner={<ConsentPrivacyPolicy setModalOpen={setShowModal} />}
      />
    </div>
  );
};

export default OrderSummary;
