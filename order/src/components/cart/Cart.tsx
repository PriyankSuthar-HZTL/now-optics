import {
  addToCartGuest,
  addToCartPatient,
  getGuestCartDetails,
  getPatientCartDetails,
  getPatientCartDetailsByAssociate,
  validateCartBeforeCheckout,
} from "@/service/cart.service";
import {
  CartData,
  CartOrder,
  EyewearStorePriceDataType,
} from "@/types/Cart.types";
import { Button } from "@mui/material";
import {
  AppEvents,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { getDetails } from "@root/host/src/utils/getSessionData";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { FunctionComponent, useEffect, useState } from "react";
import TruckIcon from "../../../../assets/Images/icons/cargo_truck.svg";
import { SLIDER_CONSTANT } from "../../../../host/src/constants/ImageSlider.constants";
import { Props as ImageSliderProps } from "../../../../host/src/types/ImageSlider.types";
import styles from "./Cart.module.scss";
import ProductSection from "./productSection/ProductSection";

import { ShippingModeCode } from "@/constants/productDetail.constants";
import {
  SnackBarProvider,
  useSnackBar,
} from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  getStorePrices,
  saveShippingModeForAssociate,
  saveShippingModeForGuest,
  saveShippingModeForPatient,
} from "@/service/order.service";
import {
  GetStorePricesPayloadType,
  SaveShippingModePayloadType,
} from "@/types/Checkout.types";
import { cartValidator, removeVooToolData } from "@/utils/cart.utils";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import {
  GA_TAG_EVENTS,
  GA_TAG_VARIABLE_PRODUCT,
} from "@root/host/src/constants/google-analytics.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import useLanguageTranslation from "@root/host/src/hooks/useLanguageTranslation";
import i18n from "@root/host/src/language/i18n";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { updateCartId } from "@root/host/src/store/reducer/cartIdReducer";
import { lensSelectionSlice } from "@root/host/src/store/reducer/lensReducer";
import { eyeExamAddToCartPayloadType } from "@root/host/src/types/eyeExamFlow.types";
import {
  getDefaultStoreNumberFromLocalStorage,
  getGuestToLocalStorage,
} from "@root/host/src/utils/common.utils";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import { getProducts } from "../../../../host/src/service/common.service";

import GuestCheckout from "../checkout/guestCheckout/GuestCheckout";
import CartSkeleton from "../skeleton_loader/cart/CartSkeleton";
import { resetExchangeMenu } from "../../../../host/src/store/reducer/exchangeMenuReducer";
import { resetWarrantyMenu } from "../../../../host/src/store/reducer/warrantyMenuReducer";
import { resetPofState } from "@root/host/src/store/reducer/AddPofReducer";
import { useAppSelector } from "@root/host/src/store/useStore";
import { getCartPagePayloadForGTM } from "@/utils/gtm.utils";
import { isEnableForTenant } from "@root/host/src/utils/tenant.utils";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { getDefaultStoreIdFromLocalStorage } from "../../../../host/src/utils/common.utils";
import RecommendedProductCarousel from "../common/recommendedProductsCarousel/RecommendedProductsCarousel";
import PromoCart from "./productSection/CartPromotion";
import { UserContextProvider } from "@/contexts/user/user.context";
const { resetStateToInitial } = lensSelectionSlice.actions;

interface MergeCartI {
  IsMergeCartRequested: boolean;
}

const ImageSlider = dynamic(() => import("host/ImageSlider"), {
  ssr: false,
}) as FunctionComponent<ImageSliderProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const Cart = () => {
  const router = useRouter();
  const loading = useAxiosLoader();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  useLanguageTranslation();
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);
  const [userData, setUserData] = useState<any>(undefined);
  const { showSnackBar } = useSnackBar();
  const [isCheckoutDisabled, setIsCheckoutDisabled] = useState<boolean>(false);
  const [eyewearPlanValue, setEyewearPlanValue] = useState(false);
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [storeNumber, setStoreNumber] = React.useState<number | null>(null);
  const [itemNumberForeyewear, setItemNumberForEyewear] = useState<string>("");
  const [eyeWearStorePriceData, setEyeWearStorePriceData] =
    useState<EyewearStorePriceDataType | null>(null);
  const [eyeWearProtectionPlanOrder, setEyeWearProtectionPlanOrder] =
    useState<CartOrder | null>(null);
  const [frameData, setFrameData] = React.useState([]);
  const [isEditClick, setIsEditClick] = useState<boolean>(false);
  const [showGuestScreen, setShowGuestScreen] = useState<boolean>(false);
  const [selectedUserByAssociate, setSelectedUserByAssociate] = useState<
    string | null
  >(null);
  const dispatch = useDispatch();
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;
  const [
    showPrescriptionListAfterMergeCart,
    setShowPrescriptionListAfterMergeCart,
  ] = useState<boolean>(false);
  const [idsForRecommendedProducts, setIdsForRecommendedProducts] = useState<
    string[]
  >([]);

  React.useEffect(() => {
    removeVooToolData();
    localStorage.removeItem("editProductData");
    localStorage.removeItem("VoPatientPaperCaptureIDs");
    dispatch(resetStateToInitial());
    dispatch(resetExchangeMenu());
    dispatch(resetWarrantyMenu());
    dispatch(resetPofState());
    sessionStorage.removeItem("ValidateRx");
  }, []);

  useEffect(() => {
    getData();
    localStorage.removeItem("addNewPrescriptionData");
    localStorage.removeItem("selectedPrescriptionGridItem");
    localStorage.removeItem("pofFrameData");
    localStorage.removeItem("POFFrameVariantId");
  }, []);

  useEffect(() => {
    if (!isEditClick) {
      localStorage.removeItem("addNewPrescriptionData");
    }
  }, [isEditClick]);

  useEffect(() => {
    userData?.userType !== USER_TYPE.PATIENT && getCartDetails();
  }, [userData, selectedUserByAssociate]);

  useEffect(() => {
    if (!showGuestScreen && userData?.userType === USER_TYPE.PATIENT) {
      getCartDetails();
    }
  }, [userData, storeId]);

  useEffect(() => {
    const guestCartId = getGuestToLocalStorage();
    if (!userData?.userType && !guestCartId) {
      setInitialLoading(false);
      setIsCheckoutDisabled(true);
    } else {
      setIsCheckoutDisabled(false);
    }
  }, [userData]);

  useEffect(() => {
    window.addEventListener(AppEvents.LOGIN_SUCCESS, () => {
      getData();
    });

    return () => {
      window.removeEventListener(AppEvents.LOGIN_SUCCESS, () => { });
    };
  }, []);

  async function getData() {
    const data = await getDetails();
    setUserData(data?.authData);
  }

  useEffect(() => {
    window.addEventListener(AppEvents.ADD_EYE_EXAM_FRON_CART_PAGE, () => {
      setSelectedUserByAssociate(null);
    });
    return () => {
      window.removeEventListener(
        AppEvents.ADD_EYE_EXAM_FRON_CART_PAGE,
        () => { }
      );
    };
  }, []);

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

  useEffect(() => {
    if (cartData?.PatientName) {
      localStorage.setItem("CurrentSelectedPatientName", cartData?.PatientName);
    }
  }, [cartData]);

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

  const getCartDetails = async (
    isContactQtyChange?: boolean,
    mergeDetails?: MergeCartI
  ) => {
    const selectedStore = localStorage.getItem("selectedStore");
    if (userData?.userType === USER_TYPE.PATIENT) {
      const selectedStoreNumber = storeNumber
        ? storeNumber
        : getDefaultStoreNumberFromLocalStorage();
      setIsLoading(true);
      getPatientCartDetails(userData?.PatientId, Number(selectedStoreNumber))
        .then((res) => {
          setIsLoading(false);
          setCartData(res.data.Result);
          localStorage.setItem("patient_cartId", res.data.Result.Id);
          dispatch(updateCartId(res.data.Result.Id));
          if (isContactQtyChange) {
            window.dispatchEvent(
              new Event(AppEvents.GET_PROMOTIONS_FOR_CL_QTY_CHNG)
            );
          }

          // If cart is not merged and the user is patient, then only need to execute this.
          if (
            mergeDetails &&
            mergeDetails.IsMergeCartRequested === false &&
            userData?.userType === USER_TYPE.PATIENT
          ) {
            setShowPrescriptionListAfterMergeCart(true);
          }

          setInitialLoading(false);
        })
        .catch((err) => {
          setCartData(null);
          setIsCheckoutDisabled(true);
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
      setIsLoading(true);
      getPatientCartDetailsByAssociate(cartId, storeNumber, isAgent)
        .then((res) => {
          setIsLoading(false);
          setCartData(res.data.Result);
          setInitialLoading(false);
        })
        .catch((err) => {
          setCartData(null);
          setIsCheckoutDisabled(true);
          setIsLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setInitialLoading(false);
        });
    } else {
      const guestOrderId = getGuestToLocalStorage();
      if (guestOrderId) {
        setIsLoading(true);
        getGuestCartDetails(guestOrderId)
          .then((res) => {
            setIsLoading(false);
            setCartData(res.data.Result);
            if (isContactQtyChange) {
              window.dispatchEvent(
                new Event(AppEvents.GET_PROMOTIONS_FOR_CL_QTY_CHNG)
              );
            }
            setInitialLoading(false);
          })
          .catch((err) => {
            if (
              err?.status === 404 &&
              err?.response?.data?.Error?.Code === "Order_Cart_DetailsNotFound"
            ) {
              localStorage.removeItem("guestCartId");
            }
            setCartData(null);
            setIsCheckoutDisabled(true);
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
    }
  };

  // Eye wear protection plan Feature moved to phase 2
  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   setEyewearPlanValue(event.target.checked);
  //   if (event.target.checked) {
  //     getAllConfigValues();
  //   } else if (!event.target.checked && eyeWearProtectionPlanOrder) {
  //     handleRemoveEyewearProtectionPlan(
  //       cartData?.Id as string,
  //       eyeWearProtectionPlanOrder?.Id as string
  //     );
  //   }
  // };

  const getPricesForEyewear = async () => {
    const payload: GetStorePricesPayloadType = {
      StoreId: Number(storeId) || Number(getDefaultStoreIdFromLocalStorage()),
      ItemNumbers: [itemNumberForeyewear],
    };
    const capthcaToken = await fetchRecaptchaToken("Get_Store_Prices");
    await getStorePrices(payload, capthcaToken)
      .then((res) => {
        setEyeWearStorePriceData(res.data.Result[0]);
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
    if (itemNumberForeyewear !== "") {
      getPricesForEyewear();
    }
  }, [itemNumberForeyewear]);

  const handleAddToCart = async () => {
    const paylaodForAssociate: eyeExamAddToCartPayloadType = {
      PatientId: cartData?.PatientId,
      CreatedByStoreId: storeId as string,
      OrderCategoryCode: cartData?.OrderCategoryCode,
      orders: [
        {
          OrderTypeCode: "LC",
          LineItems: [
            {
              MasterProductId: eyeWearStorePriceData?.MasterProductId as number,
              Quantity: 1,
            },
          ],
        },
      ],
    };

    const paylaodForPatient = {
      PatientId: cartData?.PatientId,
      OrderCategoryCode: cartData?.OrderCategoryCode,
      orders: [
        {
          OrderTypeCode: "LC",
          LineItems: [
            {
              MasterProductId: eyeWearStorePriceData?.MasterProductId,
              Quantity: 1,
            },
          ],
        },
      ],
    };

    const payLoadForGuest = {
      id: getGuestToLocalStorage(),
      OrderCategoryCode: cartData?.OrderCategoryCode,
      orders: [
        {
          OrderTypeCode: "LC",
          LineItems: [
            {
              MasterProductId: eyeWearStorePriceData?.MasterProductId,
              Quantity: 1,
            },
          ],
        },
      ],
    };

    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      associateAddToCart(paylaodForAssociate)
        .then((res) => {
          setCartData(res.data.Result);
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
      const selectedStoreNumber = storeNumber
        ? storeNumber
        : getDefaultStoreNumberFromLocalStorage();
      const captchaToken = await fetchRecaptchaToken("Add_To_Cart_Patient");
      addToCartPatient(
        paylaodForPatient,
        Number(selectedStoreNumber),
        captchaToken
      )
        .then((res) => {
          setCartData(res.data.Result);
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
      const token = await fetchRecaptchaToken("Add_To_Cart_Guest");
      addToCartGuest(payLoadForGuest, token)
        .then((res) => {
          setCartData(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.message ? err.message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };
  useEffect(() => {
    if (cartData && cartData?.CartOrders?.length > 0) {
      const eyeWearProtectionPlanOrders = cartData?.CartOrders.filter(
        (order: CartOrder) => order.IsEyeWearProtectionPlan === true
      );
      if (eyeWearProtectionPlanOrders.length > 0) {
        setEyewearPlanValue(true);
        setEyeWearProtectionPlanOrder(eyeWearProtectionPlanOrders[0]);
      } else {
        setEyeWearProtectionPlanOrder(null);
      }
    }
  }, [cartData]);

  useEffect(() => {
    if ((eyeWearStorePriceData?.MasterProductId as number) > 0) {
      handleAddToCart();
    }
  }, [eyeWearStorePriceData]);

  // INFO: Custom Event Listener to refresh the guest cart when the user is on the secure checkout or login screen page
  useEffect(() => {
    const handleCustomEventForGuest = (
      event: CustomEvent<{
        data: string;
      }>
    ) => {
      const data = event.detail.data;
      if (data === "refetch_guest_cart_details") {
        if (showGuestScreen) {
          setShowGuestScreen(false);
          getCartDetails();
        }
      }
    };

    const listener = handleCustomEventForGuest as EventListener;
    window.addEventListener("refetch_guest_cart_details", listener);

    return () => {
      window.removeEventListener("refetch_guest_cart_details", listener);
    };
  });

  const validateCartData = (cartData: CartData) => {
    const validatorResponse = cartValidator(cartData);
    if (!validatorResponse.isValid) {
      showSnackBar(
        validatorResponse.message,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
    return validatorResponse;
  };

  useEffect(() => {
    if (cartData) {
      validateCartData(cartData);
    }
  }, [cartData]);

  // INFO: Custom Event Listener to refresh the cart page after adding the pof product to cart
  useEffect(() => {
    const handleCustomEvent = (
      event: CustomEvent<{
        data: string;
        mergeDetails?: MergeCartI;
      }>
    ) => {
      const data = event.detail.data;
      if (data === "refetch_cart_details") {
        if (showGuestScreen) {
          setShowGuestScreen(false);
        }
        getCartDetails(undefined, event.detail.mergeDetails);
      }
    };

    const listener = handleCustomEvent as EventListener;
    window.addEventListener("refetch_cart_details", listener);

    return () => {
      window.removeEventListener("refetch_cart_details", listener);
    };
  });

  const validateCartForCheckout = async () => {
    await validateCartBeforeCheckout(cartData?.Id as string)
      .then((res) => {
        router.push(
          `/checkout?patientId=${cartData?.PatientId}&cartId=${cartData?.Id}`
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
  };

  const addShippingModeForCustomerForCheckout = async () => {
    const payload: SaveShippingModePayloadType = {
      cartId: Number(cartData?.Id),
      ShippingModeCode: ShippingModeCode.SHIPPING_TO_PATIENT,
      IsAgentView: isAgent
    };
    setIsLoading(true);
    if (userData?.userType === USER_TYPE.ASSOCIATE && isAgent) {
      await saveShippingModeForAssociate(payload)
        .then((res) => {
          setIsLoading(false);
          router.push(
            `/checkout?patientId=${cartData?.PatientId}&cartId=${cartData?.Id}`
          );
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
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken("Shipping_Mode_For_Patient");
      await saveShippingModeForPatient(payload, token)
        .then((res) => {
          setIsLoading(false);
          router.push("/checkout");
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
    } else {
      const token = await fetchRecaptchaToken("Shipping_Mode_For_Guest");
      await saveShippingModeForGuest(payload, token)
        .then((res) => {
          setIsLoading(false);
          setShowGuestScreen(true);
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
    }
  };

  const getIdForRecommendedProducts = () => {
    const idsSet: Set<string> = new Set(); // Using a Set directly to avoid duplicates
    cartData?.CartOrders.forEach((order) => {
      order.LineItems.forEach((item) => {
        if (item?.ProductTypeCode === "CL") {
          idsSet.add(`${item?.SubBrandId}_1`);
        }
        if (item?.ProductTypeCode === "FR" || item?.ProductTypeCode === "OTC") {
          idsSet.add(`${item?.MasterProductId}`);
        }
      });
    });
    setIdsForRecommendedProducts(Array.from(idsSet)); // Convert the Set back to an array
  };

  useEffect(() => {
    getIdForRecommendedProducts();
  }, [cartData?.CartOrders]);

  return (
    <>
      {initialLoading ? (
        <CartSkeleton />
      ) : (
        <div className={styles.cart}>
          <BackdropLoader openLoader={isLoading || loading} />
          {showGuestScreen ? (
            <GuestCheckout />
          ) : (
            <div className={styles.cartContiner}>
              <div className={styles.heading} data-testid="cart-heading">
                {i18n.t("CART.YOUR_CART")}{" "}
                {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                {isEnableForTenant() && (
                  <span
                    onClick={() => {
                      localStorage.setItem("isContinueShopping", "true");
                      router.push("/catalog/eyeglasses/");
                    }}
                    tabIndex={0}
                    aria-label="Continue shopping"
                    role="button"
                  >
                    {i18n.t("CART.CONTINUE_SHOPPING")}
                  </span>
                )}
              </div>
              <div className={styles.innerContainer}>
                {cartData && cartData?.CartOrders?.length > 0 ? (
                  <div className={styles.leftContainer}>
                    <div className={styles.leftTopSection}>
                      <ProductSection
                        cartData={cartData}
                        getCartDetails={getCartDetails}
                        userData={userData}
                        setCartData={setCartData}
                        isEditClick={isEditClick}
                        setIsEditClick={setIsEditClick}
                        isAgent={isAgent}
                        setUserData={setUserData}
                        showPrescriptionListAfterMergeCart={
                          showPrescriptionListAfterMergeCart
                        }
                        setShowPrescriptionListAfterMergeCart={
                          setShowPrescriptionListAfterMergeCart
                        }
                        ids={idsForRecommendedProducts}
                      />
                    </div>
                  </div>
                ) : isLoading ? (
                  <div className={styles.leftContainer}>{null}</div>
                ) : (
                  !isLoading &&
                  (!cartData || cartData?.CartOrders?.length === 0) && (
                    <div className={styles.leftContainer}>
                      {i18n.t("CART.THERE_ARE_NO")}
                    </div>
                  )
                )}
                <div className={styles.rightContainer}>
                  {cartData &&
                    !cartData?.IsExamOnlyOrder &&
                    (cartData?.IsPickupAtStoreEnabled ||
                      cartData?.IsShipToPatientEnabled) &&
                    cartData?.PromiseDate && (
                      <div className={styles.dataContainer}>
                        <span
                          className={styles.shippingHeading}
                          data-testid="estimated-delivery-heading"
                        >
                          {i18n.t("CART.SHIPPING")}
                        </span>
                        <div
                          className={styles.shippingDetail}
                          data-testid="estimated-delivery-text"
                        >
                          <Image
                            src={TruckIcon}
                            alt="truck-icon"
                            height={22}
                            width={22}
                          />{" "}
                          {/* TODO: Update dynamic data after getting from API  */}
                          {i18n.t("CART.EST_DELIVERY")}{" "}
                          {dayjs(cartData?.PromiseDate).format("MMMM DD")}
                        </div>
                      </div>
                    )}
                  <div className={styles.dataContainer}>
                    <span className={styles.summaryHeading}>
                      {i18n.t("CART.ORDER_SUMMARY")}
                    </span>
                    {/* TODO : Eye wear protection plan Feature moved to phase 2 */}
                    {/* {isOrderTypeSP && (
                <div className={styles.orderPriceContainer}>
                  <div className={styles.orderName}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          color="default"
                          checked={eyewearPlanValue}
                          onChange={handleChange}
                          name="eyewearPlan"
                        />
                      }
                      label="Add Eyewear Protection Plan"
                      className={styles.checkboxLabelText}
                    />
                    <Image
                      src={questionIcon}
                      alt="know-more"
                      height={14}
                      width={14}
                    />
                  </div>
                  <span className={styles.price}>
                    {eyeWearProtectionPlanOrder
                      ? `$${eyeWearProtectionPlanOrder?.LineItems[0]?.Price?.toFixed(
                          2
                        )}`
                      : "$0.00"}
                  </span>
                </div>
              )} */}
                    <div className={styles.orderPriceContainer}>
                      <span className={styles.orderName} tabIndex={0}>
                        {i18n.t("CART.SUBTOTAL")}
                      </span>
                      <span className={styles.price} tabIndex={0}>
                        $
                        {cartData
                          ? (
                            cartData?.TotalRetail - cartData?.ShippingCharge
                          )?.toFixed(2)
                          : "0.00"}
                      </span>
                    </div>
                    <hr />
                    {cartData && !cartData?.IsExamOnlyOrder && (
                      <div className={styles.orderPriceContainer}>
                        <span className={styles.orderName} tabIndex={0}>
                          {i18n.t("CART.SHIPPING")}:
                        </span>
                        <span className={styles.price} tabIndex={0}>
                          {cartData?.ShippingCharge
                            ? `${cartData?.ShippingCharge?.toFixed(2)}`
                            : i18n.t("CART.FREE")}
                        </span>
                      </div>
                    )}
                    {cartData && cartData?.TotalInsuranceSaving > 0 && (
                      <div className={styles.orderPriceContainer}>
                        <span className={styles.orderName} tabIndex={0}>
                          {i18n.t("CART.INSURANCE_APPLIED")}
                        </span>
                        <span className={styles.price} tabIndex={0}>
                          ($
                          {cartData
                            ? cartData?.TotalInsuranceSaving?.toFixed(2)
                            : "0.00"}
                          )
                        </span>
                      </div>
                    )}
                    {cartData && cartData?.TotalPromotion > 0 && (
                      <div className={styles.orderPriceContainer}>
                        <span className={styles.orderName} tabIndex={0}>
                          {i18n.t("CART.PROMOTIONS_APP")}
                        </span>
                        <span className={styles.price} tabIndex={0}>
                          ($
                          {cartData
                            ? cartData?.TotalPromotion?.toFixed(2)
                            : "0.00"}
                          )
                        </span>
                      </div>
                    )}
                    {cartData && cartData?.TotalDiscount > 0 && (
                      <div className={styles.orderPriceContainer}>
                        <span className={styles.orderName} tabIndex={0}>
                          {i18n.t("CART.DISCOUNT")}
                        </span>
                        <span className={styles.price} tabIndex={0}>
                          ($
                          {cartData
                            ? cartData?.TotalDiscount?.toFixed(2)
                            : "0.00"}
                          )
                        </span>
                      </div>
                    )}
                    {cartData && cartData?.TotalLoyaltyClubBenefit > 0 && (
                      <div className={styles.orderPriceContainer}>
                        <span className={styles.orderName} tabIndex={0}>
                          {i18n.t("CART.LOYALTY_BENEFITS")}
                        </span>
                        <span className={styles.price} tabIndex={0}>
                          ($
                          {cartData
                            ? cartData?.TotalLoyaltyClubBenefit?.toFixed(2)
                            : "0.00"}
                          )
                        </span>
                      </div>
                    )}
                    {EASY_REORDER_ENABLE === "true" &&
                      cartData &&
                      cartData?.TotalOrderSubscriptionBenefit > 0 && (
                        <div className={styles.orderPriceContainer}>
                          <span className={styles.orderName} tabIndex={0}>
                            {i18n.t("CART.REORDER_AND_SAVE")}
                          </span>
                          <span className={styles.price} tabIndex={0}>
                            ($
                            {cartData
                              ? cartData?.TotalOrderSubscriptionBenefit?.toFixed(
                                2
                              )
                              : "0.00"}
                            )
                          </span>
                        </div>
                      )}
                    <div className={styles.orderPriceContainer}>
                      <span className={styles.orderName} tabIndex={0}>
                        {i18n.t("CART.TAX")}
                      </span>
                      <span className={styles.price} tabIndex={0}>
                        ${cartData ? cartData?.TotalTax?.toFixed(2) : "0.00"}
                      </span>
                    </div>
                    <div className={styles.orderPriceContainer}>
                      <span
                        className={styles.orderName}
                        data-testid="summary-total"
                        tabIndex={0}
                      >
                        {i18n.t("CART.TOTAL")}
                      </span>
                      <span className={styles.price} tabIndex={0}>
                        $
                        {cartData
                          ? cartData?.TotalPatientResponsibility?.toFixed(2)
                          : "0.00"}
                      </span>
                    </div>
                    {
                      userData?.userType !== USER_TYPE.ASSOCIATE &&
                      <div className={styles.promoCartWrapper}>
                        <PromoCart
                          cartData={cartData}
                          getCartDetails={getCartDetails}
                          setCartData={setCartData}
                          isAgent={isAgent}
                          userData={userData}
                        />
                      </div>
                    }
                    <Button
                      variant="contained"
                      className={`${styles.cnfBtn} ${isCheckoutDisabled ? styles.cnfBtnDisabled : ""
                        }`}
                      endIcon={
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
                      }
                      disabled={isCheckoutDisabled}
                      data-testid="cart-checkout-button"
                      onClick={() => {
                        const data: any[] = cartData?.CartOrders?.map(
                          (order) => {
                            return order?.LineItems?.map((product: any) => {
                              return getCartPagePayloadForGTM(product);
                            });
                          }
                        )!;
                        const filteredData = data
                          .map((innerArray) =>
                            innerArray.filter((item: any) => item !== null)
                          )
                          .filter((innerArray) => innerArray.length > 0);

                        const beginCheckoutData = filteredData.length
                          ? filteredData.flat()
                          : [];
                        AddGTMEvent({
                          event: GA_TAG_EVENTS.BEGIN_CHECKOUT,
                          [GA_TAG_VARIABLE_PRODUCT]: {
                            currency: "USD",
                            value: cartData?.TotalPurchasePrice,
                            items: beginCheckoutData,
                          },
                        });
                        const response = validateCartData(cartData as CartData);
                        if (response.isValid) {
                          if (
                            userData?.userType === USER_TYPE.ASSOCIATE &&
                            !isAgent
                          ) {
                            validateCartForCheckout();
                          } else {
                            addShippingModeForCustomerForCheckout();
                          }
                        }
                      }}
                    >
                      {i18n.t("CART.SECURE_CHECKOUT")}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

const index = () => {
  return (
    <>
      <SnackBarProvider>
        <UserContextProvider>
          <Cart />
        </UserContextProvider>
      </SnackBarProvider>
    </>
  );
};

export default index;
