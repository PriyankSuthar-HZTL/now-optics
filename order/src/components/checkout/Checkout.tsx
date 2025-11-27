import { FORM_ERROR_MESSAGES } from "@/constants/checkout.constants";
import {
  orderTypeCode,
  ShippingModeCode,
} from "@/constants/productDetail.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  getGuestCartDetails,
  getPatientCartDetails,
  getPatientCartDetailsByAssociate,
} from "@/service/cart.service";
import {
  addToggleTaxExemption,
  createPatientWhileCheckout,
  getMyAccountProfileData,
  getPaymentStatus,
  getPaymentToken,
  getQRCodeUrlAgentView,
  getStoreClosingStatus,
  getTerminalStatusByStoreId,
  saveShippingModeForAssociate,
  saveShippingModeForGuest,
  saveShippingModeForPatient,
  submitAssociateOrder,
  submitGuestOrder,
  submitOrder,
  UpdatePatientDetails,
} from "@/service/order.service";
import { CartData, CartOrder } from "@/types/Cart.types";
import {
  AssociateSubmitOrderPayload,
  PatientCreditType,
  SaveShippingModePayloadType,
  billShippingAddressFormData,
  submitGuestResponseDTO,
  toggleTaxExemptionPayloadType,
} from "@/types/Checkout.types";
import { AlertColor, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import cargoTruckImage from "@root/assets/Images/icons/cargo_truck.svg";
import Otp from "@root/host/src/components/authentication/Otp/Otp";
import { Props } from "@root/host/src/components/sidebar/SideBar";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  AppEvents,
  ISD_CODE,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  isEmailValidRegex,
  isMobileNumberValidRegex,
  isNameValidRegex,
  isZipcodeValidRegex,
  USER_TYPE as userTypeConstants,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import i18n from "@root/host/src/language/i18n";
import { updateCartId } from "@root/host/src/store/reducer/cartIdReducer";
import { StoreDetails } from "@root/host/src/types/Intake.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { StoreAddressType } from "@root/host/src/types/SideBar.types";
import {
  getDefaultStoreIdFromLocalStorage,
  getDefaultStoreNumberFromLocalStorage,
  getGuestToLocalStorage,
  normalizeWhitespace,
} from "@root/host/src/utils/common.utils";
import { getDetails } from "@root/host/src/utils/getSessionData";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./Checkout.module.scss";
import AddressForm from "./addressForm/AddressForm";
import ItemsList from "./itemsList/ItemsList";
import OrderSummary from "./orderSummary/OrderSummary";
import PaymentMethod from "./paymentMethod/PaymentMethod";
import {
  callGo,
  onSubmitScarabEvent,
} from "@root/host/src/utils/scarabController.utils";
import {
  GetCartDataForEmarsysGuest,
  GetCartDataForEmarsysPatient,
} from "@root/host/src/service/common.service";
import { CartItem, ModifiedItem } from "@root/host/src/types/nav.types";
import CheckoutSkeleton from "../skeleton_loader/checkout/CheckoutSkeleton";
import { useAppSelector } from "@root/host/src/store/useStore";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const SideBar = dynamic(() => import("host/SideBar"), {
  ssr: false,
}) as React.FunctionComponent<Props>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const Checkout = () => {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [showPhoneOtpModal, setShowPhoneOtpModal] = useState<boolean>(false);
  const [shipTo, setShipTo] = useState<string>("");
  const [userData, setUserData] = useState<any>(undefined);
  const [clientToken, setClientToken] = useState<string | null>(null);
  const [instance, setInstance] = useState<any | null>(null);
  const [cartOrders, setCartOrders] = useState<CartOrder[] | null>(null);
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [creditInput, setCreditInput] = useState<PatientCreditType>({
    value: "",
    error: false,
    errorMessage: "",
  });
  const [eyeExamCredit, setEyeExamCredit] = useState<PatientCreditType>({
    value: "",
    error: false,
    errorMessage: "",
  });
  const [isSameBillingAddress, setIsSameBillingAddress] =
    useState<boolean>(true);
  const [hasFormError, setHasFormError] = useState<boolean>(false);
  const [storeDetails, setStoreDetails] = useState<StoreDetails | null>(null);

  const [addressData, setAddressData] = useState<billShippingAddressFormData>({
    firstName: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_FIRSTNAME,
    },
    lastName: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_LASTNAME,
    },
    mobile: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_NUMBER,
    },
    email: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_EMAIL,
    },
    addressLine1: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
    },
    addressLine2: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS2,
    },
    zipcode: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_ZIPCODE,
    },

    city: {
      value: "",
      error: false,
      errorMessage: "",
    },
    state: {
      value: "",
      error: false,
      errorMessage: "",
    },
    county: {
      value: "",
      error: false,
      errorMessage: "",
    },

    country: {
      value: "",
      error: false,
      errorMessage: "",
    },
    gender: {
      value: "",
      error: false,
      errorMessage: "",
    },
    dob: {
      value: "",
      error: false,
      errorMessage: FORM_ERROR_MESSAGES.INVALID_DOB,
    },
  });

  const [billingAddressData, setBillingAddressData] =
    useState<billShippingAddressFormData>({
      firstName: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_FIRSTNAME,
      },
      lastName: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_LASTNAME,
      },
      mobile: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_NUMBER,
      },
      email: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_EMAIL,
      },
      addressLine1: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS1,
      },
      addressLine2: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_ADDRESS2,
      },
      zipcode: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_ZIPCODE,
      },
      city: {
        value: "",
        error: false,
        errorMessage: "",
      },
      state: {
        value: "",
        error: false,
        errorMessage: "",
      },
      county: {
        value: "",
        error: false,
        errorMessage: "",
      },
      country: {
        value: "",
        error: false,
        errorMessage: "",
      },
      gender: {
        value: "",
        error: false,
        errorMessage: "",
      },
      dob: {
        value: "",
        error: false,
        errorMessage: FORM_ERROR_MESSAGES.INVALID_DOB,
      },
    });
  const { showSnackBar } = useSnackBar();
  const [waitingStoreChangeForPickup, setWaitingStoreChangeForPickup] =
    useState(false);
  const router = useRouter();
  const loading = useAxiosLoader();
  const [isLoading, setIsLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);
  const [taxExemptValue, setTaxExemptValue] = useState(false);
  const hasPageBeenRendered = useRef(false);
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [storeNumber, setStoreNumber] = React.useState<number | null>(null);
  const [sideBarOC, setSideBarOC] = useState(false);
  // TODO : added for store prices
  // const [storePricesData, setStorePricesData] = React.useState<
  //   GetStorePricesResponse[] | null
  // >(null);
  const [storeClosingStatus, setStoreClosingStatus] =
    React.useState<boolean>(true);
  const [cartpaymentStatus, setCartPaymentStatus] = React.useState(false);
  const [terminalStatus, setTerminalStatus] = React.useState(false);
  const [showShipRadioBtn, setShowShipRadioBtn] = React.useState(false);
  const [storeClosingAPiCall, setStoreClosingAPiCall] = React.useState(false);
  const [enableRetryPayment, setEnableRetryPayment] = React.useState(true);
  const dispatch = useDispatch();
  const [seconds, setSeconds] = React.useState(5);
  const [selectedUserByAssociate, setSelectedUserByAssociate] = useState<
    string | null
  >(null);
  const [patientCartDataEmarsys, setPatientCartDataEmarsys] =
    useState<ModifiedItem[]>();
  const [guestCartDataEmarsys, setGuestCartDataEmarsys] =
    useState<ModifiedItem[]>();
  const [isConcentChecked, setIsConcentChecked] = useState<boolean>(false);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const [isAgentView, setIsAgentView] = useState<boolean>(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [disablePaymentMethod, setDisablePaymentMethod] =
    useState<boolean>(false);
  const [cartHasEasyReorderSubscription, setCartHasEasyReorderSubscription] =
    useState<boolean>(false);
  const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    if (cartOrders && EASY_REORDER_ENABLE === "true") {
      const hasEasyReorderSubscription = cartOrders.some(
        (item) =>
          item.IsSubscriptionOrder === true &&
          item.OrderSubscriptionFrequency !== null
      );
      setCartHasEasyReorderSubscription(hasEasyReorderSubscription);
    }
  }, [cartOrders]);

  useEffect(() => {
    if (userData?.userType === userTypeConstants.ASSOCIATE && isAgent) {
      setIsAgentView(true);
      setShipTo(ShippingModeCode.SHIPPING_TO_PATIENT);
    } else {
      setIsAgentView(false);
    }
  }, [userData?.userType, isAgent]);

  useEffect(() => {
    if (userData && userData.PatientId) {
      getUserProfileMarketingConsent();
    }
  }, [userData]);

  const getUserProfileMarketingConsent = async () => {
    const userprofile = await getMyAccountProfileData(
      parseInt(userData.PatientId)
    );
    if (userprofile && userprofile.data && userprofile.data.Result) {
      setUserProfile(userprofile.data.Result);
      setIsConcentChecked(userprofile.data.Result.IsMarketingConsent);
    }
  };

  const getPatientIdWhileCheckoutGuest = async (
    phoneOtp?: string
  ): Promise<any> => {
    try {
      const captchaToken = await fetchRecaptchaToken(
        "Create_Patient_While_Checkout"
      );
      const payload = {
        firstName: addressData.firstName.value,
        lastName: addressData.lastName.value,
        mobilenumber: addressData.mobile.value,
        gender: addressData.gender.value,
        dateOfBirth: addressData.dob.value,
        email: addressData.email.value,
        isdCode: ISD_CODE,
        zipCode: addressData.zipcode.value,
        Otp: phoneOtp ? phoneOtp : "",
        CreatedAtStoreId: storeId
          ? (storeId as string)
          : (getDefaultStoreIdFromLocalStorage().toString()),
        IsMarketingConsent: isConcentChecked,
      };
      const res = await createPatientWhileCheckout(payload, captchaToken);
      return res.data.Result;
    } catch (error: any) {
      showSnackBar(
        error.response
          ? error.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  React.useEffect(() => {
    let interval: any = null;
    if (seconds > 0) {
      interval = setInterval(() => {
        setSeconds(seconds - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [seconds]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
      setStoreNumber(
        JSON.parse(localStorage?.getItem("selectedStore") as string)
          ?.StoreNumber
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  const handleFocusAndLoad = () => {
    if (
      userData?.userType === USER_TYPE.ASSOCIATE &&
      router.query &&
      typeof window !== "undefined" &&
      localStorage.getItem("CurrentSelectedPatient")
    ) {
      const storedPatient = localStorage.getItem("CurrentSelectedPatient");

      if (storedPatient) {
        const { Id, storeCartId } = JSON.parse(storedPatient);

        if (
          router.query.patientId !== Id ||
          router.query.cartId !== storeCartId
        ) {
          localStorage.setItem(
            "CurrentSelectedPatient",
            JSON.stringify({
              storeCartId: router.query.cartId,
              Id: router.query.patientId,
            })
          );
        }

        setSelectedUserByAssociate(
          localStorage.getItem("CurrentSelectedPatient")
        );
      }
    }
  };

  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      handleFocusAndLoad();
    }
  };

  useEffect(() => {
    handleFocusAndLoad();

    window.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [router.query, userData]);

  useEffect(() => {
    localStorage.removeItem("CurrentSelectedPatientName");
    setIsLoading(true);
    getDetails()
      .then(function (data) {
        setIsLoading(false);
        setUserData(data?.authData);
      })
      .catch((err) => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (storeId && userData?.userType === USER_TYPE.ASSOCIATE) {
      getStoreClosingStatusByStoreId();
    }
    // TODO : added for store prices
    // if (storeId) {
    //   getStoreShippingPrices();
    // }
  }, [storeId, storeClosingAPiCall]);

  useEffect(() => {
    if (storeId && userData?.userType === USER_TYPE.ASSOCIATE) {
      getTerminalStatus();
    }
  }, [storeId]);

  const getStoreClosingStatusByStoreId = async () => {
    await getStoreClosingStatus(storeId as string)
      .then((res) => {
        setStoreClosingStatus(res.data.Result);
        if (!res.data.Result) {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    const guestCartId = getGuestToLocalStorage();
    if (!userData?.userType && !guestCartId) {
      setInitialLoading(false);
    }
  }, []);

  const getCartData = () => {
    setIsLoading(true);
    const selectedStore = localStorage.getItem("selectedStore");
    const guestCartId = getGuestToLocalStorage();
    if (userData?.userType === USER_TYPE.PATIENT) {
      const selectedStoreNumber = storeNumber
        ? storeNumber
        : getDefaultStoreNumberFromLocalStorage();
      getPatientCartDetails(userData?.PatientId, Number(selectedStoreNumber))
        .then((res) => {
          setCartData(res?.data?.Result);
          setCartOrders(res?.data?.Result?.CartOrders);
          setIsLoading(false);
          setCreditInput({
            ...creditInput,
            value: res?.data?.Result?.AppliedPatientCreditAmount,
          });
          setInitialLoading(false);
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setInitialLoading(false);
        });
    } else if (
      userData?.userType === USER_TYPE.ASSOCIATE &&
      selectedStore &&
      selectedUserByAssociate &&
      JSON.parse(selectedUserByAssociate).storeCartId
    ) {
      let cartId = JSON.parse(selectedUserByAssociate).storeCartId;
      getPatientCartDetailsByAssociate(cartId, storeNumber, isAgent)
        .then((res) => {
          setCartData(res?.data?.Result);
          setCartOrders(res?.data?.Result?.CartOrders);
          setIsLoading(false);
          setEnableRetryPayment(res?.data?.Result?.EnableRetryPayment);
          setDisablePaymentMethod(!res?.data?.Result?.EnableRetryPayment);
          setCreditInput({
            ...creditInput,
            value: res?.data?.Result?.AppliedPatientCreditAmount,
          });
          setEyeExamCredit({
            ...creditInput,
            value: res?.data?.Result?.ExamCreditAmount,
          });
          if (res?.data?.Result?.EnableRetryPayment === true) {
            setSeconds(5);
          }
          setInitialLoading(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setIsLoading(false);
          setInitialLoading(false);
        });
    } else if (!userData && guestCartId) {
      getGuestCartDetails(guestCartId)
        .then((res) => {
          setCartData(res?.data?.Result);
          setCartOrders(res?.data?.Result?.CartOrders);
          setIsLoading(false);
          setInitialLoading(false);
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setInitialLoading(false);
        });
    }
  };

  const handleTaxExemption = async () => {
    const payload: toggleTaxExemptionPayloadType = {
      cartId: Number(cartData?.Id),
      isTaxExempt: taxExemptValue,
    };
    const token = await fetchRecaptchaToken("Add_Toggle_Tax_Exception");
    await addToggleTaxExemption(payload, token)
      .then((res) => {
        setCartData(res?.data?.Result);
        setCartOrders(res?.data?.Result?.CartOrders);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (hasPageBeenRendered.current && taxExemptValue !== null) {
      handleTaxExemption();
    }
    hasPageBeenRendered.current = true;
  }, [taxExemptValue]);
  /**
   *  Get token for brain tree
   * @param user
   */
  const getToken = () => {
    getPaymentToken(userData?.userType)
      .then((res) => {
        setClientToken(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCartPaymentStatus = async () => {
    setIsLoading(true);
    await getPaymentStatus(cartData?.Id as string)
      .then((res) => {
        setIsLoading(false);
        if (isAgentView) {
          dispatch(updateCartId(cartData?.Id as string));
          if (res.data.Result.OrderGroupId > 0) {
            localStorage.setItem(
              "orderGroupId",
              JSON.stringify(res.data.Result.OrderGroupId)
            );
            localStorage.setItem("userType", userData?.userType);
            localStorage.removeItem("pofForm");
            window.dispatchEvent(new Event(AppEvents.SET_DEFAULT_STORE));
            router.push({
              pathname: "/checkout-confirmation",
              query: {
                orderGroupId: res.data.Result.OrderGroupId,
              },
            });
          } else {
            showSnackBar(
              res.data.Result.Status,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
        } else if (
          res.data.Result.EnableRetryPayment === false &&
          res.data.Result.OrderGroupId <= 0
        ) {
          setEnableRetryPayment(false);
          setDisablePaymentMethod(true);
          setSeconds(5);
        } else if (
          res.data.Result.EnableRetryPayment === true &&
          res.data.Result.OrderGroupId <= 0
        ) {
          setEnableRetryPayment(true);
          setDisablePaymentMethod(false);
        } else if (res.data.Result.OrderGroupId > 0) {
          localStorage.setItem(
            "orderGroupId",
            JSON.stringify(res.data.Result.OrderGroupId)
          );
          localStorage.setItem("userType", userData?.userType);
          localStorage.removeItem("pofForm");
          router.push({
            pathname: "/checkout-confirmation",
            query: {
              orderGroupId: res.data.Result.OrderGroupId,
            },
          });
        }
      })
      .catch((err) => {
        setIsLoading(false);
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getTerminalStatus = async () => {
    await getTerminalStatusByStoreId(storeId as string)
      .then((res) => {
        setTerminalStatus(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const addShippingMode = async (
    data: SaveShippingModePayloadType,
    store?: StoreAddressType
  ) => {
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      await saveShippingModeForAssociate(data)
        .then((res) => {
          if (isAgentView && sideBarOC) {
            if (storeDetails && storeDetails?.Id === store?.Id) {
              setShipTo(ShippingModeCode.PICKUP);
            } else if (!storeDetails || storeDetails.Id !== store?.Id) {
              window.localStorage.setItem(
                "selectedStore",
                JSON.stringify(store)
              );
              window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
              setSideBarOC(false);
              setShipTo(ShippingModeCode.PICKUP);
            }
            showSnackBar(
              res.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          setCartData(res.data.Result);
          setCartOrders(res.data.Result.CartOrders);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken("Shipping_Mode_For_Patient");
      await saveShippingModeForPatient(data, token)
        .then((res) => {
          if (sideBarOC) {
            if (storeDetails && storeDetails?.Id === store?.Id) {
              setShipTo(ShippingModeCode.PICKUP);
            } else if (!storeDetails || storeDetails.Id !== store?.Id) {
              window.localStorage.setItem(
                "selectedStore",
                JSON.stringify(store)
              );
              window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
              setSideBarOC(false);
              setShipTo(ShippingModeCode.PICKUP);
            }
          }
          setCartData(res.data.Result);
          setCartOrders(res.data.Result.CartOrders);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      const token = await fetchRecaptchaToken("Shipping_Mode_For_Guest");
      await saveShippingModeForGuest(data, token)
        .then((res) => {
          if (sideBarOC) {
            if (storeDetails && storeDetails?.Id === store?.Id) {
              setShipTo(ShippingModeCode.PICKUP);
            } else if (!storeDetails || storeDetails.Id !== store?.Id) {
              window.localStorage.setItem(
                "selectedStore",
                JSON.stringify(store)
              );
              window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
              setSideBarOC(false);
              setShipTo(ShippingModeCode.PICKUP);
            }
          }
          setCartData(res.data.Result);
          setCartOrders(res.data.Result.CartOrders);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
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

  useEffect(() => {
    if (shipTo && shipTo !== cartData?.ShippingModeCode && cartData?.Id) {
      const payload: SaveShippingModePayloadType = {
        cartId: Number(cartData?.Id),
        ShippingModeCode: shipTo,
        IsAgentView: isAgentView,
      };
      addShippingMode(payload);
    }
  }, [shipTo, cartData?.Id]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage.getItem("isMergeGuestCartFlow")
    ) {
      localStorage.removeItem("isMergeGuestCartFlow");
    } else {
      getCartData();
    }
  }, [userData, selectedUserByAssociate]);

  useEffect(() => {
    if (
      userData?.userType === USER_TYPE.PATIENT ||
      (!userData && getGuestToLocalStorage())
    ) {
      getToken();
    }
  }, [userData]);

  useEffect(() => {
    window.addEventListener(AppEvents.UPDATE_SESSION, () => {
      setIsLoading(true);
      getDetails()
        .then(function (data) {
          setIsLoading(false);
          setUserData(data?.authData);
        })
        .catch((err) => {
          setIsLoading(false);
        });
    });

    return () => {
      window.removeEventListener(AppEvents.UPDATE_SESSION, () => {});
    };
  }, []);

  useEffect(() => {
    if (userData && userData?.userType === USER_TYPE.PATIENT) {
      GetCartDataForEmarsysPatient(userData?.PatientId as unknown as string)
        .then((res) => {
          if (res.data) {
            const patientCartData: CartItem[] = res.data.Result;
            const modifiedData: ModifiedItem[] = patientCartData.map(
              ({ Item, Price, Quantity }) => ({
                item: Item,
                price: Price,
                quantity: Quantity,
              })
            );
            setPatientCartDataEmarsys(modifiedData);
          } else {
            setPatientCartDataEmarsys([]);
          }
        })
        .catch((err) => {
          setPatientCartDataEmarsys([]);
        });
    } else if (!userData && getGuestToLocalStorage()) {
      GetCartDataForEmarsysGuest(getGuestToLocalStorage() as string)
        .then((res) => {
          if (res.data) {
            const guestCartData: CartItem[] = res.data.Result;
            const modifiedData: ModifiedItem[] = guestCartData.map(
              ({ Item, Price, Quantity }) => ({
                item: Item,
                price: Price,
                quantity: Quantity,
              })
            );
            setGuestCartDataEmarsys(modifiedData);
          } else {
            setGuestCartDataEmarsys([]);
          }
        })
        .catch((err) => {
          setGuestCartDataEmarsys([]);
        });
    }
  }, [userData]);

  const orderAnalytics = async (
    productId: number,
    variantId: number,
    quantity: number,
    price: number
  ) => {
    const payload = {
      pid: `${productId}`,
      variantId: `${variantId || ""}`,
      qty: `${quantity}`,
      price: `${price}`,
    };
    const Unbxd: IUnbxd | null = getUnbxd();

    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("order", payload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  };

  const updatePatientDetails = async () => {
    if (userProfile) {
      const payload = {
        FirstName: userProfile.FirstName,
        LastName: userProfile.LastName,
        Dob: userProfile?.Dob,
        Email: userProfile?.Email,
        GenderCode: userProfile.GenderCode,
        StoreId: userData.StoreId,
        Id: userProfile?.Id,
        PreferredLanguageCode: userProfile?.PreferredLanguageCode,
        PrimaryPhoneNo: {
          IsdCode: userProfile?.PrimaryPhoneNo.IsdCode,
          PhoneNumber: userProfile?.PrimaryPhoneNo.PhoneNumber,
        },
        IsMarketingConsent: isConcentChecked,
      };
      const recaptchaToken = await fetchRecaptchaToken(
        "Update_Patient_Details"
      );

      return UpdatePatientDetails(payload, recaptchaToken);
    }
  };

  const getQRCodeUrlForAgentView = async (
    associateClickOnProcess?: boolean
  ) => {
    let payload: AssociateSubmitOrderPayload = {
      CartId: cartData?.Id as string,
      IsUserClickedOnProcess: associateClickOnProcess as boolean,
      IsPreSale: true,
      PatientCreditAmount: Number(creditInput.value),
      EyeExamCreditAmount: Number(eyeExamCredit.value),
      ShippingAddress:
        shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
        (shipTo === ShippingModeCode.PICKUP && cartHasEasyReorderSubscription)
          ? addressData.addressLine1 && {
              AddressLine1: addressData.addressLine1.value,
              AddressLine2: addressData.addressLine2.value,
              Zipcode: addressData.zipcode.value,
              City: addressData.city.value,
              State: addressData.state.value,
              County: addressData.county.value,
              Country: addressData.country.value,
            }
          : null,
      BillingAddress:
        shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
        (shipTo === ShippingModeCode.PICKUP && cartHasEasyReorderSubscription)
          ? billingAddressData.addressLine1 && !isSameBillingAddress
            ? {
                AddressLine1: billingAddressData.addressLine1.value,
                AddressLine2: billingAddressData.addressLine2.value,
                Zipcode: billingAddressData.zipcode.value,
                City: billingAddressData.city.value,
                State: billingAddressData.state.value,
                County: billingAddressData.county.value,
                Country: billingAddressData.country.value,
              }
            : null
          : null,
      IsBillingAddressSameAsShippingAddress:
        shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
        (shipTo === ShippingModeCode.PICKUP && cartHasEasyReorderSubscription)
          ? isSameBillingAddress
          : null,
      ShippingModeCode: shipTo,
      StoreId: Number(storeId),
      IsSmsInvoice: true,
      EventId: localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null,
    };
    await getQRCodeUrlAgentView(payload)
      .then((res) => {
        setQrCodeUrl(res.data.Result.smsPaymentUrl);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handlePayment = async (
    associateClickOnProcess?: boolean,
    otp?: string
  ) => {
    const newShippingFormValues = validateFormValues(addressData);
    const newBillingFormValues = validateFormValues(billingAddressData);
    setAddressData(newShippingFormValues);
    setBillingAddressData(newBillingFormValues);
    if (
      !newShippingFormValues.addressLine1.error &&
      !newShippingFormValues.zipcode.error &&
      !newBillingFormValues.addressLine1.error &&
      !newBillingFormValues.zipcode.error &&
      !newShippingFormValues.city.error &&
      !newBillingFormValues.city.error &&
      !creditInput.error &&
      !eyeExamCredit.error
    ) {
      if (isAgentView) {
        getQRCodeUrlForAgentView(associateClickOnProcess);
      } else if (userData?.userType === USER_TYPE.ASSOCIATE) {
        let payload: AssociateSubmitOrderPayload = {
          CartId: cartData?.Id as string,
          IsUserClickedOnProcess: associateClickOnProcess as boolean,
          IsPreSale: true,
          PatientCreditAmount: Number(creditInput.value),
          EyeExamCreditAmount: Number(eyeExamCredit.value),
          ShippingAddress:
            shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
            (shipTo === ShippingModeCode.PICKUP &&
              cartHasEasyReorderSubscription)
              ? addressData.addressLine1 && {
                  AddressLine1: normalizeWhitespace(
                    addressData.addressLine1.value
                  ),
                  AddressLine2: normalizeWhitespace(
                    addressData.addressLine2.value
                  ),
                  Zipcode: addressData.zipcode.value,
                  City: addressData.city.value,
                  State: addressData.state.value,
                  County: addressData.county.value,
                  Country: addressData.country.value,
                }
              : null,
          BillingAddress:
            shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
            (shipTo === ShippingModeCode.PICKUP &&
              cartHasEasyReorderSubscription)
              ? billingAddressData.addressLine1 && !isSameBillingAddress
                ? {
                    AddressLine1: normalizeWhitespace(
                      billingAddressData.addressLine1.value
                    ),
                    AddressLine2: normalizeWhitespace(
                      billingAddressData.addressLine2.value
                    ),
                    Zipcode: billingAddressData.zipcode.value,
                    City: billingAddressData.city.value,
                    State: billingAddressData.state.value,
                    County: billingAddressData.county.value,
                    Country: billingAddressData.country.value,
                  }
                : null
              : null,
          IsBillingAddressSameAsShippingAddress:
            shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
            (shipTo === ShippingModeCode.PICKUP &&
              cartHasEasyReorderSubscription)
              ? isSameBillingAddress
              : null,
          ShippingModeCode: shipTo,
          StoreId: Number(storeId),
        };
        submitAssociateOrder(payload)
          .then((res: any) => {
            dispatch(updateCartId(cartData?.Id as string));
            getCartPaymentStatus();
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (userData?.userType === USER_TYPE.PATIENT) {
        setIsLoading(true);
        try {
          let paymentNonce = null;
          if (
            cartData?.TotalPatientResponsibility !==
            cartData?.AppliedPatientCreditAmount
          ) {
            paymentNonce = await instance.requestPaymentMethod();
          }
          const storeNumber =
            shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
              ? getDefaultStoreNumberFromLocalStorage()
              : storeDetails!.StoreNumber;
          const submitPayload = {
            CartId: cartData?.Id,
            PatientCreditAmount: Number(creditInput.value),
            ShippingAddress:
              shipTo === "ShippingToPatient" ||
              (shipTo === ShippingModeCode.PICKUP &&
                cartHasEasyReorderSubscription)
                ? addressData.addressLine1 && {
                    AddressLine1: normalizeWhitespace(
                      addressData.addressLine1.value
                    ),
                    AddressLine2: normalizeWhitespace(
                      addressData.addressLine2.value
                    ),
                    Zipcode: addressData.zipcode.value,
                    City: addressData.city.value,
                    State: addressData.state.value,
                    County: addressData.county.value,
                    Country: addressData.country.value,
                  }
                : null,
            BillingAddress:
              shipTo === "ShippingToPatient" ||
              (shipTo === ShippingModeCode.PICKUP &&
                cartHasEasyReorderSubscription)
                ? billingAddressData.addressLine1 && !isSameBillingAddress
                  ? {
                      AddressLine1: normalizeWhitespace(
                        billingAddressData.addressLine1.value
                      ),
                      AddressLine2: normalizeWhitespace(
                        billingAddressData.addressLine2.value
                      ),
                      Zipcode: billingAddressData.zipcode.value,
                      City: billingAddressData.city.value,
                      State: billingAddressData.state.value,
                      County: billingAddressData.county.value,
                      Country: billingAddressData.country.value,
                    }
                  : null
                : null,
            IsBillingAddressSameAsShippingAddress: isSameBillingAddress,
            PaymentMethodNonce: paymentNonce ? paymentNonce?.nonce : null,
            ShippingModeCode: shipTo,
            EventId: localStorage.getItem("GuidedSalesEventId")
              ? localStorage.getItem("GuidedSalesEventId")
              : null,
          };
          await updatePatientDetails();
          const token = await fetchRecaptchaToken("Submit_Order");
          submitOrder(submitPayload, storeNumber, token)
            .then((res: any) => {
              setIsLoading(false);
              localStorage.setItem(
                "orderGroupId",
                JSON.stringify(res?.data?.Result?.Id)
              );
              localStorage.setItem("userType", userData?.userType);
              onSubmitScarabEvent("cart", []);
              onSubmitScarabEvent("purchase", {
                orderId: res.data.Result.Id,
                items: patientCartDataEmarsys as ModifiedItem[],
              });
              callGo();
              dispatch(updateCartId(cartData?.Id as string));
              router.push({
                pathname: "/checkout-confirmation",
                query: {
                  orderGroupId: res?.data?.Result?.Id,
                },
              });

              cartOrders
                ?.filter(
                  (cartOrder) =>
                    cartOrder.OrderTypeCode !== orderTypeCode.WARRANTY.code
                )
                .map((cartOrder: CartOrder) => {
                  const pid = cartOrder?.LineItems[0]?.MasterProductId;
                  const variantId = cartOrder?.LineItems[0]?.ProductVariantId;
                  const qty = cartOrder?.LineItems[0]?.Quantity;
                  const price = cartOrder?.TotalRetail;
                  orderAnalytics(Number(pid), variantId, qty, price);
                });
            })
            .catch((err) => {
              setIsLoading(false);
              showSnackBar(
                err.response
                  ? err?.response?.data?.Error?.Message
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            });
        } catch (error: any) {
          setIsLoading(false);
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      } else if (
        !userData &&
        !newBillingFormValues.firstName.error &&
        !newBillingFormValues.lastName.error &&
        !newBillingFormValues.email.error &&
        !newBillingFormValues.mobile.error &&
        !newShippingFormValues.dob.error &&
        !newBillingFormValues.dob.error &&
        !newShippingFormValues.firstName.error &&
        !newShippingFormValues.lastName.error &&
        !newShippingFormValues.email.error &&
        !newShippingFormValues.mobile.error
      ) {
        setIsLoading(true);
        try {
          const { nonce } = await instance.requestPaymentMethod();
          const result = await getPatientIdWhileCheckoutGuest(otp);
          let patientId;
          if (result && result?.PatientId) {
            patientId = result?.PatientId;
          } else if (result && result?.IsOtpGenerated) {
            setShowPhoneOtpModal(true);
            setIsLoading(false);
            return;
          }
          if (!patientId) {
            setIsLoading(false);
            return;
          }
          const storeNumber =
            shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
              ? getDefaultStoreNumberFromLocalStorage()
              : storeDetails!.StoreNumber;
          const submitPayload = {
            firstName: addressData.firstName.value,
            patientId: patientId,
            lastName: addressData.lastName.value,
            mobileNumber: addressData.mobile.value,
            gender: addressData.gender.value,
            dateOfBirth: addressData.dob.value,
            email: addressData.email.value,
            isdCode: ISD_CODE,
            cartId: getGuestToLocalStorage(),
            patientCreditAmount: 0,
            zipcode: billingAddressData.zipcode.value,
            shippingAddress:
              shipTo === "ShippingToPatient" ||
              (shipTo === ShippingModeCode.PICKUP &&
                cartHasEasyReorderSubscription)
                ? addressData.addressLine1 && {
                    AddressLine1: normalizeWhitespace(
                      addressData.addressLine1.value
                    ),
                    AddressLine2: normalizeWhitespace(
                      addressData.addressLine2.value
                    ),
                    Zipcode: addressData.zipcode.value,
                    City: addressData.city.value,
                    State: addressData.state.value,
                    County: addressData.county.value,
                    Country: addressData.country.value,
                  }
                : null,
            billingAddress:
              shipTo === "ShippingToPatient" ||
              (shipTo === ShippingModeCode.PICKUP &&
                cartHasEasyReorderSubscription)
                ? billingAddressData.addressLine1 && !isSameBillingAddress
                  ? {
                      AddressLine1: normalizeWhitespace(
                        billingAddressData.addressLine1.value
                      ),
                      AddressLine2: normalizeWhitespace(
                        billingAddressData.addressLine2.value
                      ),
                      Zipcode: billingAddressData.zipcode.value,
                      City: billingAddressData.city.value,
                      State: billingAddressData.state.value,
                      County: billingAddressData.county.value,
                      Country: billingAddressData.country.value,
                    }
                  : null
                : null,
            isBillingAddressSameAsShippingAddress: isSameBillingAddress,
            paymentMethodNonce: nonce,
            shippingModeCode: shipTo,
            EventId: localStorage.getItem("GuidedSalesEventId")
              ? localStorage.getItem("GuidedSalesEventId")
              : null,
          };
          const token = await fetchRecaptchaToken("Submit_Guest_Order");
          submitGuestOrder(submitPayload, storeNumber, token)
            .then((res: submitGuestResponseDTO) => {
              setIsLoading(false);
              localStorage.setItem(
                "orderGroupId",
                JSON.stringify(res?.data?.Result?.Id)
              );
              localStorage.setItem("userType", userData?.userType);
              onSubmitScarabEvent("cart", []);
              onSubmitScarabEvent("purchase", {
                orderId: res.data.Result.Id as unknown as string,
                items: guestCartDataEmarsys as ModifiedItem[],
              });
              callGo();
              localStorage.removeItem("guestCartId");
              dispatch(updateCartId(cartData?.Id as string));
              router.push({
                pathname: "/checkout-confirmation",
                query: {
                  orderGroupId: res?.data?.Result?.Id,
                },
              });
              cartOrders
                ?.filter(
                  (cartOrder) =>
                    cartOrder.OrderTypeCode !== orderTypeCode.WARRANTY.code
                )
                .map((cartOrder: CartOrder) => {
                  const pid = cartOrder?.LineItems[0]?.MasterProductId;
                  const variantId = cartOrder?.LineItems[0]?.ProductVariantId;
                  const qty = cartOrder?.LineItems[0]?.Quantity;
                  const price = cartOrder?.TotalRetail;
                  orderAnalytics(Number(pid), variantId, qty, price);
                });
            })
            .catch((err) => {
              setIsLoading(false);
              showSnackBar(
                err.response
                  ? err?.response?.data?.Error?.Message
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            });
        } catch (error: any) {
          setIsLoading(false);
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      }
    }
  };

  const handleaddressTypeChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = (event.target as HTMLInputElement).value;
    if (value === ShippingModeCode.SHIPPING_TO_PATIENT) {
      if (isAgent) {
        window.dispatchEvent(new Event(AppEvents.SET_DEFAULT_STORE));
      }
      setShipTo((event.target as HTMLInputElement).value);
    } else if (value === ShippingModeCode.PICKUP) {
      if (isAgent) {
        setWaitingStoreChangeForPickup(true);
        setSideBarOC(true);
      } else {
        if (userData?.userType !== USER_TYPE.ASSOCIATE) {
          setSideBarOC(true);
        } else if (storeDetails) {
          setShipTo((event.target as HTMLInputElement).value);
        } else {
          setWaitingStoreChangeForPickup(true);
          setSideBarOC(true);
        }
      }
    }
  };

  const updateStoreDetails = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (storeDetails) {
      setStoreDetails(JSON.parse(storeDetails));
      if (waitingStoreChangeForPickup) {
        setShipTo(ShippingModeCode.PICKUP);
        setWaitingStoreChangeForPickup(false);
      }
    }
  };

  const handleShippingModeOnStoreChangeForCustomer = (
    store: StoreAddressType
  ) => {
    const data: SaveShippingModePayloadType = {
      cartId: Number(cartData?.Id),
      ShippingModeCode: ShippingModeCode.PICKUP,
      StoreId: store.Id,
      IsAgentView: isAgentView,
    };
    addShippingMode(data, store);
  };

  const validateFormValues = (formValues: billShippingAddressFormData) => {
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (
        !currentValue &&
        currentField === "addressLine1" &&
        (shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
          (shipTo === ShippingModeCode.PICKUP &&
            cartHasEasyReorderSubscription))
      ) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else if (
        currentField === "zipcode" &&
        (shipTo === ShippingModeCode.SHIPPING_TO_PATIENT ||
          (shipTo === ShippingModeCode.PICKUP &&
            cartHasEasyReorderSubscription))
      ) {
        if (currentValue === "") {
          newFormValues.zipcode.errorMessage = ERROR_MESSAGE.ZIP_CODE;
          newFormValues.zipcode.error = true;
        } else if (
          !isZipcodeValidRegex.test(currentValue as string) &&
          currentValue !== ""
        ) {
          newFormValues.zipcode.errorMessage = ERROR_MESSAGE.INVALID_ZIPCODE;
          newFormValues.zipcode.error = true;
        } else {
          newFormValues.zipcode.error = false;
        }
      } else if (
        currentField === "zipcode" &&
        !userData &&
        shipTo === ShippingModeCode.PICKUP
      ) {
        if (currentValue === "") {
          newFormValues.zipcode.errorMessage = ERROR_MESSAGE.ZIP_CODE;
          newFormValues.zipcode.error = true;
        } else if (
          !isZipcodeValidRegex.test(currentValue as string) &&
          currentValue !== ""
        ) {
          newFormValues.zipcode.errorMessage = ERROR_MESSAGE.INVALID_ZIPCODE;
          newFormValues.zipcode.error = true;
        } else {
          newFormValues.zipcode.error = false;
        }
      } else if (currentField === "city" && currentValue === "") {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: shipTo === ShippingModeCode.SHIPPING_TO_PATIENT,
          },
        };
      } else if (!userData) {
        if (
          currentField === "firstName" &&
          !isNameValidRegex.test(currentValue)
        ) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
        if (
          currentField === "lastName" &&
          !isNameValidRegex.test(currentValue)
        ) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
        if (currentField === "email" && !isEmailValidRegex.test(currentValue)) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
        if (
          currentField === "mobile" &&
          !isMobileNumberValidRegex.test(currentValue)
        ) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
        if (!currentValue && currentField === "gender") {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
        if (
          (!currentValue || !dayjs(currentValue).isValid()) &&
          currentField === "dob"
        ) {
          newFormValues = {
            ...newFormValues,
            [currentField]: {
              ...newFormValues[currentField as keyof typeof formValues],
              error:
                shipTo === ShippingModeCode.SHIPPING_TO_PATIENT
                  ? true
                  : shipTo === ShippingModeCode.PICKUP && !userData
                  ? true
                  : false,
            },
          };
        }
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    return newFormValues;
  };

  const handleBackButtonClick = () => {
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      if (!enableRetryPayment) {
        return;
      }
      router.push(
        `/cart?patientId=${cartData?.PatientId}&cartId=${cartData?.Id}`
      );
    } else {
      router.push("/cart");
    }
  };

  useEffect(() => {
    if (userData?.userType === userTypeConstants.ASSOCIATE && isAgentView) {
      setShipTo(ShippingModeCode.SHIPPING_TO_PATIENT);
    } else if (cartData?.ShippingModeCode) {
      setShipTo(cartData?.ShippingModeCode);
    } else if (cartData) {
      if (
        cartData?.IsPickupAtStoreEnabled &&
        cartData?.IsShipToPatientEnabled
      ) {
        if (userData?.userType === userTypeConstants.ASSOCIATE) {
          setShipTo(ShippingModeCode.PICKUP);
        } else {
          setShipTo(ShippingModeCode.SHIPPING_TO_PATIENT);
        }
      } else if (
        cartData?.IsPickupAtStoreEnabled &&
        !cartData?.IsShipToPatientEnabled
      ) {
        setShipTo(ShippingModeCode.PICKUP);
      } else if (
        cartData?.IsShipToPatientEnabled &&
        !cartData?.IsPickupAtStoreEnabled
      ) {
        setShipTo(ShippingModeCode.SHIPPING_TO_PATIENT);
      } else {
        if (userData?.userType === userTypeConstants.ASSOCIATE) {
          setShipTo(ShippingModeCode.PICKUP);
        } else {
          setShipTo(ShippingModeCode.SHIPPING_TO_PATIENT);
        }
      }
    }
  }, [cartData?.IsPickupAtStoreEnabled, cartData?.IsShipToPatientEnabled]);

  /**
   * Watch login ans store change event
   */
  useEffect(() => {
    updateStoreDetails();
    window.addEventListener(AppEvents.LOGIN_SUCCESS, () => {
      setIsLoading(true);
      getDetails()
        .then(function (data) {
          setIsLoading(false);
          setUserData(data?.authData);
        })
        .catch(() => {
          setIsLoading(false);
        });
    });

    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      updateStoreDetails();
    });

    return () => {
      window.removeEventListener(AppEvents.LOGIN_SUCCESS, () => {});
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  const getShippingText = () => {
    if (shipTo === ShippingModeCode.SHIPPING_TO_PATIENT) {
      return userData?.userType === userTypeConstants.ASSOCIATE
        ? "Ship to Patient"
        : "Ship to My Address";
    } else if (shipTo === ShippingModeCode.PICKUP) {
      return userData?.userType === userTypeConstants.ASSOCIATE
        ? "Ship to Store"
        : "Pickup at Store";
    }
  };

  return (
    <>
      {initialLoading ? (
        <CheckoutSkeleton />
      ) : (
        <>
          <div className={styles.checkout}>
            <BackdropLoader openLoader={loading || isLoading} />
            <div className={styles.checkoutContainer}>
              <h2 className={styles.heading}>Checkout</h2>
              <RadioGroup
                row
                className={styles.radioContainer}
                value={shipTo}
                onChange={handleaddressTypeChange}
                data-testid="associate-address-toggle"
              >
                {cartData?.IsPickupAtStoreEnabled && (
                  <FormControlLabel
                    value={ShippingModeCode.PICKUP}
                    control={<Radio color="default" />}
                    className={styles.radioLabel}
                    label={
                      userData?.userType === userTypeConstants.ASSOCIATE
                        ? "Ship to Store"
                        : "Pickup at Store"
                    }
                  />
                )}
                {cartData?.IsShipToPatientEnabled && (
                  <FormControlLabel
                    value={ShippingModeCode.SHIPPING_TO_PATIENT}
                    control={<Radio color="default" />}
                    className={styles.radioLabel}
                    label={
                      userData?.userType === userTypeConstants.ASSOCIATE
                        ? "Ship to Patient"
                        : "Ship to My Address"
                    }
                  />
                )}
              </RadioGroup>
              <div className={styles.checkoutInnerContainer}>
                <div className={styles.leftSection}>
                  <AddressForm
                    userType={userData?.userType}
                    shipTo={shipTo}
                    addressData={addressData}
                    setAddressData={setAddressData}
                    billingAddressData={billingAddressData}
                    setBillingAddressData={setBillingAddressData}
                    isSameBillingAddress={isSameBillingAddress}
                    setIsSameBillingAddress={setIsSameBillingAddress}
                    setHasFormError={setHasFormError}
                    patientId={cartData?.PatientId as number}
                    cartHasEasyReorderSubscription={
                      cartHasEasyReorderSubscription
                    }
                  />
                  {cartOrders && cartOrders?.length > 0 && (
                    <ItemsList
                      cartOrders={cartOrders}
                      userType={userData?.userType}
                    />
                  )}
                  <div
                    className={
                      enableRetryPayment
                        ? styles.backButton
                        : `${styles.backButton} ${styles.backButtonDisabled}`
                    }
                    onClick={handleBackButtonClick}
                  >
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
                    Back to cart
                  </div>
                </div>
                <div className={styles.rightSection}>
                  {!isAgentView &&
                    cartData &&
                    !cartData?.IsExamOnlyOrder &&
                    (cartData?.IsPickupAtStoreEnabled ||
                      cartData?.IsShipToPatientEnabled) &&
                    cartData?.PromiseDate && (
                      <div className={styles.deliverySection}>
                        <h3 className={styles.shippingHeading}>
                          {getShippingText()}
                        </h3>
                        <div className={styles.deliveryDetails}>
                          <Image
                            src={cargoTruckImage}
                            alt="eye-glass"
                            width={25}
                            height={20}
                            className={styles.deliveryImage}
                          />
                          <span className={styles.deliveryText}>
                            Estimated delivery{" "}
                            {dayjs(cartData?.PromiseDate).format("MMMM DD")}
                          </span>
                        </div>
                      </div>
                    )}
                  {cartData && (
                    <PaymentMethod
                      instance={instance}
                      userType={userData?.userType}
                      setCreditInput={setCreditInput}
                      creditInput={creditInput}
                      setEyeExamCredit={setEyeExamCredit}
                      eyeExamCredit={eyeExamCredit}
                      cartData={cartData}
                      taxExemptValue={taxExemptValue}
                      setTaxExemptValue={setTaxExemptValue}
                      setCartData={setCartData}
                      terminalStatus={terminalStatus}
                      setInstance={setInstance}
                      clientToken={clientToken}
                      setIsLoading={setIsLoading}
                      refetchCartData={getCartData}
                      isAgentView={isAgentView}
                      qrCodeUrl={qrCodeUrl}
                      disablePaymentMethod={disablePaymentMethod}
                      cartHasEasyReorderSubscription={
                        cartHasEasyReorderSubscription
                      }
                    />
                  )}
                  <OrderSummary
                    userType={userData?.userType}
                    handlePayment={handlePayment}
                    cartData={cartData}
                    storeClosingStatus={storeClosingStatus}
                    setStoreClosingAPiCall={setStoreClosingAPiCall}
                    storeClosingAPiCall={storeClosingAPiCall}
                    enableRetryPayment={enableRetryPayment}
                    seconds={seconds}
                    getCartPaymentStatus={getCartPaymentStatus}
                    terminalStatus={terminalStatus}
                    isConcentChecked={isConcentChecked}
                    setIsConcentChecked={setIsConcentChecked}
                    isAgentView={isAgentView}
                    qrCodeUrl={qrCodeUrl}
                  />
                </div>
              </div>
            </div>
          </div>
          {sideBarOC && (
            <SideBar
              anchor="left"
              sideBarOC={sideBarOC}
              setSideBarOC={() => {
                setSideBarOC(false);
                if (waitingStoreChangeForPickup) {
                  setWaitingStoreChangeForPickup(false);
                }
              }}
              handleNewStore={updateStoreDetails}
              changeStoreOpen={false}
              openSelectStore={
                userData?.userType === USER_TYPE.ASSOCIATE && !isAgent
                  ? true
                  : false
              }
              hasSameDayDelivery={
                (userData?.userType === USER_TYPE.ASSOCIATE && isAgent) ||
                userData?.userType !== USER_TYPE.ASSOCIATE
                  ? true
                  : false
              }
              handleShippingModeOnStoreChangeForCustomer={
                handleShippingModeOnStoreChangeForCustomer
              }
            />
          )}
          {showPhoneOtpModal && (
            <PrimaryModal
              modalOpen={showPhoneOtpModal}
              setModalOpen={setShowPhoneOtpModal}
              modalInner={
                <Otp
                  isModal={showPhoneOtpModal}
                  setIsModalOpen={setShowPhoneOtpModal}
                  isOtpModalForCreatePatientCheckout={true}
                  handleVerfiyForCreatePatientGuestCheckout={handlePayment}
                  resendOtpForCreatePatientGuestCheckout={
                    getPatientIdWhileCheckoutGuest
                  }
                  mobileNumber={addressData.mobile.value}
                  translate={i18n.t}
                />
              }
              cstmStyle={"addPatientOtpModal"}
            />
          )}
        </>
      )}
    </>
  );
};

export default Checkout;
