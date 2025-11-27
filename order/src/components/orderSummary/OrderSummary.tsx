import React, { FunctionComponent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  OrderHistoryReceiptDTO,
  orderReceiptDTO,
} from "@root/patient/src/types/MyAccount.types";
import { useRouter } from "next/router";
import {
  getConfirmationReceiptForAssociate,
  getConfirmationReceiptForGuest,
  getConfirmationReceiptForPatient,
} from "@/service/order.service";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  isNumeric,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  useSnackBar,
} from "@/contexts/Snackbar/SnackbarContext";

import styles from "./OrderSummary.module.scss";
import { getDetails } from "@root/host/src/utils/getSessionData";

import { GA_TAG_EVENTS, GA_TAG_VARIABLE_PRODUCT } from "@root/host/src/constants/google-analytics.constants";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { getOrderSummaryPagePayloadForGTM } from "@/utils/gtm.utils";

const CheckoutConfirmationSkeleton = dynamic(
  () => import("host/CheckoutConfirmationSkeleton"),
  {
    ssr: false,
  }
) as FunctionComponent<any>;

const OrderHistoryReceipt = dynamic(
  () => import("patient/OrderHistoryReceipt"),
  { ssr: false, loading: () => <CheckoutConfirmationSkeleton /> }
) as React.FunctionComponent<OrderHistoryReceiptDTO>;

const OrderSummary = () => {
  const { showSnackBar } = useSnackBar();
  const [loading, setLoading] = useState(true);
  const [showJobsheetButton, setShowJobsheetButton] = useState<boolean>(false);
  const [orderCheckoutConfirmationData, setOrderCheckoutConfirmationData] =
    useState<orderReceiptDTO | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage.getItem("userType") === USER_TYPE.ASSOCIATE
    ) {
      setShowJobsheetButton(true);
    } else {
      setShowJobsheetButton(false);
    }
  }, [typeof window !== "undefined" && localStorage.getItem("userType")]);

  const getReceiptHandler = (userType: string) => {
    const orderGroupId = router.query.orderGroupId;
    if (router?.isReady && orderGroupId) {
      if (userType === USER_TYPE.ASSOCIATE && isNumeric.test(orderGroupId as string)) {
        getCheckoutReceiptForAssociate(router.query.orderGroupId as string);
      } else if (userType === USER_TYPE.PATIENT && isNumeric.test(orderGroupId as string)) {
        getCheckoutReceiptForPatient(router.query.orderGroupId as string);
      } else {
        const { orderGroupId } = router.query as {
          orderGroupId: string;
        };
        const id = encodeURIComponent(orderGroupId)
        getCheckoutReceiptForGuest(id);
      }
    } else if (
      typeof window !== "undefined" &&
      localStorage.getItem("orderGroupId")
    ) {
      if (localStorage.getItem("userType") === USER_TYPE.ASSOCIATE) {
        getCheckoutReceiptForAssociate(
          localStorage.getItem("orderGroupId") as string
        );
      } else if (localStorage.getItem("userType") === USER_TYPE.PATIENT) {
        getCheckoutReceiptForPatient(
          localStorage.getItem("orderGroupId") as string
        );
      } else {
        router.replace("/");
      }
    } else {
      router.replace("/");
    }
  };

  useEffect(() => {
    if (!router?.isReady) return;
    getDetails()
      .then((data) => {
        getReceiptHandler(data?.authData?.userType);
      })
      .catch((err) => {
        router.replace("/");
      });
  }, [
    router.query,
    router?.isReady
  ]);

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  const getCheckoutReceiptForAssociate = async (orderGroupId: string) => {
    await getConfirmationReceiptForAssociate(orderGroupId)
      .then((res) => {
        setOrderCheckoutConfirmationData(res.data.Result);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCheckoutReceiptForPatient = async (orderGroupId: string) => {
    await getConfirmationReceiptForPatient(orderGroupId)
      .then((res) => {
        setOrderCheckoutConfirmationData(res.data.Result);
        localStorage.removeItem("orderGroupId");
        setLoading(false);
        const data: any[] = res?.data?.Result?.Products?.Orders.map((order: any) => {
          return order?.OrderLineItems?.map((product: any) => {
            return getOrderSummaryPagePayloadForGTM(product);
          })
        })!;
        const shippingAddress = {
          AddressLine1: res?.data?.Result?.PatientShippingAddress?.AddressLine1,
          AddressLine2: res?.data?.Result?.PatientShippingAddress?.AddressLine2,
          Zipcode: res?.data?.Result?.PatientShippingAddress?.ZipCode,
          City: res?.data?.Result?.PatientShippingAddress?.City,
          State: res?.data?.Result?.PatientShippingAddress?.StateCode,
          County: res?.data?.Result?.PatientShippingAddress?.County,
          Country: res?.data?.Result?.PatientShippingAddress?.CountryCode,
        };
        const paymentObj = {
          transaction_id: res?.data?.Result?.OrderGroupId?.toString(),
          value: Number(res?.data?.Result?.TotalPayment || 0),
          tax: Number(res?.data?.Result?.TotalTax || 0),
          coupon: res?.data?.Result?.Products?.Orders.length ? res?.data?.Result?.Products?.Orders[0]?.Promotions[0]?.Description : '',
          discount: Number(res?.data?.Result?.TotalSavings || 0),
          currency: "USD",
          shipping: Number(res?.data?.Result?.ShippingCharges || 0),
          items: data.flat(),
        };
        AddGTMEvent({
          event: GA_TAG_EVENTS.PURCHASE,
          shipping_address: shippingAddress,
          [GA_TAG_VARIABLE_PRODUCT]: paymentObj,
        });
      })
      .catch((error) => {
        setLoading(false);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCheckoutReceiptForGuest = async (
    orderGroupId: string,
  ) => {
    await getConfirmationReceiptForGuest(
      orderGroupId,
    )
      .then((res) => {
        setOrderCheckoutConfirmationData(res.data.Result);
        localStorage.removeItem("orderGroupId");
        setLoading(false);
        const data: any[] = res?.data?.Result?.Products?.Orders.map((order: any) => {
          return order?.OrderLineItems?.map((product: any) => {
            return getOrderSummaryPagePayloadForGTM(product);
          });
        });
        const shippingAddress = {
          AddressLine1: res?.data?.Result?.PatientShippingAddress?.AddressLine1,
          AddressLine2: res?.data?.Result?.PatientShippingAddress?.AddressLine2,
          Zipcode: res?.data?.Result?.PatientShippingAddress?.ZipCode,
          City: res?.data?.Result?.PatientShippingAddress?.City,
          State: res?.data?.Result?.PatientShippingAddress?.StateCode,
          County: res?.data?.Result?.PatientShippingAddress?.County,
          Country: res?.data?.Result?.PatientShippingAddress?.CountryCode,
        }
        const paymentObj = {
          transaction_id: res?.data?.Result?.OrderGroupId?.toString(),
          value: Number(res?.data?.Result?.TotalPayment || 0),
          tax: Number(res?.data?.Result?.TotalTax || 0),
          coupon: res?.data?.Result?.Products?.Orders.length ? res?.data?.Result?.Products?.Orders[0]?.Promotions[0]?.Description : '',
          discount: Number(res?.data?.Result?.TotalSavings || 0),
          currency: "USD",
          shipping: Number(res?.data?.Result?.ShippingCharges || 0),
          items: data.flat(),
        };
        AddGTMEvent({
          event: GA_TAG_EVENTS.PURCHASE,
          shipping_address: shippingAddress,
          [GA_TAG_VARIABLE_PRODUCT]: paymentObj,
        });
      })
      .catch((error) => {
        setLoading(false);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <React.Fragment>
      <div className={styles.orderSummaryContainer}>
        {loading && <CheckoutConfirmationSkeleton />}
        {orderCheckoutConfirmationData && (
          <div className={styles.order_confirmation_section}>
            <OrderHistoryReceipt
              showPrintButton={true}
              data={orderCheckoutConfirmationData as orderReceiptDTO}
              showPrintJobSheetButton={showJobsheetButton}
              showSnackBar={setSnackBar}
            />
          </div>
        )}
      </div>
    </React.Fragment>
  );
};

export default OrderSummary;
