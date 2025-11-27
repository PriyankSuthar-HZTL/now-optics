import React, {
  FunctionComponent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import styles from "./ProductSection.module.scss";
import Image from "next/image";
import rightArrow from "../../../../../assets/Images/icons/arrow.svg";
import prescriptionIcon from "../../../../../assets/Images/icons/prescription.svg";
import editIcon from "../../../../../assets/Images/icons/edit.svg";
import plusIcon from "../../../../../assets/Images/icons/plus.svg";
import minusIcon from "../../../../../assets/Images/icons/minus.svg";
import trashIcon from "../../../../../assets/Images/icons/trash.svg";
import {
  GA_TAG_EVENTS,
  GA_TAG_VARIABLE_PRODUCT,
} from "@root/host/src/constants/google-analytics.constants";
import {
  addPatientPrescription,
  getRxRangeBasedOnBrandIdItemNumber,
  updatePatientPrescription,
} from "@root/patient/src/service/rx.servics";
import Prescription from "../../prescription/Prescription";
import {
  PRICE_BREAKUP_TABLE_HEADER,
  orderCategoryCode,
  orderTypeCode,
  productTypeCode,
} from "@/constants/productDetail.constants";
import {
  CartOrder,
  LoyaltyClubDTO,
  LoyaltyClubOptionType,
  AppliedPromotionDataType,
  RemovePromotionPayloadType,
  cartProductSectionPropsType,
  updateIsRecurringPayloadType,
  AddLensWarrantyPayloadType,
  LensWarrantyProductDataType,
  ReferAFriendDetailsDTO,
  MeasurementsDTO,
  LineItem,
  UsedRxListItemFromCartDTO,
} from "@/types/Cart.types";
import { useRouter } from "next/router";
import {
  cartOrderInStockCheck,
  checkIfOTCOrderIsFrameOnly,
  getLineItemProductNameForBreakdownOnCartAndCheckout,
  getSPOrderFRLineItem,
  getVooToolData,
  groupedLineItemsForSPOrder,
} from "@/utils/cart.utils";
import {
  ContactAddQuantityAssociate,
  ContactAddQuantityGuest,
  ContactAddQuantityPatient,
  DuplicateCartOrder,
  addToCartGuest,
  addToCartPatient,
  deleteCartItemAssociate,
  deleteCartItemGuest,
  deleteCartItemPatient,
  getCartLoyaltyClubs,
  getLoyaltyClubDetails,
  getLoyaltyClubDetailsForPatient,
  redeemLoyaltyClub,
  redeemLoyaltyClubForPatient,
  removeAppliedLoyaltyClubBenefit,
  removeAppliedLoyaltyClubBenefitForPatient,
  updateMeasurements,
  updatePOFCart,
} from "@/service/cart.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  AppEvents,
  ORDER_CATEGORY_CODE,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  Collapse,
  FormControlLabel,
  Grid,
  MenuItem,
  Select,
  SelectChangeEvent,
  Switch,
  TextField,
} from "@mui/material";
import InsuranceBenefitModal from "@/components/insurance/InsuranceBenefitModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import {
  getDefaultStoreIdFromLocalStorage,
  getDefaultStoreNumberFromLocalStorage,
  getGuestToLocalStorage,
} from "@root/host/src/utils/common.utils";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { eyeExamAddToCartPayloadType } from "@root/host/src/types/eyeExamFlow.types";
import {
  addLensWarranty,
  addPromotion,
  getAppliedPromotionsOnCartForPatientAndGuest,
  getPriceForLWItem,
  getRxSelectConfig,
  removePromotion,
  toggleStockChoice,
  updateIsRecurring,
} from "@/service/order.service";
import StoreSpecialPrmotionModal from "./storeSpecialPromotionModal/StoreSpecialPromotionModal";
import AddPromoCodeModal from "@/components/common/addPromoCodeModal/AddPromoCodeModal";
import ClearIcon from "@mui/icons-material/Clear";
import { updateCartId } from "@root/host/src/store/reducer/cartIdReducer";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  BASE_CURVE_HELP_TEXT_CONFIG_CODE,
  BRAND_HELP_TEXT_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  DIAMETER_HELP_TEXT_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
} from "@root/patient/src/constants/account.constants";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import {
  getPatientContactHeaders,
  getPatientEyeGlassHeaders,
} from "@root/patient/src/utils/getRxHeaders";
import {
  AddNewRxPrescriptionModalPropsDTO,
  ContactRxPrescriptionDTO,
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@root/patient/src/types/Patient.types";
import { AddPrescriptionDTO } from "@root/patient/src/types/MyAccount.types";
import { addMyAccountPrescription } from "@root/patient/src/service/myAccountProfile.service";
import {
  attachRxToCart,
  getAssociateRxById,
  getCartRxListForGuest,
  getGuestRxPaperCaptue,
  getPatientRxById,
  getRxOverRideTypeDropdownOptions,
  saveRxOverrideTypeOptionForOrder,
  updatePatientRx,
  viewAssociateRxPaperCapture,
  viewCustomerRxPaperCapture,
} from "@/service/rx.service";
import {
  convertPrescriptionDataForCart,
  convertRxForLocalStorageInGuest,
  convertToPrescriptionDataAssociatePatient,
  convertToPrescriptionDataAssociatePatientContact,
  convertToPrescriptionDataGuest,
} from "@/utils/rx.utils";
import {
  getLineItemsArray,
  getSelectedBundleItemIds,
  recoverVooToolDataForEditOrder,
} from "@/utils/common.utils";
import { CART_MESSAGES } from "@/constants/cart.constants";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CommonTableSkeletonProps } from "@/types/ProductDetail.types";
import i18n from "@root/host/src/language/i18n";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import LoyaltyPopUpModal from "../loyaltyPopUpModal/LoyaltyPopupModal";
import VoOrderMeasurementModal from "@/components/voOrderProcessing/VoOrderMeasurementModal";
import SecondPairPopUpModal from "../secondPairPopUpModal/SecondPairPopUpModal";
import {
  getGuestCartData,
  getPatientCartData,
} from "@root/host/src/utils/scarabController.utils";
import { frameLabelConstants } from "@/constants/frameDetails.constants";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import Link from "next/link";
import CartPrescriptionGrid from "./cartPrescriptionGrid";
import AutoShipSideBar from "@/components/common/autoShipSideBar/autoShipSideBar";
import SelectLensesModal from "@/components/common/selectLensesModal/SelectLensesModal";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { SignInPropsDTO } from "@root/host/src/types/auth.type";
import PrescriptionLoadingView from "@/components/common/selectPatientModal/prescriptionLoadingView/PrescriptionLoadingView";
import PrescriptionNotFoundView from "@/components/common/selectPatientModal/prescriptionNotFoundView/PrescriptionNotFoundView";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { getCartPagePayloadForGTM } from "@/utils/gtm.utils";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import RecommendedProductCarousel from "@/components/common/recommendedProductsCarousel/RecommendedProductsCarousel";
import { isEnableForTenant } from "@root/host/src/utils/tenant.utils";
import PromoCart from "./CartPromotion";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CommonTableSkeleton = dynamic(() => import("host/CommonTableSkeleton"), {
  ssr: false,
}) as FunctionComponent<CommonTableSkeletonProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddNewRxPrescriptionModal = dynamic(
  () => import("patient/AddNewPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "380px" : "500px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 5 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<AddNewRxPrescriptionModalPropsDTO>;

const ContactRxPrescriptionModal = dynamic(
  () => import("patient/ContactRxPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "500px" : "600px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 8 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<ContactRxPrescriptionDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoginForm = dynamic(() => import("host/LoginForm"), {
  ssr: false,
}) as React.FunctionComponent<SignInPropsDTO>;

/**
 * This is used to show the `Attach Prescription` and `Prescription added` button
 */
const AttachPrecription = ({
  userData,
  product,
  handleViewAttachedPrescription,
  handleAddPrescription,
  showGuestPrescriptionList,
  setUserData,
  handleSelectExistingPrescription,
  attachComponentActiveRefs,
  showPrescriptionListAfterMergeCart,
  setShowPrescriptionListAfterMergeCart,
}: {
  userData: cartProductSectionPropsType["userData"];
  product: CartOrder;
  handleViewAttachedPrescription: (product: CartOrder) => void;
  handleAddPrescription: (product: CartOrder) => void;
  showGuestPrescriptionList: (product: CartOrder) => void;
  setUserData: React.Dispatch<any>;
  handleSelectExistingPrescription: (prescriptionId: number) => void;
  attachComponentActiveRefs: React.MutableRefObject<{
    setSelectLensesModalVisible:
    | ((value: React.SetStateAction<boolean>) => void)
    | null;
  }>;
  showPrescriptionListAfterMergeCart: boolean;
  setShowPrescriptionListAfterMergeCart: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}) => {
  const [selectLensesModalVisible, setSelectLensesModalVisible] =
    useState(false);
  const [showLoginPopUp, setShowLoginPopUp] = useState(false);
  const [showPrescriptionLoadingView, setShowPrescriptionLoadingView] =
    useState(false);
  const [showPrescriptionNotFound, setShowPrescriptionNotFound] =
    useState(false);
  const [prescriptionPatientId, setPrescriptionPatientId] =
    useState<string>("");
  const [selectedPatient, setSelectedPatient] =
    useState<selectPatientDataTypes | null>(null);

  const { showSnackBar } = useSnackBar();

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  const handleAttachPrescription = useCallback(() => {
    window.localStorage.setItem(
      "ACTIVE_ATTACH_PRESCRIPTION_PRODUCT_ID",
      product.Id
    );

    if (userData?.userType) {
      setShowPrescriptionLoadingView(true);
    } else if (product?.OrderTypeCode === "SP") {
      attachComponentActiveRefs.current.setSelectLensesModalVisible =
        setSelectLensesModalVisible;
      showGuestPrescriptionList(product);
    } else {
      setSelectLensesModalVisible(true);
    }
  }, [userData, product]);

  useEffect(() => {
    const onLogin = async () => {
      const data = await getDetails();
      setUserData(data?.authData);
    };

    window.addEventListener(AppEvents.LOGIN_SUCCESS, onLogin);
    return () => {
      window.removeEventListener(AppEvents.LOGIN_SUCCESS, onLogin);
    };
  }, []);

  useEffect(() => {
    if (
      window.localStorage.getItem("ACTIVE_ATTACH_PRESCRIPTION_PRODUCT_ID") ===
      product.Id &&
      showPrescriptionListAfterMergeCart
    ) {
      setShowPrescriptionListAfterMergeCart(false);
      handleAttachPrescription();
    }
  }, [handleAttachPrescription, product, showPrescriptionListAfterMergeCart]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)?.Id
        ? setPrescriptionPatientId(
          JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
            ?.Id
        )
        : "";
      if (
        userData?.userType === USER_TYPE.PATIENT &&
        localStorage.getItem("user")
      ) {
        setSelectedPatient(JSON.parse(localStorage.getItem("user") as string));
      }
    }
  }, [
    typeof window !== "undefined" &&
    localStorage.getItem("CurrentSelectedPatient"),
    typeof window !== "undefined" && localStorage.getItem("user"),
    userData,
  ]);

  return (
    <div className={styles.summaryItemName}>
      <Image src={prescriptionIcon} alt="icon" height={13} width={12} />{" "}
      {product?.Prescription ? (
        <p
          onClick={() => {
            handleViewAttachedPrescription(product);
          }}
          tabIndex={0}
        >
          Prescription added : View Details
        </p>
      ) : (
        <p onClick={handleAttachPrescription} tabIndex={0}>
          Attach Prescription
        </p>
      )}
      <SelectLensesModal
        isVisible={selectLensesModalVisible}
        toggle={function () {
          setSelectLensesModalVisible((v) => !v);
        }}
        handleAddPrescription={function () {
          setSelectLensesModalVisible(false);
          handleAddPrescription(product);
        }}
        handleFindPrescription={function () {
          setSelectLensesModalVisible(false);
          if (userData?.userType) {
            setShowPrescriptionLoadingView(true);
          } else {
            setShowLoginPopUp(true);
          }
        }}
      />
      {showPrescriptionLoadingView && (
        <PrimaryModal
          modalOpen={showPrescriptionLoadingView}
          setModalOpen={setShowPrescriptionLoadingView}
          cstmStyle={"prescriptionLoadingModal"}
          modalInner={
            <PrescriptionLoadingView
              userType={userData?.userType}
              productType={product?.OrderTypeCode}
              patientId={
                userData?.userType === USER_TYPE.PATIENT && userData?.PatientId
                  ? userData.PatientId
                  : prescriptionPatientId
              }
              toggle={() => setShowPrescriptionLoadingView(false)}
              selectedPatient={{
                Id: parseInt(userData?.PatientId || ""),
                ...selectedPatient,
              }}
              setShowPrescriptionLoading={setShowPrescriptionLoadingView}
              setShowPrescriptionNotFound={setShowPrescriptionNotFound}
              handleLoadingScreenContinue={(prescriptionId) => {
                setShowPrescriptionLoadingView(false);
                handleSelectExistingPrescription(prescriptionId);
              }}
              handleAddNewPrescriptionClick={() => {
                setShowPrescriptionLoadingView(false);
                handleAddPrescription(product);
              }}
            />
          }
        />
      )}
      {showPrescriptionNotFound && (
        <PrimaryModal
          modalOpen={showPrescriptionNotFound}
          setModalOpen={setShowPrescriptionNotFound}
          cstmStyle={"prescriptionNotFoundModal"}
          modalInner={
            <PrescriptionNotFoundView
              toggle={() => setShowPrescriptionNotFound(false)}
              type="expired"
              continueWithoutPrescriptionVisible={false}
              handleShowPrescription={() => {}}
              handleAddNewPrescriptionClick={() => {
                setShowPrescriptionNotFound(false);
                handleAddPrescription(product);
              }}
              userType={userData?.userType}
            />
          }
        />
      )}
      {showLoginPopUp && !userData?.userType && (
        <PrimaryModal
          modalOpen={showLoginPopUp}
          setModalOpen={setShowLoginPopUp}
          cstmStyle={"loginPopUpModal"}
          modalInner={
            <LoginForm
              setSnackBar={setSnackBar}
              formHead={"Sign Into Your Account"}
              formMessage={""}
              cstmStyles="sideBar"
              t={i18n.t}
            />
          }
        />
      )}
    </div>
  );
};

const ProductSection = ({
  cartData,
  getCartDetails,
  userData,
  setCartData,
  isEditClick,
  setIsEditClick,
  isAgent,
  setUserData,
  showPrescriptionListAfterMergeCart,
  setShowPrescriptionListAfterMergeCart,
  ids,
}: cartProductSectionPropsType) => {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;
  const [autoShipOpen, setAutoShipOpen] = useState(false);
  const [selectedProductForAutoShip, setSelectedProductForAutoShip] =
    useState<CartOrder | null>(null); //give correct type
  const [showSamePrescriptionModalCnf, setShowSamePrescriptionModalCnf] =
    useState<boolean>(false);
  const [openRxListForGuest, setOpenRxListForGuest] = useState<boolean>(false);
  const [usedRxxListForSamePrescription, setUsedRxListForSamePrescription] =
    useState<UsedRxListItemFromCartDTO[]>([]);
  const [prescriptionCount, setPrescriptionCount] = useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [openedItem, setOpenedItem] = useState<number | null>(null);
  const [loyaltyClubDetails, setLoyaltyClubDetails] =
    useState<LoyaltyClubDTO | null>(null);
  const [loyaltyBenefitClick, setLoyaltyBenefitClick] =
    useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>("");
  const [isPdfFile, setIsPdfFile] = useState<boolean>(false);
  const [pdfSrc, setPdfSrc] = useState<string>("");
  const [patientPaperCaptureId, setPatientPaperCaptureId] = useState<number>(0);
  const [guestPaperCaptureId, setGuestPaperCaptureId] = useState<string>("");
  const [loyaltyClubOptions, setLoyaltyClubOptions] = useState<
    LoyaltyClubOptionType[]
  >([]);
  const [checkedLoyaltyType, setCheckedLoyaltyType] =
    useState<LoyaltyClubOptionType | null>(null);
  const [promotionCode, setPromotionCode] = useState<string>("");
  const [promotionCodeValid, setPromotionCodeValid] = useState<boolean>(false);
  const [appliedPromotion, setAppliedPromotion] =
    useState<AppliedPromotionDataType[]>();
  const [viewPrescriptionModalOpen, setViewPrescriptionModalOpen] =
    useState<boolean>(false);
  const [voToolModal, setVoToolModal] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [prescriptionHeaders, setPrescriptionHeaders] = useState<any[]>([]);
  const [brandHelpText, setBrandHelpText] = useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = useState<string>("");
  const [storeId, setStoreId] = useState<string>("");
  const [storeNumber, setStoreNumber] = useState<number>(
    Number(getDefaultStoreNumberFromLocalStorage())
  );
  const [prescriptionFormValues, setPrescriptionFormValues] = useState<any>({});
  const [selectedPrescription, setSelectedPrescription] = useState<any | null>(
    null
  );
  const [prescriptionType, setPrescriptionType] = useState<string>("");
  const [isPrescriptionEditAllowed, setIsPrescriptionEditAllowed] =
    useState<boolean>(false);

  const router = useRouter();
  const query = router?.query;
  const { showSnackBar } = useSnackBar();
  const [stockChoiceStates, setStockChoiceStates] = useState<{
    [productId: string]: boolean;
  }>(() => {
    const initialState: { [productId: string]: boolean } = {};

    cartData?.CartOrders.forEach((order) => {
      if (order.OrderTypeCode === orderTypeCode.OTC.code) {
        initialState[order.Id] = true;
      }
    });

    return initialState;
  });
  const [productForStockChoiceToggle, setProductForStockChoiceToggle] =
    useState<CartOrder | null>(null);
  const hasPageBeenRendered = useRef(false);
  const [isRecurringCheckbox, setIsRecurringCheckbox] =
    useState<boolean>(false);
  const [isRecurringCLProduct, setIsRecurringCLProduct] =
    useState<CartOrder | null>(null);
  const dispatch = useAppDispatch();
  const [productToEdit, setProductToEdit] = useState<CartOrder | null>(null);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] =
    React.useState<rxHeadersBasedOnBrandDTO>({
      leftBrand: null,
      rightBrand: null,
    });
  const [rxHelpingTexts, setRxHelpingTexts] = React.useState<helpingTextsDTO>({
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
    baseCurveHelpText: "",
    diameterHelpText: "",
    brandHelpText: "",
  });
  const [addContactRxModal, setAddContactRxModal] = useState<boolean>(false);
  const [viewContactPrescriptionModal, setViewContactPrescriptionModal] =
    useState<boolean>(false);
  const [deleteCartData, setDeleteCartData] = useState<{
    cartId: string;
    orderId: string;
    product: CartOrder;
  } | null>(null);
  const [showRemoveLoyaltyBenefit, setShowRemoveLoyaltyBenefit] =
    useState(false);
  const [inventoryLWProductData, setInventoryLWProductData] =
    useState<LensWarrantyProductDataType>();
  const [referAFriendLCData, setReferAFriendLCData] =
    useState<ReferAFriendDetailsDTO | null>(null);
  const [cartLoyaltyPopUp, setCartLoyaltyPopUp] = useState<boolean>(false);
  const [isSingleVision, setIsSingleVision] = useState<boolean>(false);
  const [cartOrderId, setCartOrderId] = useState<string>("");
  const [spOrderMeasurements, setSpOrderMeasurements] =
    useState<MeasurementsDTO>();
  const [show2ndPairPopUp, setShow2ndPairPopUp] = useState<boolean>(false);
  const [isPofEdit, setIsPofEdit] = useState<boolean>(false);
  const [isPsfEdit, setIsPsfEdit] = useState<boolean>(false);
  const [isAddPresFromCart, setIsAddPresFromCart] = useState<boolean>(false);
  const [cartOrderCategoryCode, setCartOrderCategoryCode] =
    useState<string>("");
  const [cartWarrantyTypeId, setCartWarrantyTypeId] = useState<number>(0);

  const [rxOverrideTypeOptions, setRxOverrideTypeOptions] = useState<
    {
      Id: number;
      Code: string;
      Description: string;
    }[]
  >([]);

  const attachComponentActiveRefs = useRef({
    setSelectLensesModalVisible: null as
      | null
      | ((value: React.SetStateAction<boolean>) => void),
  });

  const getRxOverRideDropdownOptions = () => {
    getRxOverRideTypeDropdownOptions()
      .then((res) => {
        const result = res.data.Result;
        setRxOverrideTypeOptions(result);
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
  const callOverrideTypeApi = () => {
    if (
      cartData?.CartOrders.some(
        (product) =>
          product.OrderTypeCode === "SP" &&
          (product?.Prescription?.LeftAdd || product?.Prescription?.RightAdd) &&
          product?.LineItems.some((item) => item.ItemNumber === "SV")
      )
    ) {
      getRxOverRideDropdownOptions();
    }
  };

  useEffect(() => {
    if (cartData?.CartOrders && rxOverrideTypeOptions.length === 0) {
      callOverrideTypeApi();
    }
  }, [cartData]);

  const showRxOverRideDropdown = (product: CartOrder) => {
    if (
      product.OrderTypeCode === "SP" &&
      (product?.Prescription?.LeftAdd || product?.Prescription?.RightAdd) &&
      product?.LineItems.some((item) => item.ItemNumber === "SV")
    )
      return true;
    return false;
  };

  async function handleRxOverrideChange(
    e: SelectChangeEvent<string>,
    product: CartOrder
  ): Promise<void> {
    const payload = {
      CartId: cartData?.Id ? +cartData?.Id : 0,
      CartOrderId: product.Id,
      RxOverrideTypeId: Number(e.target.value),
    };
    const token = await fetchRecaptchaToken("Save_Rx_Override_Type");

    saveRxOverrideTypeOptionForOrder(
      payload,
      userData?.userType,
      token as string
    )
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCartDetails();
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

  const setHelpingTexts = (result: any) => {
    const brandHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const baseCurveHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const diameterHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const sphereHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const cylinderHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const addHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const axisHelpText = result?.RxHelpingTexts?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    setRxHelpingTexts({
      sphereHelpText: sphereHelpText,
      cylinderHelpText: cylinderHelpText,
      addHelpText: addHelpText,
      axisHelpText: axisHelpText,
      baseCurveHelpText: baseCurveHelpText,
      diameterHelpText: diameterHelpText,
      brandHelpText: brandHelpText,
    });
  };
  const handleAddContactRx = async (LineItems: any) => {
    const leftBrandId = LineItems?.filter(
      (item: any) => (item?.Eye as string).toLowerCase() === "left"
    )[0];
    const rightBrandId = LineItems?.filter(
      (item: any) => (item?.Eye as string).toLowerCase() === "right"
    )[0];
    if (leftBrandId && rightBrandId) {
      const [leftBrand, rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          leftBrandId?.ItemNumber ? leftBrandId?.ItemNumber : "",
          leftBrandId?.ColorId ? leftBrandId?.ColorId : 0,
          "cl",
          leftBrandId?.SubBrandId ? leftBrandId?.SubBrandId : ""
        ),
        getRxRangeBasedOnBrandIdItemNumber(
          rightBrandId?.ItemNumber ? rightBrandId?.ItemNumber : "",
          rightBrandId?.ColorId ? rightBrandId?.ColorId : 0,
          "cl",
          rightBrandId?.SubBrandId ? rightBrandId?.SubBrandId : ""
        ),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: rightBrandData,
      });
      setHelpingTexts(leftBrandData);
      setAddContactRxModal(true);
    } else if (leftBrandId && !rightBrandId) {
      const [leftBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          leftBrandId?.ItemNumber ? leftBrandId?.ItemNumber : "",
          leftBrandId?.ColorId ? leftBrandId?.ColorId : 0,
          "cl",
          leftBrandId?.SubBrandId
        ),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: null,
      });
      setHelpingTexts(leftBrandData);
      setAddContactRxModal(true);
    } else if (!leftBrandId && rightBrandId) {
      const [rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          rightBrandId?.ItemNumber ? rightBrandId?.ItemNumber : "",
          rightBrandId?.ColorId ? rightBrandId?.ColorId : 0,
          "cl",
          rightBrandId?.SubBrandId ? rightBrandId?.SubBrandId : ""
        ),
      ]);
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: null,
        rightBrand: rightBrandData,
      });
      setHelpingTexts(rightBrandData);
      setAddContactRxModal(true);
    }
  };
  const getRightLeftBrandData = async (
    leftBrandId: number,
    rightBrandId: number,
    lineItems: any
  ) => {
    const leftData = lineItems?.filter(
      (item: any) => (item?.Eye as string).toLowerCase() === "left"
    )[0];
    const rightData = lineItems?.filter(
      (item: any) => (item?.Eye as string).toLowerCase() === "right"
    )[0];

    if (leftBrandId && rightBrandId) {
      const [leftBrand, rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          leftData?.ItemNumber ? leftData?.ItemNumber : "",
          leftData?.ColorId ? leftData?.ColorId : 0,
          "cl",
          leftBrandId
        ),
        getRxRangeBasedOnBrandIdItemNumber(
          rightData?.ItemNumber ? rightData?.ItemNumber : "",
          rightData?.ColorId ? rightData?.ColorId : 0,
          "cl",
          rightBrandId
        ),
      ]);
      setViewContactPrescriptionModal(true);
      const leftBrandData = leftBrand?.data?.Result;
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: rightBrandData,
      });
      setHelpingTexts(leftBrandData);
    } else if (leftBrandId && !rightBrandId) {
      const [leftBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          leftData?.ItemNumber ? leftData?.ItemNumber : "",
          leftData?.ColorId ? leftData?.ColorId : 0,
          "cl",
          leftBrandId
        ),
      ]);
      setViewContactPrescriptionModal(true);
      const leftBrandData = leftBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: null,
      });
      setHelpingTexts(leftBrandData);
    } else if (!leftBrandId && rightBrandId) {
      const [rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          rightData?.ItemNumber ? rightData?.ItemNumber : "",
          rightData?.ColorId ? rightData?.ColorId : 0,
          "cl",
          rightBrandId
        ),
      ]);
      setViewContactPrescriptionModal(true);
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: null,
        rightBrand: rightBrandData,
      });
      setHelpingTexts(rightBrandData);
    }
  };

  const handleViewContactRx = useEffect(() => {
    if (isRecurringCLProduct) {
      handleRecurringChange(
        isRecurringCLProduct?.Id as string,
        isRecurringCheckbox
      );
    }
  }, [isRecurringCheckbox]);

  useEffect(() => {
    if (cartData?.CartOrders) {
      setCartLoyaltyPopUp(cartData?.ShowLoyaltyPopup as boolean);
    }
  }, [cartData?.CartOrders]);

  useEffect(() => {
    if (cartData?.CartOrders) {
      setShow2ndPairPopUp(cartData?.Show2NdPairPop as boolean);
    }
  }, [cartData?.CartOrders]);

  const handleRecurringChange = async (
    orderId: string,
    checkboxValue: boolean
  ) => {
    const payload: updateIsRecurringPayloadType = {
      IsRecurring: checkboxValue,
    };
    const captchaToken = await fetchRecaptchaToken("Update_Is_Recurring");
    await updateIsRecurring(
      cartData?.Id as string,
      orderId,
      payload,
      captchaToken
    )
      .then((res) => {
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
  };

  const handleToggleStockChoice = (
    event: React.ChangeEvent<HTMLInputElement>,
    product: CartOrder
  ) => {
    const productId = product.Id;
    const newState = {
      ...stockChoiceStates,
      [productId]: event.target.checked,
    };

    setStockChoiceStates(newState);
    setProductForStockChoiceToggle(product);
  };

  const toggleStockChoiceForAssociate = async () => {
    await toggleStockChoice(
      cartData?.Id as string,
      stockChoiceStates[productForStockChoiceToggle?.Id as string],
      productForStockChoiceToggle?.Id as string,
      productForStockChoiceToggle?.LineItems[0].Id as string
    )
      .then((res) => {
        getCartDetails();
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
  };

  useEffect(() => {
    if (hasPageBeenRendered.current) {
      toggleStockChoiceForAssociate();
    }
    hasPageBeenRendered.current = true;
  }, [stockChoiceStates]);

  useEffect(() => getLoyaltyClubs(), [cartData]);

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
  }, [typeof window !== "undefined" && localStorage]);
  useEffect(() => {
    if (checkedLoyaltyType) handleLoyaltyAddToCart();
  }, [checkedLoyaltyType]);

  const handleDetailsOpening = (index: number) => {
    if (openedItem !== index) setOpenedItem(index);
    else setOpenedItem(null);
  };

  const unbxdTrackOrder = (payload: any) => {
    const Unbxd: IUnbxd | null = getUnbxd();
    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("addToCart", payload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  };

  const addDuplicateOrderInCart = async (product: CartOrder) => {
    const token = await fetchRecaptchaToken("Add_Duplicate_Cart_Order");
    DuplicateCartOrder(cartData?.Id as string, product.Id, token)
      .then((res) => {
        getCartDetails();
        if (userData?.userType !== USER_TYPE.ASSOCIATE) {
          dispatch(updateCartId(cartData?.Id));
          const payload = {
            pid: `${product.Id}`,
            variantId: ``,
            qty: `1`,
            price: `${product?.TotalRetail}`,
            requestId: `${localStorage.getItem("unbxd-request-id")}`,
          };
          unbxdTrackOrder(payload);
        }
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
  };

  const handleDuplicateClick = (product: CartOrder) => {
    const data = cartData?.CartOrders?.filter((order) => {
      return order.Id === product.Id;
    })!;

    const duplicateItem: any[] = data.map((item) => {
      return item?.LineItems?.map((product: any) => {
        return getCartPagePayloadForGTM(product);
      });
    })!;
    const filteredData = duplicateItem
      .map((innerArray) => innerArray.filter((item: any) => item !== null))
      .filter((innerArray) => innerArray.length > 0);

    const deleteItemData = filteredData.length ? filteredData.flat() : [];

    AddGTMEvent({
      event: GA_TAG_EVENTS.ADD_TO_CART,
      [GA_TAG_VARIABLE_PRODUCT]: {
        currency: "USD",
        value: data[0]?.TotalRetail,
        items: deleteItemData,
      },
    });
    addDuplicateOrderInCart(product);
  };

  const checkItemNumber = (product: CartOrder, itemNumbers: string[]) => {
    if (product?.OrderTypeCode === orderTypeCode.LOYALTY_CLUB.code) {
      if (product && product.LineItems && Array.isArray(product.LineItems)) {
        return product.LineItems.some((item) =>
          itemNumbers.includes(item.ItemNumber)
        );
      }
    }
    return false;
  };
  const unbxdRemoveCart = (payload: any) => {
    const Unbxd: IUnbxd | null = getUnbxd();

    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("cartRemoval", payload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  };
  const handleRemoveClick = async (
    cartId: string,
    orderId: string,
    ItemCode?: string,
    product?: CartOrder
  ) => {
    const data = cartData?.CartOrders?.filter((order) => {
      return order.Id === orderId;
    })!;

    const deletedItem: any[] = data.map((item) => {
      return item?.LineItems?.map((product: any) => {
        return getCartPagePayloadForGTM(product);
      });
    })!;
    const filteredData = deletedItem
      .map((innerArray) => innerArray.filter((item: any) => item !== null))
      .filter((innerArray) => innerArray.length > 0);

    const payload = {
      pid: `${product?.LineItems[0]?.MasterProductId}`,
      variantId: `${(product?.LineItems[0] as any)?.VariantId || ""}`,
      qty: `${product?.LineItems[0]?.Quantity}`,
      price: `${product?.TotalRetail}`,
    };

    const deleteItemData = filteredData.length ? filteredData.flat() : [];

    AddGTMEvent({
      event: GA_TAG_EVENTS.REMOVE_FROM_CART,
      [GA_TAG_VARIABLE_PRODUCT]: {
        currency: "USD",
        value: data[0]?.TotalRetail,
        items: deleteItemData,
      },
    });
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      deleteCartItemAssociate(cartId, orderId)
        .then((res) => {
          const message = res?.data?.SuccessMessage;
          showSnackBar(
            message || CART_MESSAGES.CART_REMOVE_SUCCESS,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getCartDetails();
          dispatch(updateCartId(cartId));
          if (
            checkItemNumber(product as CartOrder, ["FC", "VC2", "VC4"]) ||
            ["FC", "VC2", "VC4"].includes(ItemCode as string)
          ) {
            getLoyaltyClub();
            setLoyaltyBenefitClick(false);
            setShowRemoveLoyaltyBenefit(false);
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
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      const recaptchaToken = await fetchRecaptchaToken("Remove_Cart_Item");
      deleteCartItemPatient(cartId, orderId, recaptchaToken)
        .then((res) => {
          const message = res?.data?.SuccessMessage;
          showSnackBar(
            message || CART_MESSAGES.CART_REMOVE_SUCCESS,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getPatientCartData(userData, router, true);
          getCartDetails();
          dispatch(updateCartId(cartId));
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      unbxdRemoveCart(payload);
    } else {
      const token = await fetchRecaptchaToken("Delete_Cart_Item");
      deleteCartItemGuest(cartId, orderId, token)
        .then((res) => {
          const message = res?.data?.SuccessMessage;
          getGuestCartData(router, true);
          showSnackBar(
            message || CART_MESSAGES.CART_REMOVE_SUCCESS,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getCartDetails();
          dispatch(updateCartId(cartId));
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      unbxdRemoveCart(payload);
    }
  };

  const getMasterProductIds = () => {
    const keys = Object.keys(stepObject);
    let masterProductIds: number[] = [];

    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      masterProductIds = [
        ...masterProductIds,
        ...stepData.stepMasterProductIds,
      ];
    });
    return masterProductIds;
  };

  const handleEditClick = (product: CartOrder) => {
    if (product?.Prescription != null) {
      const { Id } = product?.Prescription;
      if (Id == null) {
        const {
          RightSphere,
          LeftSphere,
          RightCylinder,
          LeftCylinder,
          RightAxis,
          LeftAxis,
          RightAdd,
          LeftAdd,
          RightMonoPd,
          LeftMonoPd,
        } = product?.Prescription;
        localStorage.setItem(
          "addNewPrescriptionData",
          JSON.stringify({
            RightSphere,
            LeftSphere,
            RightCylinder,
            LeftCylinder,
            RightAxis,
            LeftAxis,
            RightAdd,
            LeftAdd,
            RightMonoPd,
            LeftMonoPd,
          })
        );
      } else
        localStorage.setItem(
          "addNewPrescriptionData",
          JSON.stringify({
            rxId: product?.Prescription?.Id,
          })
        );
    } else {
      sessionStorage.setItem("ValidateRx", "false");
    }
    const frameItem = product?.LineItems?.find(
      (item) => item?.ProductTypeCode === productTypeCode.FRAME
    );
    if (product?.ParentOrderId && frameItem) {
      frameItem.ParentOrderId = product?.ParentOrderId;
    }
    if (frameItem) {
      localStorage.setItem("viewProductData", JSON.stringify(frameItem));
    }
    //INFO: set edit data into localStorage for lens selection
    localStorage.setItem(
      "editProductData",
      JSON.stringify({ orderId: product?.Id, cartId: cartData?.Id })
    );
    let hasPofItem = false;
    let hasPsfItem = false;
    localStorage.setItem("pofForm", JSON.stringify(product?.Pof));

    if (product?.Pof?.FrameId === null) {
      hasPofItem = true;
    }
    if (product?.Pof && product?.Pof?.FrameId !== null) {
      hasPsfItem = true;
    }
    if (product?.ParentOrderId && !query.orderId) {
      const newQuery = {
        ...query,
        orderId: product?.ParentOrderId,
      };

      router.push({
        pathname: router.pathname,
        query: newQuery,
      });
    }
    recoverVooToolDataForEditOrder({
      leftOcHt: product?.LeftOCHt?.toString(),
      rightOcHt: product?.RightOCHt?.toString(),
      leftPd: product?.LeftPd?.toString(),
      rightPd: product?.RightPd?.toString(),
      leftSegHt: product?.LeftEyeProgressive?.toString(),
      rightSegHt: product?.RightEyeProgressive?.toString(),
    });
    setIsPofEdit(hasPofItem);
    setIsPsfEdit(hasPsfItem);
    setProductToEdit(product);
    setIsEditClick(true);
  };

  const handleEditCart = async () => {
    const masterProductIds = getMasterProductIds();
    const vooToolData = getVooToolData();
    const pof = localStorage.getItem("pofForm");
    const prescriptionparsedData = JSON.parse(
      localStorage.getItem("addNewPrescriptionData") || "{}"
    );
    const frameDetail = JSON.parse(
      localStorage.getItem("viewProductData") || "{}"
    );
    // check is edit remake exchange order , we must have ParentOrderId in viewProductData
    const parentOrderId = query.orderId
      ? query.orderId
      : frameDetail?.ParentOrderId;

    const paylaodForAssociate: any = {
      Id: cartData?.Id,
      PatientId: cartData?.PatientId,
      CreatedByStoreId: storeId as string,
      CreatedForStoreId: storeId as string,
      OrderCategoryCode: cartData?.OrderCategoryCode,
      OrderTypeCode: productToEdit?.OrderTypeCode,
      RxId: productToEdit?.Prescription?.Id,
      Orders: [
        {
          Id: productToEdit?.Id,
          LineItems: getLineItemsArray(masterProductIds),
          Prescription: productToEdit?.Prescription
            ? {
              ...productToEdit?.Prescription,
              PrescriptionId: productToEdit?.Prescription?.Id,
            }
            : null,
          pof: pof ? JSON.parse(pof) : null,
          ...vooToolData,
          OrderCategoryCode: cartData?.OrderCategoryCode,
          OrderTypeCode: productToEdit?.OrderTypeCode,
          RXOverrideTypeId: prescriptionparsedData?.rxOverrideTypeId || null,
          VoPatientPaperCaptureIDs: productToEdit?.VoPatientPaperCaptureIDs,
          SelectedMasterProductIdsCsv: masterProductIds.join(","),
          SelectedLensSelectionBundleItemIdsCsv:
            getSelectedBundleItemIds(stepObject).join(","),
          SelectedProductVariantIdsCsv: frameDetail?.ProductVariantId,
          ParentOrderId: parentOrderId ? parentOrderId : undefined,
        },
      ],
      IsAgentView: isAgent,
      EventId: localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null,
    };

    const paylaodForPatient: any = {
      Id: cartData?.Id,
      PatientId: cartData?.PatientId,
      OrderCategoryCode: cartData?.OrderCategoryCode,
      OrderTypeCode: productToEdit?.OrderTypeCode,
      RxId: productToEdit?.Prescription?.Id,
      Orders: [
        {
          Id: productToEdit?.Id,
          LineItems: getLineItemsArray(masterProductIds),
          Prescription: productToEdit?.Prescription
            ? {
              ...productToEdit?.Prescription,
              PrescriptionId: productToEdit?.Prescription?.Id,
            }
            : null,
          ...vooToolData,
          OrderCategoryCode: cartData?.OrderCategoryCode,
          OrderTypeCode: productToEdit?.OrderTypeCode,
          RXOverrideTypeId: prescriptionparsedData?.rxOverrideTypeId || null,
          VoPatientPaperCaptureIDs: productToEdit?.VoPatientPaperCaptureIDs,
          SelectedMasterProductIdsCsv: masterProductIds.join(","),
          SelectedLensSelectionBundleItemIdsCsv:
            getSelectedBundleItemIds(stepObject).join(","),
          SelectedProductVariantIdsCsv: frameDetail?.ProductVariantId,
        },
      ],
      IsAgentView: isAgent,
      EventId: localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null,
    };

    const payLoadForGuest: any = {
      id: getGuestToLocalStorage(),
      OrderCategoryCode: cartData?.OrderCategoryCode,
      OrderTypeCode: productToEdit?.OrderTypeCode,
      RxId: productToEdit?.Prescription?.Id,
      Orders: [
        {
          Id: productToEdit?.Id,
          LineItems: getLineItemsArray(masterProductIds),
          Prescription: productToEdit?.Prescription
            ? {
              ...productToEdit?.Prescription,
              PrescriptionId: productToEdit?.Prescription?.Id,
            }
            : null,
          ...vooToolData,
          OrderCategoryCode: cartData?.OrderCategoryCode,
          OrderTypeCode: productToEdit?.OrderTypeCode,
          RXOverrideTypeId: prescriptionparsedData?.rxOverrideTypeId || null,
          VoPatientPaperCaptureIDs: productToEdit?.VoPatientPaperCaptureIDs,
          SelectedMasterProductIdsCsv: masterProductIds.join(","),
          SelectedLensSelectionBundleItemIdsCsv:
            getSelectedBundleItemIds(stepObject).join(","),
          SelectedProductVariantIdsCsv: frameDetail?.ProductVariantId,
        },
      ],
      IsAgentView: isAgent,
      EventId: localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null,
    };

    if (cartData?.WarrantyTypeId) {
      paylaodForAssociate.WarrantyTypeId = cartData?.WarrantyTypeId;
      paylaodForPatient.WarrantyTypeId = cartData?.WarrantyTypeId;
      payLoadForGuest.WarrantyTypeId = cartData?.WarrantyTypeId;
    }

    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      associateAddToCart(paylaodForAssociate)
        .then((res) => {
          setIsEditClick(false);
          setCartData(res.data.Result);
          removeMeasurementFromLocalStorage();
          sessionStorage.removeItem("ValidateRx");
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
      const captchaToken = await fetchRecaptchaToken("Add_To_Cart_Patient");
      addToCartPatient(paylaodForPatient, storeNumber, captchaToken)
        .then((res) => {
          setIsEditClick(false);
          setCartData(res.data.Result);
          removeMeasurementFromLocalStorage();
          sessionStorage.removeItem("ValidateRx");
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
          setIsEditClick(false);
          setCartData(res.data.Result);
          removeMeasurementFromLocalStorage();
          sessionStorage.removeItem("ValidateRx");
        })
        .catch((err) => {
          showSnackBar(
            err.message ? err.message : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const toggleEditPage = () => {
    setIsEditClick(!isEditClick);
  };

  const getLoyaltyClubs = () => {
    const currentStore = localStorage.getItem("selectedStore");
    if (currentStore && userData?.userType === USER_TYPE.ASSOCIATE) {
      const storeId = JSON.parse(currentStore).Id;
      getCartLoyaltyClubs(storeId, cartData?.Id as string)
        .then((res) => {
          const filteredLoyalties = res.data.Result.filter(
            (item: any) => item.ShowOnUI
          );
          setLoyaltyClubOptions(filteredLoyalties);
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

  const handleLoyaltyAddToCart = async () => {
    let payload: eyeExamAddToCartPayloadType;
    const patient = localStorage.getItem("CurrentSelectedPatient");
    const currentStore = localStorage.getItem("selectedStore");
    if (currentStore && patient) {
      payload = {
        Id: cartData?.Id as string,
        CreatedByStoreId: JSON.parse(currentStore).Id,
        CreatedForStoreId: JSON.parse(currentStore).Id,
        PatientId: JSON.parse(patient).Id,
        OrderCategoryCode: ORDER_CATEGORY_CODE.NEW,
        orders: [
          {
            OrderTypeCode: orderTypeCode.LOYALTY_CLUB.code,
            LineItems: [
              {
                ProductVariantId: Number(checkedLoyaltyType?.ProductVariantId),
                MasterProductId: Number(checkedLoyaltyType?.MasterProductId),
                Quantity: 1,
              },
            ],
          },
        ],
      };

      associateAddToCart(payload)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getCartDetails();
          getLoyaltyClub();
        })
        .catch((err) => {
          setCheckedLoyaltyType(null);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };
  const patient = localStorage.getItem("CurrentSelectedPatient");

  const getLoyaltyClub = async () => {
    if (userData?.userType === USER_TYPE.PATIENT && cartData?.PatientId) {
      getLoyaltyClubDetailsForPatient(cartData?.PatientId)
        .then((response) => {
          setLoyaltyClubDetails(response?.data?.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      if (cartData?.PatientId) {
        getLoyaltyClubDetails(cartData?.PatientId, cartData?.Id)
          .then((response) => {
            setLoyaltyClubDetails(response?.data?.Result);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    }
  };

  const getCorrectLineItemsOrderForCl = (lineItems: LineItem[]): LineItem[] => {
    if (
      lineItems?.length > 1 &&
      (lineItems[0]?.Eye as string).toLowerCase() === "left"
    ) {
      return [lineItems[1], lineItems[0]];
    } else {
      return lineItems;
    }
  };

  const handleRedeemedLoyaltyPoint = async (
    loyaltyId: number,
    cartGuid: string | null
  ) => {
    const token = await fetchRecaptchaToken("Redeem_Loyalty_Club_Patient");
    if (userData?.userType === USER_TYPE.PATIENT && cartData?.PatientId) {
      redeemLoyaltyClubForPatient(
        parseInt(cartData?.Id),
        loyaltyId,
        cartData?.PatientId,
        token
      )
        .then((res) => {
          getCartDetails();
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setCartLoyaltyPopUp(false);
          setShowRemoveLoyaltyBenefit(true);
        })
        .catch((err) => {
          setCartLoyaltyPopUp(false);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      if (cartData?.Id) {
        redeemLoyaltyClub(parseInt(cartData?.Id), loyaltyId, cartGuid)
          .then((res) => {
            getCartDetails();
            showSnackBar(
              res.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            setCartLoyaltyPopUp(false);
            setShowRemoveLoyaltyBenefit(true);
          })
          .catch((err) => {
            setCartLoyaltyPopUp(false);
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    }
  };

  const handleRemoveAppliedLoyaltyBenefit = async () => {
    const token = await fetchRecaptchaToken("Remove_Loyalty_Club_Patient");
    if (userData?.userType === USER_TYPE.PATIENT && cartData?.PatientId) {
      removeAppliedLoyaltyClubBenefitForPatient(
        cartData?.Id,
        cartData?.PatientId,
        token
      )
        .then((res) => {
          getCartDetails();
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setShowRemoveLoyaltyBenefit(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      if (cartData?.Id) {
        removeAppliedLoyaltyClubBenefit(cartData?.Id)
          .then((res) => {
            getCartDetails();
            showSnackBar(
              res.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            setShowRemoveLoyaltyBenefit(false);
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
    }
  };

  const cartOrdersWithoutShipping =
    cartData?.CartOrders &&
    cartData?.CartOrders?.filter((item: CartOrder) => {
      return item?.IsShippingOrder !== true;
    });

  const newcartOrders =
    cartOrdersWithoutShipping &&
    cartOrdersWithoutShipping?.filter((item: CartOrder) => {
      return item?.IsEyeWearProtectionPlan !== true;
    });

  useEffect(() => {
    (patient || userData?.userType === USER_TYPE.PATIENT) && getLoyaltyClub();
  }, [patient, userData]);

  const handleContactAddQuantity = async (
    productId: string,
    lineItemId: string,
    type: number,
    quantity?: number,
    product?: CartOrder
  ) => {
    if (
      product?.OrderTypeCode === orderTypeCode.OTC.code &&
      !checkIfOTCOrderIsFrameOnly(product) &&
      quantity === 1
    ) {
      setDeleteCartData({
        cartId: cartData?.Id as string,
        orderId: productId,
        product: product,
      });
      return;
    }
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      ContactAddQuantityAssociate(
        cartData?.Id as string,
        productId,
        lineItemId,
        type
      )
        .then(() => {
          getCartDetails();
          dispatch(updateCartId(cartData?.Id));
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
      const token = await fetchRecaptchaToken("Contact_Add_Quantity_Patient");
      ContactAddQuantityPatient(
        cartData?.Id as string,
        productId,
        lineItemId,
        type,
        token
      )
        .then(() => {
          const isContactQtyChange = true;
          getCartDetails(isContactQtyChange as boolean);
          getPatientCartData(userData, router, true);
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
      const token = await fetchRecaptchaToken("Contact_Add_Quantity_Guest");
      ContactAddQuantityGuest(
        cartData?.Id as string,
        productId,
        lineItemId,
        type,
        token
      )
        .then(() => {
          const isContactQtyChange = true;
          getCartDetails(isContactQtyChange as boolean);
          getGuestCartData(router, true);
          dispatch(updateCartId(cartData?.Id));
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

  const removeFrmeClub = (masterProductId: number, itemCode: string) => {
    cartData?.CartOrders.forEach((cartOrder) => {
      cartOrder.LineItems.forEach((lineItem) => {
        if (lineItem.MasterProductId === masterProductId)
          handleRemoveClick(cartData?.Id, cartOrder.Id, itemCode);
      });
    });
  };

  const addLensWarrantyForSpectacleOrder = async (
    cartId: string,
    orderId: string
  ) => {
    const payload: AddLensWarrantyPayloadType = {
      Items: [
        {
          ItemNumber: "LW",
          MasterProductId: 0,
          ProductVariantId: 0,
          VariantNumber: "",
        },
      ],
    };
    const recaptchaToken = await fetchRecaptchaToken("Add_Lens_Warranty");
    addLensWarranty(cartId, orderId, payload, recaptchaToken)
      .then((res) => {
        setCartData && setCartData(res.data.Result);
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
  };

  const getPriceForLensWarrantyItem = () => {
    let storeNumber: any = getDefaultStoreNumberFromLocalStorage();
    let storeId: any = "0";
    const storeDetails = localStorage?.getItem("selectedStore");
    if (storeDetails) {
      storeId = JSON.parse(
        localStorage?.getItem("selectedStore") as string
      )?.Id;
    }
    getPriceForLWItem(storeId, storeNumber)
      .then((res) => {
        setInventoryLWProductData(
          res.data.Result.find(
            (product: LensWarrantyProductDataType) => product.Code === "LW"
          )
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

  useEffect(() => {
    if (cartData && cartData?.CartOrders?.length > 0) {
      const spectacleOrders = cartData.CartOrders.filter(
        (item) => item.OrderTypeCode === orderTypeCode.SPECTACLE.code
      );

      if (spectacleOrders.length > 0) {
        getPriceForLensWarrantyItem();
      }
    }
  }, [cartData?.CartOrders]);

  useEffect(() => {
    setCartOrderCategoryCode(cartData?.OrderCategoryCode as string);
    cartData?.WarrantyTypeId &&
      cartData?.WarrantyTypeId > 0 &&
      setCartWarrantyTypeId(cartData?.WarrantyTypeId);
  }, [cartData]);

  // PRESCRIPTION RELATED FUNCTONS
  const associateSavePrescription = (payload: AddPrescriptionDTO) => {
    addPatientPrescription(payload)
      .then((res) => {
        const result = res?.data?.Result;
        setModalOpen(false);
        setViewPrescriptionModalOpen(false);
        setAddContactRxModal(false);
        setViewContactPrescriptionModal(false);
        attachRXToCart(payload, result?.Id);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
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
  };

  const associateUpdatePrescription = (payload: AddPrescriptionDTO) => {
    updatePatientPrescription(payload)
      .then((res) => {
        setModalOpen(false);
        setViewPrescriptionModalOpen(false);
        attachRXToCart(payload, payload?.Id);
        setAddContactRxModal(false);
        setViewContactPrescriptionModal(false);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const patientSavePrescription = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("Add_Rx");
    addMyAccountPrescription(payload, token)
      .then((res) => {
        const result = res?.data?.Result;
        setModalOpen(false);
        setViewPrescriptionModalOpen(false);
        attachRXToCart(payload, result?.Id);
        setAddContactRxModal(false);
        setViewContactPrescriptionModal(false);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const patientUpdatePrescription = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("Update_Rx");
    updatePatientRx(payload, token)
      .then((res) => {
        setViewPrescriptionModalOpen(false);
        setModalOpen(false);
        setAddContactRxModal(false);
        setViewContactPrescriptionModal(false);
        attachRXToCart(payload, payload?.Id);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const attachRXToCart = async (
    prescriptionData: any,
    prescriptionId?: string,
    fromCartPrescriptionGrid?: boolean,
    orderIdLocal?: string
  ) => {
    let payload;
    const prescriptionValues = convertPrescriptionDataForCart(prescriptionData);
    if (prescriptionId) {
      payload = {
        cartId: cartData?.Id,
        prescriptionId: prescriptionId ? prescriptionId : prescriptionData?.Id,
      };
    } else {
      payload = {
        cartId: cartData?.Id,
        ...prescriptionValues,
      };
    }
    const token = await fetchRecaptchaToken("Attach_Rx");
    attachRxToCart(
      payload,
      cartData?.Id as string,
      orderIdLocal ? orderIdLocal : orderId,
      token
    )
      .then((res) => {
        setModalOpen(false);
        setAddContactRxModal(false);
        setViewContactPrescriptionModal(false);
        setViewPrescriptionModalOpen(false);
        getCartDetails();
        setOpenRxListForGuest(false);
        setShowSamePrescriptionModalCnf(false);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (fromCartPrescriptionGrid) setOpenRxListForGuest(false);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const addRx = (payload: AddPrescriptionDTO) => {
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      associateSavePrescription(payload);
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      patientSavePrescription(payload);
    } else {
      attachRXToCart(payload);
    }
  };

  const updateRx = (payload: AddPrescriptionDTO) => {
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      associateUpdatePrescription(payload);
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      patientUpdatePrescription(payload);
    } else {
      attachRXToCart(payload);
    }
  };

  function handleAddNewRx(view: boolean, rxType: string): void {
    getRxSelectConfig()
      .then((res) => {
        setShowSamePrescriptionModalCnf(false);
        const result = res?.data?.Result;
        // SPHERE
        const sphereMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const sphereMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const sphereHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const sphereOptions = getPrescriptionOptionsArray(
          Number(sphereMin),
          Number(sphereMax),
          0.25,
          2
        );
        // CYLINDER
        const cylinderMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderOptions = getPrescriptionOptionsArray(
          Number(cylinderMin),
          Number(cylinderMax),
          0.25,
          2
        );
        // ADD
        const addMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const addMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MAX_CONFIG_CODE
        )[0]?.ConfigValue;
        const addHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const addOptions = getPrescriptionOptionsArray(
          Number(addMin),
          Number(addMax),
          0.25,
          2
        );
        // AXIS
        const axisMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const axisMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const axisHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const axisOptions = getPrescriptionOptionsArray(
          Number(axisMin),
          Number(axisMax),
          1,
          0
        );
        if (rxType === "contact") {
          setPrescriptionType("contact");
          const brandHelpText = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
          )[0].ConfigValue;
          setBrandHelpText(brandHelpText);
          const baseCurveHelpText = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
          )[0].ConfigValue;
          setBaseCurveHelpText(baseCurveHelpText);
          const diameterHelpText = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
          )[0].ConfigValue;
          setDiameterHelpText(diameterHelpText);

          const headers = getPatientContactHeaders(
            sphereOptions,
            axisOptions,
            cylinderOptions,
            addOptions,
            sphereHelpText,
            cylinderHelpText,
            addHelpText,
            axisHelpText
          );
          setPrescriptionHeaders(headers);
        }
        if (rxType === "patientEyeglass") {
          setPrescriptionType("patientEyeglass");
          // MONO PD
          const monoPdMin = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === MONO_PD_MIN_CONFIG_CODE
          )[0].ConfigValue;
          const monoPdMax = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === MONO_PD_MAX_CONFIG_CODE
          )[0].ConfigValue;
          const monoPdHelpText = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === MONO_PD_HELP_TEXT_CONFIG_CODE
          )[0].ConfigValue;
          const monoPdOptions = getPrescriptionOptionsArray(
            Number(monoPdMin),
            Number(monoPdMax),
            0.5,
            2
          );
          // PRISM
          const prismMin = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === PRISM_MIN_CONFIG_CODE
          )[0].ConfigValue;
          const prismMax = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === PRISM_MAX_CONFIG_CODE
          )[0].ConfigValue;
          const prismHelpText = result?.filter(
            (item: { ConfigCode: string; ConfigValue: string }) =>
              item.ConfigCode === PRISM_HELP_TEXT_CONFIG_CODE
          )[0].ConfigValue;
          const prismOptions = getPrescriptionOptionsArray(
            Number(prismMin),
            Number(prismMax),
            0.25,
            2
          );
          const headers = getPatientEyeGlassHeaders(
            sphereOptions,
            axisOptions,
            cylinderOptions,
            addOptions,
            monoPdOptions,
            prismOptions,
            sphereHelpText,
            cylinderHelpText,
            axisHelpText,
            addHelpText,
            monoPdHelpText,
            prismHelpText
          );
          setPrescriptionHeaders(headers);
        }
        if (view) {
          setViewPrescriptionModalOpen(true);
        } else {
          setModalOpen(true);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  const handleAddPrescription = (product: CartOrder) => {
    setOrderId(product?.Id);
    checkSPOrderIsWithMultifocalLens(product);
    product?.OrderTypeCode === "CL"
      ? handleAddContactRx(product?.LineItems)
      : handleAddNewRx(
        false,
        product?.OrderTypeCode === "CL" ? "contact" : "patientEyeglass"
      );
  };

  const showGuestPrescriptionList = (product: CartOrder) => {
    setOrderId(product?.Id);
    if (!userData?.userType && product?.OrderTypeCode === "SP") {
      getRxListForGuestFromCart(true);
      return;
    }
  };

  const handleViewAttachedPrescription = (product: CartOrder) => {
    setOrderId(product?.Id);
    handleRxFileThenView(
      product?.Prescription,
      product?.OrderTypeCode === "CL" ? "contact" : "patientEyeglass",
      product?.LineItems
    );
  };

  const handleRxFileThenView = (
    prescriptionData: any,
    type: string,
    lineItems: any
  ) => {
    setPdfSrc("");
    setIsPdfFile(false);
    if (
      userData?.userType === USER_TYPE.ASSOCIATE &&
      prescriptionData?.PatientPaperCaptureId
    ) {
      setPatientPaperCaptureId(prescriptionData.PatientPaperCaptureId);
      viewAssociateRxPaperCapture(
        prescriptionData.PatientPaperCaptureId,
        prescriptionData.patientId
      )
        .then((res) => {
          const response = res?.data?.Result?.BlobFile;
          const octetStream = response?.FileContents;
          if (response.FileDownloadName.includes(".pdf")) {
            setIsPdfFile(true);
          } else {
            setIsPdfFile(false);
          }
          const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
            url = URL.createObjectURL(blob);
          setPdfSrc(url);
          handleViewPrescription(prescriptionData, type, lineItems);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (
      userData?.userType === USER_TYPE.PATIENT &&
      prescriptionData?.PatientPaperCaptureId
    ) {
      setPatientPaperCaptureId(prescriptionData.PatientPaperCaptureId);
      viewCustomerRxPaperCapture(prescriptionData.PatientPaperCaptureId)
        .then((res) => {
          const response = res?.data?.Result?.BlobFile;
          const octetStream = response?.FileContents;
          if (response.FileDownloadName.includes(".pdf")) {
            setIsPdfFile(true);
          } else {
            setIsPdfFile(false);
          }
          const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
            url = URL.createObjectURL(blob);
          setPdfSrc(url);
          handleViewPrescription(prescriptionData, type, lineItems);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (
      (userData?.userType === USER_TYPE.ASSOCIATE ||
        userData?.userType === USER_TYPE.PATIENT) &&
      !prescriptionData?.PatientPaperCaptureId
    ) {
      handleViewPrescription(prescriptionData, type, lineItems);
    } else {
      getGuestRxPaperCaptue(prescriptionData?.CartPrescriptionPaperCaptureId)
        .then((res) => {
          const response = res?.data?.Result?.BlobFile;
          const octetStream = response?.FileContents;
          setGuestPaperCaptureId(
            prescriptionData?.CartPrescriptionPaperCaptureId
          );
          if (response.FileDownloadName.includes(".pdf")) {
            setIsPdfFile(true);
          } else {
            setIsPdfFile(false);
          }
          const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
            url = URL.createObjectURL(blob);
          setPdfSrc(url);
          handleViewPrescription(prescriptionData, type, lineItems);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleViewPrescription = (
    prescriptionData: any,
    type: string,
    lineItems: any
  ) => {
    let values;
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      getAssociateRxById(prescriptionData?.Id)
        .then((res) => {
          const data = res?.data?.Result;
          values =
            type !== "contact"
              ? convertToPrescriptionDataAssociatePatient(data)
              : convertToPrescriptionDataAssociatePatientContact(data);
          setPrescriptionFormValues(values);
          if (type === "contact") {
            getRightLeftBrandData(
              data?.LeftEyeEntity?.BrandId,
              data?.RightEyeEntity?.BrandId,
              lineItems
            );
          } else {
            handleAddNewRx(true, type);
          }
          setIsPrescriptionEditAllowed(data?.CanBeEdited);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userData?.userType === USER_TYPE.PATIENT) {
      getPatientRxById(prescriptionData?.Id)
        .then((res) => {
          const data = res?.data?.Result;
          values =
            type !== "contact"
              ? convertToPrescriptionDataAssociatePatient(data)
              : convertToPrescriptionDataAssociatePatientContact(data);
          setPrescriptionFormValues(values);
          if (type === "contact") {
            getRightLeftBrandData(
              data?.LeftEyeEntity?.BrandId,
              data?.RightEyeEntity?.BrandId,
              lineItems
            );
          } else {
            handleAddNewRx(true, type);
          }
          setIsPrescriptionEditAllowed(data?.CanBeEdited);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      values = convertToPrescriptionDataGuest(prescriptionData);
      setPrescriptionFormValues(values);
      if (type === "contact") {
        getRightLeftBrandData(
          prescriptionData?.LeftBrandId,
          prescriptionData?.RightBrandId,
          lineItems
        );
      } else {
        handleAddNewRx(true, type);
      }
      setIsPrescriptionEditAllowed(true);
    }
    setSelectedPrescription(prescriptionData);
    setPrescriptionType(type);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getRxListForGuestFromCart = (
    isSpectacleRx: boolean = true,
    tableParamChange: boolean = false
  ) => {
    const guestCartId = getGuestToLocalStorage();
    const params = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };
    if (guestCartId) {
      getCartRxListForGuest(guestCartId, isSpectacleRx, params)
        .then((res) => {
          const result = res?.data?.Result?.Results;
          setPrescriptionCount(res?.data?.Result?.RowCount);
          if (result?.length > 0) {
            if (!tableParamChange) setShowSamePrescriptionModalCnf(true);
            setUsedRxListForSamePrescription(result);
          } else {
            if (attachComponentActiveRefs.current.setSelectLensesModalVisible) {
              setShowSamePrescriptionModalCnf(false);
              attachComponentActiveRefs.current.setSelectLensesModalVisible(
                true
              );
              attachComponentActiveRefs.current.setSelectLensesModalVisible =
                null;
            }
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      if (attachComponentActiveRefs.current.setSelectLensesModalVisible) {
        setShowSamePrescriptionModalCnf(false);
        attachComponentActiveRefs.current.setSelectLensesModalVisible(true);
        attachComponentActiveRefs.current.setSelectLensesModalVisible = null;
      }
    }
  };

  useEffect(() => {
    if (openRxListForGuest) {
      getRxListForGuestFromCart(true, true);
    }
  }, [openRxListForGuest, page, rowsPerPage]);

  const closePrescriptionModal = () => {
    setViewPrescriptionModalOpen(false);
    setPrescriptionFormValues({});
    setSelectedPrescription(null);
  };

  function checkSPOrderIsWithMultifocalLens(order: CartOrder) {
    if (order.OrderTypeCode === "SP") {
      const SVLineItem = order.LineItems.find(
        (item) => item.ItemNumber === "SV"
      );
      if (!SVLineItem) {
        setIsAddPresFromCart(true);
      }
    }
  }

  const handleTogglePOF = (orderId: string, IsOnHold: boolean) => async () => {
    try {
      if (cartData?.Id) {
        const token = await fetchRecaptchaToken("Update_POF_Cart");
        const response = await updatePOFCart(
          cartData?.Id,
          orderId,
          IsOnHold,
          token
        );
        if (response.data.Result) {
          setCartData({
            ...cartData,
            CartOrders: cartData?.CartOrders?.map((order) => {
              if (order.Id === orderId) {
                return {
                  ...order,
                  Pof: {
                    ...order.Pof,
                    IsHoldPOF: IsOnHold,
                  },
                };
              }
              return order;
            }),
          });
          showSnackBar(response.data.SuccessMessage, "success");
        }
      }
    } catch (error: any) {
      showSnackBar(
        error.response
          ? error.response.data.Error.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    if (cartData) {
      const hasLoyaltyClub = cartData.CartOrders.some((order) =>
        order.LineItems.some(
          (lineItem) =>
            lineItem.LoyaltyClubs &&
            lineItem.LoyaltyClubs.length > 0 &&
            lineItem.LoyaltyClubs.some(
              (loyaltyClub) =>
                (loyaltyClub.PatientLoyaltyClubId &&
                  loyaltyClub.PatientLoyaltyClubId > 0) ||
                loyaltyClub.LoyaltyClubCartGuid
            )
        )
      );
      setShowRemoveLoyaltyBenefit(hasLoyaltyClub);
      // code to update the quantity in autoship modal
      const selectedAutoShip = cartData.CartOrders.find(
        (order) => order.Id === selectedProductForAutoShip?.Id
      );
      if (selectedAutoShip) {
        setSelectedProductForAutoShip(selectedAutoShip);
      }
    }
  }, [cartData]);

  const handleAddLensWarranty = (
    product: CartOrder,
    e: any,
    cartId: string,
    cartOrders: CartOrder[]
  ) => {
    if (cartData?.Id) {
      if (!e.target.checked) {
        const lensWarranty = cartOrders.find(
          (obj) =>
            (obj.ParentOrderId as unknown as string) === product.Id &&
            obj.LineItems[0].ProductName === "Lens Warranty"
        );
        setDeleteCartData({
          cartId: cartId,
          orderId: lensWarranty?.Id as unknown as string,
          product: product,
        });
      } else {
        addLensWarrantyForSpectacleOrder(cartData?.Id, product.Id);
      }
    }
  };
  useEffect(() => {
    if (
      loyaltyClubDetails &&
      loyaltyClubDetails?.ReferAFriendDetails.length > 0
    ) {
      const validReferAFriendObjects =
        loyaltyClubDetails?.ReferAFriendDetails?.filter(
          (obj) =>
            obj.TotalAvailableCount !== null && obj.TotalAvailableCount > 0
        );
      if (validReferAFriendObjects.length > 0) {
        const lowestIdReferAFriendObject = validReferAFriendObjects.reduce(
          (prev, curr) =>
            curr.Id !== undefined &&
              prev.Id !== undefined &&
              prev?.Id < curr?.Id
              ? prev
              : curr,
          validReferAFriendObjects[0]
        );

        setReferAFriendLCData(lowestIdReferAFriendObject);
      } else {
        setReferAFriendLCData(null);
      }
    }
  }, [loyaltyClubDetails]);

  const removeMeasurementFromLocalStorage = () => {
    localStorage.removeItem("left_eye_progressive");
    localStorage.removeItem("right_eye_progressive");
    localStorage.removeItem("left_oc_ht");
    localStorage.removeItem("right_oc_ht");
    localStorage.removeItem("left_pd");
    localStorage.removeItem("right_pd");
  };

  const handleMeasurementUpdate = () => {
    const measurements = {
      LeftSegHt: localStorage.getItem("left_eye_progressive") as number | null,
      RightSegHt: localStorage.getItem("right_eye_progressive") as
        | number
        | null,
      LeftOcHt: localStorage.getItem("left_oc_ht") as number | null,
      RightOcHt: localStorage.getItem("right_oc_ht") as number | null,
      LeftMonoPD: localStorage.getItem("left_pd") as number | null,
      RightMonoPD: localStorage.getItem("right_pd") as number | null,
    };

    updateMeasurements(cartData?.Id as string, cartOrderId, measurements)
      .then((res: any) => {
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Measurement updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setCartData(res.data.Result);
        removeMeasurementFromLocalStorage();
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        removeMeasurementFromLocalStorage();
      });
  };

  const disableAvailablePromotion = () => {
    return (
      cartData?.OrderCategoryCode === orderCategoryCode.REMAKE ||
      cartData?.OrderCategoryCode === orderCategoryCode.EXCHANGE
    );
  };

  const getPsfPofLabel = (product: CartOrder) => {
    const item = product.LineItems.find(
      (item) =>
        item?.ProductTypeCode === frameLabelConstants.POF ||
        item?.ProductTypeCode === frameLabelConstants.PSF
    );
    return item?.ProductTypeCode;
  };

  return (
    <>
      {/* TODO: Uncomment and fix while working on edit feature of cart items */}
      {/* <EditPrescription
        isVisible={showEditPrescriptionPage}
        toggle={() => setShowEditPrescriptionPage(prev => !prev)}
        handleSubmit={handleGlassEditSubmit}
      /> */}
      <div className={styles.productSection}>
        <div
          className={styles.loyaltyBenefitBlock}
          data-testid="royalty-benefit-text"
        >
          <div className={styles.innerContent}>
            {i18n.t("CART.WELCOME")}{" "}
            {cartData?.PatientName ? cartData?.PatientName : ""}!
          </div>
          {loyaltyClubDetails &&
            ((loyaltyClubDetails?.ContactsClubDetails !== null &&
              loyaltyClubDetails?.ContactsClubDetails?.TotalAvailableCount !==
              0) ||
              (loyaltyClubDetails?.FrameClubDetails !== null &&
                loyaltyClubDetails?.FrameClubDetails?.TotalAvailableCount !==
                0) ||
              (referAFriendLCData &&
                referAFriendLCData?.TotalAvailableCount !== 0)) && (
              <div>
                Loyalty Club Member
                <span onClick={() => setLoyaltyBenefitClick(true)}>
                  Use Loyalty Benefits
                </span>
              </div>
            )}
        </div>

        {loyaltyBenefitClick && !showRemoveLoyaltyBenefit && (
          <div
            className={styles.loyaltyBenefitBlock}
            style={{ marginTop: "4px" }}
            data-testid="royalty-benefit-text"
          >
            {loyaltyClubDetails &&
              loyaltyClubDetails?.ContactsClubDetails !== null &&
              loyaltyClubDetails?.ContactsClubDetails?.TotalAvailableCount !==
              0 && (
                <span
                  onClick={() =>
                    handleRedeemedLoyaltyPoint(
                      loyaltyClubDetails.ContactsClubDetails.Id,
                      loyaltyClubDetails.ContactsClubDetails.CartGuid as string
                    )
                  }
                >
                  {loyaltyClubDetails?.ContactsClubDetails?.Name}
                </span>
              )}
            {loyaltyClubDetails &&
              loyaltyClubDetails?.FrameClubDetails !== null &&
              loyaltyClubDetails?.FrameClubDetails?.TotalAvailableCount !==
              0 && (
                <span
                  onClick={() =>
                    handleRedeemedLoyaltyPoint(
                      loyaltyClubDetails?.FrameClubDetails.Id,
                      loyaltyClubDetails?.FrameClubDetails.CartGuid as string
                    )
                  }
                >
                  {loyaltyClubDetails?.FrameClubDetails?.Name}
                </span>
              )}
            {referAFriendLCData &&
              referAFriendLCData?.TotalAvailableCount !== 0 && (
                <span
                  onClick={() =>
                    handleRedeemedLoyaltyPoint(
                      referAFriendLCData?.Id as number,
                      referAFriendLCData?.CartGuid as string
                    )
                  }
                >
                  {referAFriendLCData?.Name}
                </span>
              )}
          </div>
        )}
        {showRemoveLoyaltyBenefit && (
          <div
            className={styles.loyaltyBenefitBlock}
            style={{ marginTop: "4px" }}
            data-testid="royalty-benefit-text"
          >
            <span onClick={() => handleRemoveAppliedLoyaltyBenefit()}>
              Remove Loyalty Benefits
            </span>
          </div>
        )}
        <div>
          {newcartOrders &&
            newcartOrders
              ?.filter(
                (product) => product.OrderTypeCode !== orderTypeCode.WARRANTY.code
              )
              .map((product: CartOrder, productIndex: number) => {
                const hasLineItemFR = getSPOrderFRLineItem(product);

                const getProductDetailsText = (): {
                  product: string;
                  brand: string;
                } => {
                  if (hasLineItemFR) {
                    return {
                      product: hasLineItemFR?.ProductName,
                      brand: hasLineItemFR?.Brand,
                    };
                  }
                  if (product?.Pof) {
                    return {
                      product: product?.Pof?.ProductName,
                      brand: product?.LineItems[0]?.Brand, // As for POF orders brand is not available
                    };
                  }
                  return {
                    product: product?.LineItems[0]?.ProductName,
                    brand: product?.LineItems[0]?.Brand,
                  };
                };

                const isFrameWarrantyOrder =
                  product?.OrderTypeCode === "WR" &&
                  product?.LineItems.some(
                    (item) =>
                      item.ProductTypeCode === "LP" && item.ItemNumber === "FW"
                  );

                const IsMrsExamOrder = product?.IsMrsExamOrder;
                const hideRemoveButton = () => {
                  return isFrameWarrantyOrder || IsMrsExamOrder;
                };

                function isStoreStockCheckValue(product: CartOrder): boolean {
                  const frOtc = product?.LineItems?.find(
                    (item) =>
                      item.ProductTypeCode === "FR" ||
                      item.ProductTypeCode === "OTC"
                  );
                  if (frOtc) {
                    return frOtc.IsStoreStock;
                  }
                  return false;
                }
                return (
                  <div
                    className={styles.dataContainer}
                    key={`productSection_${productIndex}`}
                  >
                    {/* {product?.OrderTypeCode === orderTypeCode.CONTACT.code && (
                  <div className={styles.isRecurringContainer}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          color="default"
                          checked={isRecurringCheckbox}
                          onChange={(e) => handleChange(e, product)}
                          name="eyewearPlan"
                        />
                      }
                      label="Is Recurring"
                      className={styles.checkboxLabelText}
                      tabIndex={0}
                      aria-label="Is Recurring"
                    />
                  </div>
                )} */}
                    <div className={styles.topContainer}>
                      {/* {
                    //Eye of contact lens
                    product?.OrderTypeCode === orderTypeCode.CONTACT.code && (
                      <span
                        className={styles.topContactEyeHeading}
                      >{`Right eye (OD)`}</span>
                    )
                  } */}
                      {product.Pof && (
                        <div className={styles.pofContainer}>
                          <span className={styles.pofText}>
                            {getPsfPofLabel(product)}
                          </span>
                          <FormControlLabel
                            className={styles.pofCheckbox}
                            control={
                              <Checkbox
                                color="default"
                                checked={product.Pof.IsHoldPOF}
                                onChange={handleTogglePOF(
                                  product.Id,
                                  !product.Pof.IsHoldPOF
                                )}
                                name="eyewearPlan"
                              />
                            }
                            label="Hold"
                          />
                        </div>
                      )}
                      {product?.OrderTypeCode === orderTypeCode.CONTACT.code &&
                        (product?.LineItems[0]?.Brand !==
                          product?.LineItems[1]?.Brand ||
                          product?.LineItems[0].SubBrandId !==
                          product?.LineItems[1].SubBrandId) ? (
                        getCorrectLineItemsOrderForCl(product?.LineItems).map(
                          (lineItem, index) => (
                            <div
                              className={styles.productContainer}
                              key={index}
                              style={
                                lineItem === product?.LineItems[0]
                                  ? { marginBottom: "10px" }
                                  : { marginBottom: "0px" }
                              }
                            >
                              {lineItem?.ProductImageUrl && (
                                <Image
                                  src={lineItem?.ProductImageUrl as string}
                                  alt="frame-image"
                                  height={80}
                                  width={120}
                                  className={styles.productImage}
                                />
                              )}
                              <div className={styles.nameContainer}>
                                <span
                                  className={styles.name}
                                  data-testid="cart-product-name"
                                  tabIndex={0}
                                >
                                  {lineItem?.Brand}
                                </span>
                                <span className={styles.modal}>
                                  {lineItem?.ProductName}
                                </span>
                                {userData?.userType === USER_TYPE.ASSOCIATE && (
                                  <span className={styles.modal} tabIndex={0}>
                                    {cartOrderInStockCheck(product)}
                                    {product?.OrderTypeCode !==
                                      orderTypeCode.CONTACT.code &&
                                      product?.LineItems[0]?.Quantity > 1
                                      ? ` (${product?.LineItems[0]?.Quantity})`
                                      : null}
                                  </span>
                                )}
                              </div>
                              {product?.OrderTypeCode ===
                                orderTypeCode.CONTACT.code && (
                                  <div
                                    className={
                                      styles.contactIncrementOuterContainer
                                    }
                                  >
                                    <div
                                      className={styles.contactIncrementContainer}
                                      key={`contact-card-${index}`}
                                    >
                                  <span>{`${
                                    (lineItem?.Eye as string).toLowerCase() ===
                                          "left"
                                          ? "Left eye (OS)"
                                          : "Right eye (OD)"
                                        }`}</span>
                                      <div className={styles.updateOuterContainer}>
                                        <div
                                          className={styles.updateQuantitycontainer}
                                        >
                                          <Image
                                            src={minusIcon}
                                            alt="decrese-quantity"
                                            height={20}
                                            width={20}
                                            className={styles.updateImage}
                                            onClick={() =>
                                              handleContactAddQuantity(
                                                product?.Id,
                                                lineItem?.Id,
                                                -1
                                              )
                                            }
                                          />
                                          <span>{lineItem?.Quantity}</span>
                                          <Image
                                            src={plusIcon}
                                            alt="decrese-quantity"
                                            height={20}
                                            width={20}
                                            className={styles.updateImage}
                                            onClick={() =>
                                              handleContactAddQuantity(
                                                product?.Id,
                                                lineItem?.Id,
                                                1
                                              )
                                            }
                                          />
                                        </div>
                                    <span>{`${
                                      lineItem?.Quantity > 1 ? "Boxes" : "Box"
                                          }`}</span>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              <span className={styles.contactPrice}>
                                ${lineItem?.Price.toFixed(2)}
                              </span>
                              {(lineItem?.Eye as string).toLowerCase() ===
                                "right" ? (
                                <Image
                                  src={rightArrow}
                                  alt="right arrow"
                                  width={12}
                                  height={16}
                                  style={{ cursor: "pointer" }}
                                  className={
                                    openedItem === productIndex
                                      ? styles.rotatedArrow
                                      : styles.arrow
                                  }
                                  onClick={() =>
                                    handleDetailsOpening(productIndex)
                                  }
                                />
                              ) : (
                                <Box className={styles.arrowSpace}></Box>
                              )}
                            </div>
                          )
                        )
                      ) : (
                        <div className={styles.productContainer}>
                          {/* TODO: Add image when added to the API   */}
                          {(hasLineItemFR?.ProductImageUrl ||
                            product?.LineItems[0]?.ProductImageUrl) && (
                              <Image
                                src={
                                  hasLineItemFR
                                    ? (hasLineItemFR?.ProductImageUrl as string)
                                    : (product?.LineItems[0]
                                      ?.ProductImageUrl as string)
                                }
                                alt="frame-image"
                                height={80}
                                width={120}
                                className={styles.productImage}
                              />
                            )}
                          <div className={styles.nameContainer}>
                            <span
                              className={styles.name}
                              data-testid="cart-product-name"
                              tabIndex={0}
                            >
                              {product?.OrderTypeCode === orderTypeCode.EXAM.code
                                ? "Professional Services"
                                : product?.OrderTypeCode ===
                                  orderTypeCode.CONTACT.code
                                  ? product?.LineItems[0]?.Brand
                                  : getProductDetailsText().product}
                            </span>
                            {product?.OrderTypeCode ===
                              orderTypeCode.CONTACT.code && (
                                <span className={styles.modal}>
                                  {product?.LineItems[0]?.ProductName}
                                </span>
                              )}
                            {product?.OrderTypeCode !==
                              orderTypeCode.CONTACT.code &&
                              product?.OrderTypeCode !==
                              orderTypeCode.EXAM.code && (
                                <span className={styles.modal}>
                                  {getProductDetailsText().brand}
                                </span>
                              )}
                            {userData?.userType === USER_TYPE.ASSOCIATE && (
                              <span className={styles.modal} tabIndex={0}>
                                {cartOrderInStockCheck(product)}
                                {product?.OrderTypeCode !==
                                  orderTypeCode.CONTACT.code &&
                                  product?.LineItems[0]?.Quantity > 1
                                  ? ` (${product?.LineItems[0]?.Quantity})`
                                  : null}
                              </span>
                            )}
                          </div>
                          {product?.OrderTypeCode ===
                            orderTypeCode.CONTACT.code && (
                              <div
                                className={styles.contactIncrementOuterContainer}
                              >
                                {product?.LineItems?.sort((lineItem1, lineItem2) =>
                                  (lineItem1?.Eye as string).toLowerCase() ===
                                    "right"
                                    ? -1
                                    : 1
                                )?.map((lineItem, index) => (
                                  <div
                                    className={styles.contactIncrementContainer}
                                    key={`contact-card-${index}`}
                                  >
                                <span>{`${
                                  (lineItem?.Eye as string).toLowerCase() ===
                                        "left"
                                        ? "Left eye (OS)"
                                        : "Right eye (OD)"
                                      }`}</span>
                                    <div className={styles.updateOuterContainer}>
                                      <div
                                        className={styles.updateQuantitycontainer}
                                      >
                                        <Image
                                          src={minusIcon}
                                          alt="decrese-quantity"
                                          height={20}
                                          width={20}
                                          className={styles.updateImage}
                                          onClick={() =>
                                            handleContactAddQuantity(
                                              product?.Id,
                                              lineItem?.Id,
                                              -1
                                            )
                                          }
                                        />
                                        <span>{lineItem?.Quantity}</span>
                                        <Image
                                          src={plusIcon}
                                          alt="decrese-quantity"
                                          height={20}
                                          width={20}
                                          className={styles.updateImage}
                                          onClick={() =>
                                            handleContactAddQuantity(
                                              product?.Id,
                                              lineItem?.Id,
                                              1
                                            )
                                          }
                                        />
                                      </div>
                                  <span>{`${
                                    lineItem?.Quantity > 1 ? "Boxes" : "Box"
                                        }`}</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          {userData?.userType === USER_TYPE.ASSOCIATE &&
                            !isAgent &&
                            product?.OrderTypeCode === orderTypeCode.OTC.code &&
                            !product?.LineItems[0]?.IsDirectSupplyFromVendor &&
                            product?.LineItems[0]?.InStock && (
                              <div className={styles.switchStoreViewButton}>
                                <FormControlLabel
                                  control={
                                    <Switch
                                      checked={isStoreStockCheckValue(product)}
                                      onChange={(e) =>
                                        handleToggleStockChoice(e, product)
                                      }
                                      inputProps={{ "aria-label": "controlled" }}
                                      tabIndex={0}
                                    />
                                  }
                                  className={styles.switchStoreLabel}
                                  label={
                                    isStoreStockCheckValue(product)
                                      ? "Store Stock"
                                      : "DC Stock"
                                  }
                                />
                              </div>
                            )}
                          {product?.OrderTypeCode === orderTypeCode.OTC.code &&
                            !checkIfOTCOrderIsFrameOnly(product) && (
                              <div
                                className={styles.contactIncrementOuterContainer}
                              >
                                {product?.LineItems?.map((lineItem, index) => (
                                  <div
                                    className={styles.contactIncrementContainer}
                                    key={`contact-card-${index}`}
                                  >
                                    <span
                                      className={
                                        userData?.userType === USER_TYPE.ASSOCIATE
                                          ? styles.showQtyLbl
                                          : ""
                                      }
                                    >
                                      Qty
                                    </span>
                                    <div className={styles.updateOuterContainer}>
                                      <div
                                        className={
                                          styles.updateQuantitycontainerForOTC
                                        }
                                      >
                                        <Image
                                          src={minusIcon}
                                          alt="decrese-quantity"
                                          height={20}
                                          width={20}
                                          className={styles.updateImage}
                                          onClick={() =>
                                            handleContactAddQuantity(
                                              product?.Id,
                                              lineItem?.Id,
                                              -1,
                                              lineItem?.Quantity,
                                              product
                                            )
                                          }
                                        />
                                        <span>{lineItem?.Quantity}</span>
                                        <Image
                                          src={plusIcon}
                                          alt="decrese-quantity"
                                          height={20}
                                          width={20}
                                          className={styles.updateImage}
                                          onClick={() =>
                                            handleContactAddQuantity(
                                              product?.Id,
                                              lineItem?.Id,
                                              1
                                            )
                                          }
                                        />
                                      </div>
                                      {userData?.userType ===
                                        USER_TYPE.ASSOCIATE && (
                                          <span className={styles.showQtyLblWithMQ}>
                                            Qty
                                          </span>
                                        )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          <span
                            className={
                              product?.OrderTypeCode ===
                                orderTypeCode.CONTACT.code ||
                                (product?.OrderTypeCode ===
                                  orderTypeCode.OTC.code &&
                                  !checkIfOTCOrderIsFrameOnly(product))
                                ? styles.contactPrice
                                : styles.price
                            }
                          >
                            ${product?.TotalRetail?.toFixed(2)}
                          </span>
                          {
                            //glass selection data expand arrow conditionaly rendered for glass and contact
                            product?.OrderTypeCode ===
                              orderTypeCode.SPECTACLE.code ||
                              product?.OrderTypeCode === orderTypeCode.EXAM.code ||
                              product?.OrderTypeCode ===
                              orderTypeCode.CONTACT.code ? (
                              <Image
                                src={rightArrow}
                                alt="right arrow"
                                width={12}
                                height={16}
                                style={{ cursor: "pointer" }}
                                className={
                                  openedItem === productIndex
                                    ? styles.rotatedArrow
                                    : styles.arrow
                                }
                                onClick={() => handleDetailsOpening(productIndex)}
                              />
                            ) : (
                              <Box className={styles.arrowSpace}></Box>
                            )
                          }
                        </div>
                      )}
                      {/*
                    TODO: Uncomment if offer available 
                  <span className={styles.mobileOfferDetail}>
                      
                  </span>
                  */}
                      {EASY_REORDER_ENABLE === "true" &&
                        product?.IsEligibleForOrderSubscription && (
                          <div
                            className={
                              product?.OrderSubscriptionFrequency
                                ? styles.selectedReorderContainer
                                : styles.reorderContainer
                            }
                            onClick={() => {
                              setAutoShipOpen(!autoShipOpen);
                              setSelectedProductForAutoShip(product);
                            }}
                          >
                            <IconSVG
                              name="reload_button"
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              stroke="var(--primary-color)"
                            />
                            <p
                              className={
                                product?.OrderSubscriptionFrequency
                                  ? styles.selectedFrequencyText
                                  : styles.reorderText
                              }
                            >
                              {product?.IsSubscriptionOrder
                                ? product?.OrderSubscriptionFrequency === 12
                                  ? "Annual"
                                  : `${product?.OrderSubscriptionFrequency} Month`
                                : "Reorder & Save"}
                            </p>
                          </div>
                        )}
                      <div className={styles.detailsContainer}>
                        {(product?.OrderTypeCode ===
                          orderTypeCode.SPECTACLE.code ||
                          product?.OrderTypeCode === orderTypeCode.CONTACT.code ||
                          product?.OrderTypeCode === orderTypeCode.EXAM.code) && (
                            <Collapse in={openedItem === productIndex}>
                              <Box className={styles.detailContainer}>
                                <Grid container spacing={2}>
                                  <Grid
                                    item
                                    xs={4}
                                    sm={5}
                                    className={styles.heading}
                                  ></Grid>
                                  {PRICE_BREAKUP_TABLE_HEADER.map(
                                    (header, index) => (
                                      <Grid
                                        key={index}
                                        item
                                        xs={header.spaceXS}
                                        sm={header.spaceSM}
                                        className={styles.heading}
                                      >
                                        {header.name}
                                      </Grid>
                                    )
                                  )}
                                </Grid>
                                {product?.OrderTypeCode ===
                                  orderTypeCode.SPECTACLE.code
                                  ? groupedLineItemsForSPOrder(product?.LineItems)
                                    .filter(
                                      (examTypes: any) =>
                                        examTypes?.DisplaySequence > 0
                                    )
                                    .map(
                                      (
                                        examTypes: any,
                                        examTypesIndex: number
                                      ) => (
                                        <Grid
                                          container
                                          spacing={2}
                                          key={examTypesIndex}
                                        >
                                          <Grid
                                            item
                                            xs={4}
                                            sm={5}
                                            className={styles.detailName}
                                          >
                                            {getLineItemProductNameForBreakdownOnCartAndCheckout(
                                              product,
                                              examTypes
                                            )}
                                          </Grid>
                                          <Grid
                                            item
                                            xs={3}
                                            sm={2}
                                            className={styles.detailPrice}
                                          >
                                            {!examTypes?.IsIncluded
                                              ? examTypes?.ListPrice > 0
                                                ? "$" +
                                                examTypes?.ListPrice?.toFixed(2)
                                                : "-"
                                              : "-"}
                                          </Grid>
                                          <Grid
                                            item
                                            xs={2}
                                            className={styles.detailPrice}
                                          >
                                            {!examTypes?.IsIncluded
                                              ? examTypes?.Saving > 0
                                                ? "($" +
                                                examTypes?.Saving?.toFixed(2) +
                                                ")"
                                                : "-"
                                              : "-"}
                                          </Grid>
                                          <Grid
                                            item
                                            xs={3}
                                            className={styles.detailPrice}
                                          >
                                            {!examTypes?.IsIncluded
                                              ? examTypes?.TotalAfterSaving > 0
                                                ? "$" +
                                                examTypes?.TotalAfterSaving?.toFixed(
                                                  2
                                                )
                                                : "Included"
                                              : "Included"}
                                          </Grid>
                                        </Grid>
                                      )
                                    )
                                  : product?.LineItems.map(
                                    (examTypes: any, examTypesIndex: number) => (
                                      <Grid
                                        container
                                        spacing={2}
                                        key={examTypesIndex}
                                      >
                                        <Grid
                                          item
                                          xs={4}
                                          sm={5}
                                          className={styles.detailName}
                                        >
                                          {getLineItemProductNameForBreakdownOnCartAndCheckout(
                                            product,
                                            examTypes
                                          )}
                                        </Grid>
                                        <Grid
                                          item
                                          xs={3}
                                          sm={2}
                                          className={styles.detailPrice}
                                        >
                                          {!examTypes?.IsIncluded
                                            ? examTypes?.ListPrice > 0
                                              ? "$" +
                                              examTypes?.ListPrice?.toFixed(2)
                                              : "-"
                                            : "-"}
                                        </Grid>
                                        <Grid
                                          item
                                          xs={2}
                                          className={styles.detailPrice}
                                        >
                                          {!examTypes?.IsIncluded
                                            ? examTypes?.Saving > 0
                                              ? "($" +
                                              examTypes?.Saving?.toFixed(2) +
                                              ")"
                                              : "-"
                                            : "-"}
                                        </Grid>
                                        <Grid
                                          item
                                          xs={3}
                                          className={styles.detailPrice}
                                        >
                                          {!examTypes?.IsIncluded
                                            ? examTypes?.TotalAfterSaving > 0
                                              ? "$" +
                                              examTypes?.TotalAfterSaving?.toFixed(
                                                2
                                              )
                                              : "Included"
                                            : "Included"}
                                        </Grid>
                                      </Grid>
                                    )
                                  )}
                              </Box>
                            </Collapse>
                          )}
                        {product?.IsFrameWarrantyPurchased && (
                          <Box className={styles.detailContainer}>
                            <div className={styles.addLensWarrantyWrapper}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    color="default"
                                    name="addFrameWarranty"
                                    checked={product?.IsFrameWarrantyPurchased}
                                    disabled={true}
                                  />
                                }
                                label="Frame Warranty"
                                className={styles.labelText}
                              />
                              <span>Included</span>
                            </div>
                          </Box>
                        )}
                        {/* Add Lens Warranty Checkbox for Spectacle Orders */}
                        {product?.OrderTypeCode ===
                          orderTypeCode.SPECTACLE.code &&
                          !product.IsLensWarrantyPurchasedOnParentOrder && (
                            <Box className={styles.detailContainer}>
                              <div className={styles.addLensWarrantyWrapper}>
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      color="default"
                                      onChange={(e) =>
                                        handleAddLensWarranty(
                                          product,
                                          e,
                                          cartData.Id,
                                          cartData.CartOrders
                                        )
                                      }
                                      name="addLensWarranty"
                                      checked={
                                        product?.IsLensWarrantyPurchased ===
                                          null ||
                                          product?.IsLensWarrantyPurchased === false
                                          ? false
                                          : true
                                      }
                                    // disabled={
                                    //   userData?.userType !== USER_TYPE.ASSOCIATE
                                    // }
                                    />
                                  }
                                  label="Lens Warranty"
                                  className={styles.labelText}
                                />
                                {product?.IsLensWarrantyPurchased && (
                                  <span>
                                    $
                                    {inventoryLWProductData
                                      ? inventoryLWProductData?.FinalPrice.toFixed(
                                        2
                                      )
                                      : "0.00"}
                                  </span>
                                )}
                              </div>
                            </Box>
                          )}

                        <Collapse in={openedItem === productIndex}>
                          <Box className={styles.detailContainer}>
                            <Grid container spacing={2}>
                              <Grid
                                item
                                xs={4}
                                sm={5}
                                className={styles.detailName}
                              >
                                Subtotal
                              </Grid>
                              <Grid
                                item
                                xs={3}
                                sm={2}
                                className={styles.detailPrice}
                              >
                                ${product?.TotalRetail?.toFixed(2)}
                              </Grid>
                              <Grid item xs={2} className={styles.detailPrice}>
                                ($
                                {product?.Saving?.toFixed(2)})
                              </Grid>
                              <Grid item xs={3} className={styles.detailPrice}>
                                $
                                {product?.OrderTypeCode ===
                                  orderTypeCode.SPECTACLE.code &&
                                  product?.IsLensWarrantyPurchased
                                  ? (
                                    ((newcartOrders.find(
                                      (obj) =>
                                        (obj.ParentOrderId as unknown as string) ===
                                        product.Id &&
                                        obj.LineItems[0].ProductName ===
                                        "Lens Warranty"
                                    )?.TotalRetail as number) || 0) +
                                    (product?.TotalAfterSaving as number)
                                  ).toFixed(2)
                                  : product?.TotalAfterSaving?.toFixed(2)}
                              </Grid>
                            </Grid>
                          </Box>
                        </Collapse>
                      </div>
                    </div>
                    <hr />
                    <div className={styles.summaryContainer}>
                      <div className={styles.summaryButtonContainer}>
                        {(product?.OrderTypeCode === orderTypeCode.CONTACT.code ||
                          product?.OrderTypeCode ===
                          orderTypeCode.SPECTACLE.code) && (
                            <AttachPrecription
                              userData={userData}
                              product={product}
                              handleViewAttachedPrescription={
                                handleViewAttachedPrescription
                              }
                              handleAddPrescription={handleAddPrescription}
                              showGuestPrescriptionList={showGuestPrescriptionList}
                              setUserData={setUserData}
                              handleSelectExistingPrescription={(
                                selectedPrescriptionId
                              ) => {
                                setOrderId(product?.Id);
                                attachRXToCart(
                                  undefined,
                                  selectedPrescriptionId + "",
                                  undefined,
                                  product?.Id
                                );
                              }}
                              attachComponentActiveRefs={attachComponentActiveRefs}
                              showPrescriptionListAfterMergeCart={
                                showPrescriptionListAfterMergeCart
                              }
                              setShowPrescriptionListAfterMergeCart={
                                setShowPrescriptionListAfterMergeCart
                              }
                            />
                          )}

                        {userData?.userType === USER_TYPE.ASSOCIATE &&
                          !isAgent &&
                          product?.OrderTypeCode ===
                          orderTypeCode.SPECTACLE.code && (
                            <div className={styles.summaryItemName}>
                              <p
                                onClick={() => {
                                  setVoToolModal(true);
                                  setIsSingleVision(
                                    product?.LineItems.find(
                                      (LineItem) =>
                                        LineItem.ProductTypeCode === "Lens Type"
                                    )?.ProductName === "Single Vision"
                                      ? true
                                      : false
                                  );
                                  setCartOrderId(product?.Id);
                                  setSpOrderMeasurements({
                                    LeftSegHt: product.LeftEyeProgressive as
                                      | number
                                      | null,
                                    RightSegHt: product.RightEyeProgressive as
                                      | number
                                      | null,
                                    LeftOcHt: product.LeftOCHt as number | null,
                                    RightOcHt: product.RightOCHt as number | null,
                                    LeftMonoPD: product.LeftPd as number | null,
                                    RightMonoPD: product.RightPd as number | null,
                                  });
                                }}
                                tabIndex={0}
                              >
                                Measurements
                              </p>
                            </div>
                          )}
                        {showRxOverRideDropdown(product) && (
                          <div className={styles.summaryItemName}>
                            <Select
                              value={product?.RXOverrideTypeId?.toString() || ""}
                              fullWidth
                              onChange={(e) => handleRxOverrideChange(e, product)}
                              displayEmpty
                              className={styles.rxOverrideSelect}
                            >
                              <MenuItem value="" disabled>
                                Select
                              </MenuItem>
                              {rxOverrideTypeOptions.map((item, index) => (
                                <MenuItem key={index} value={item.Id}>
                                  {item.Description}
                                </MenuItem>
                              ))}
                            </Select>
                          </div>
                        )}
                      </div>
                      {
                        //Conditionally rendering Microfiber cloth detail
                        product?.OrderTypeCode ===
                        orderTypeCode.SPECTACLE.code && (
                          <span className={styles.summaryItemName} tabIndex={0}>
                            Glasses come with case and microfiber cloth
                          </span>
                        )
                      }

                      {
                        //Conditionally rendering for Rebate Text
                        product.LineItems[0]?.IsShowRebateText && (
                          <div
                            className={styles.rebateAvailableText}
                            tabIndex={0}
                          >
                            Rebate available based on supply,{" "}
                            <Link
                              href="./available-rebates"
                              className={styles.linkText}
                            >
                              learn more!
                            </Link>
                          </div>
                        )
                      }

                      {/* ----------------------------------------------------------------------------------------------------- */}
                      {product?.Saving > 0 && (
                        <div className={styles.summaryItem}>
                          <div className={styles.price}>
                            <span className={styles.priceTitle} tabIndex={0}>
                              Savings:
                            </span>
                            <span tabIndex={0}>
                              ${product?.Saving?.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className={styles.summaryItem}>
                        <span className={styles.price}>
                          <span className={styles.priceTitle} tabIndex={0}>
                            Total:
                          </span>
                          <span tabIndex={0}>
                            $
                            {product?.OrderTypeCode ===
                              orderTypeCode.SPECTACLE.code &&
                              product?.IsLensWarrantyPurchased
                              ? (
                                ((newcartOrders.find(
                                  (obj) =>
                                    (obj.ParentOrderId as unknown as string) ===
                                    product.Id &&
                                    obj.LineItems[0].ProductName ===
                                    "Lens Warranty"
                                )?.TotalRetail as number) || 0) +
                                (product?.TotalAfterSaving as number)
                              ).toFixed(2)
                              : product?.TotalAfterSaving?.toFixed(2)}
                          </span>
                        </span>
                      </div>
                      <div className={styles.toolsContainer}>
                        {
                          //Conditionally rendering duplicate button for glass and lense
                          (product?.OrderTypeCode ===
                            orderTypeCode.SPECTACLE.code &&
                            !(
                              cartOrderCategoryCode ===
                              ORDER_CATEGORY_CODE.WARRANTY && cartWarrantyTypeId
                            )) ||
                            (cartOrderCategoryCode === ORDER_CATEGORY_CODE.NEW &&
                              checkIfOTCOrderIsFrameOnly(product)) ? (
                            <>
                              {" "}
                              <div
                                className={styles.cursorIcon}
                                onClick={() => handleDuplicateClick(product)}
                              >
                                <Image
                                  src={plusIcon}
                                  alt="add-icon"
                                  height={20}
                                  width={20}
                                />
                                <span tabIndex={0}>Duplicate Item</span>
                              </div>
                              <div className={styles.horizontalToolsSaperator} />
                            </>
                          ) : null
                        }
                        {product?.OrderTypeCode ===
                          orderTypeCode.SPECTACLE.code && (
                            <>
                              <div
                                className={styles.middleTool}
                                onClick={() => handleEditClick(product)}
                              >
                                <Image
                                  src={editIcon}
                                  alt="add-icon"
                                  height={20}
                                  width={20}
                                />
                                <span tabIndex={0} role="button">
                                  {i18n.t("CART.EDIT")}
                                </span>
                              </div>
                              <div className={styles.horizontalToolsSaperator} />
                            </>
                          )}

                        {!hideRemoveButton() && (
                          <div
                            className={styles.cursorIcon}
                            onClick={() => {
                              setDeleteCartData({
                                cartId: cartData.Id,
                                orderId: product.Id,
                                product: product,
                              });
                            }}
                          >
                            <Image
                              src={trashIcon}
                              alt="add-icon"
                              height={20}
                              width={20}
                            />
                            <span tabIndex={0} role="button">
                              {i18n.t("CART.REMOVE")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
          {/* Frame only condition removed */}
          {loyaltyClubOptions.length > 0 &&
            userData?.userType === USER_TYPE.ASSOCIATE &&
            !isAgent && (
              <div className={styles.loyaltyClubcontainer}>
                <h3 className={styles.loyaltyClubHeading}> Add Loyalty</h3>
                <div className={styles.loyaltyClubOptions}>
                  {loyaltyClubOptions.map(
                    (loyaltyClub: LoyaltyClubOptionType, index: number) => (
                      <div
                        className={styles.loyaltyClub}
                        key={`loyalty-club-option-${index}`}
                      >
                        <div className={styles.loyaltyClubCheckboxContainer}>
                          <Checkbox
                            onChange={(e) => {
                              if (e.target.checked && !loyaltyClub.Disabled)
                                setCheckedLoyaltyType(loyaltyClub);
                            }}
                            onClick={() => {
                              if (loyaltyClub.Disabled) {
                                removeFrmeClub(
                                  loyaltyClub.MasterProductId,
                                  loyaltyClub.Code
                                );
                              }
                            }}
                            checked={loyaltyClub.Disabled}
                          />{" "}
                          <span>{loyaltyClub?.Description}</span>
                        </div>{" "}
                        <span>${loyaltyClub.FinalPrice.toFixed(2)}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
          {isEnableForTenant() && (
              <RecommendedProductCarousel pageType="CART" ids={ids} />
          )}
        </div>
        {userData?.userType === USER_TYPE.ASSOCIATE && (
          <PromoCart
            cartData={cartData}
            getCartDetails={getCartDetails}
            setCartData={setCartData}
            userData={userData}
            isAgent={isAgent}
          />
        )}
        {voToolModal && (
          <PrimaryModal
            modalOpen={voToolModal}
            setModalOpen={setVoToolModal}
            modalInner={
              <VoOrderMeasurementModal
                handleClose={() => setVoToolModal(false)}
                modalHeading={"Measurement"}
                patientId={0}
                handleNext={() => handleMeasurementUpdate()}
                isSingleVision={isSingleVision}
                ifFromCart={true}
                measurements={spOrderMeasurements}
                getAllMasterProductIds={getMasterProductIds}
                handleDisplaySnackbar={showSnackBar}
              />
            }
            cstmStyle={"marketingDmaAddModal"}
          />
        )}
        {viewPrescriptionModalOpen && (
          <PrimaryModal
            modalOpen={viewPrescriptionModalOpen}
            modalInner={
              <AddNewRxPrescriptionModal
                showDescription={true}
                showDropdown={false}
                uploadImage={true}
                fetchRecaptchaToken={fetchRecaptchaToken}
                headingTitle="Prescription Details"
                setModalOpen={closePrescriptionModal}
                prescriptionHeaders={prescriptionHeaders}
                formValues={prescriptionFormValues}
                pdfSrc={pdfSrc || ""}
                isPdfFile={isPdfFile}
                patientPaperCaptureId={patientPaperCaptureId}
                storeId={
                  storeId || getDefaultStoreIdFromLocalStorage().toString()
                }
                brandHelpText={brandHelpText}
                baseCurveHelpText={baseCurveHelpText}
                diameterHelpText={diameterHelpText}
                patientId={
                  userData?.userType &&
                  (cartData?.PatientId.toString() as string)
                }
                addPrescription={updateRx}
                guestPaperCaptureId={guestPaperCaptureId}
                selectedId={selectedPrescription?.Id as number}
                userType={userData?.userType as string}
                type={prescriptionType}
                disableAllInputs={!isPrescriptionEditAllowed}
                showSnackBar={showSnackBar}
                noDiagnosisCode={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
                noDoctorName={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
                noEmployeeName={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
              />
            }
            cstmStyle={"patientAddNewPrescriptionModal"}
          />
        )}
        {modalOpen && (
          <PrimaryModal
            modalOpen={modalOpen}
            modalInner={
              <AddNewRxPrescriptionModal
                showDescription={true}
                showDropdown={false}
                uploadImage={true}
                fetchRecaptchaToken={fetchRecaptchaToken}
                headingTitle="Prescription Details"
                setModalOpen={setModalOpen}
                prescriptionHeaders={prescriptionHeaders}
                storeId={
                  storeId || getDefaultStoreIdFromLocalStorage().toString()
                }
                brandHelpText={brandHelpText}
                baseCurveHelpText={baseCurveHelpText}
                diameterHelpText={diameterHelpText}
                patientId={
                  userData?.userType &&
                  (cartData?.PatientId.toString() as string)
                }
                addPrescription={addRx}
                userType={userData?.userType as string}
                type={prescriptionType}
                showSnackBar={showSnackBar}
                noDiagnosisCode={true}
                noDoctorName={true}
                isAddPresFromCart={isAddPresFromCart}
                guestPaperCaptureId={guestPaperCaptureId}
              />
            }
            cstmStyle={"patientAddNewPrescriptionModal"}
          />
        )}
        {addContactRxModal && (
          <PrimaryModal
            modalOpen={addContactRxModal}
            modalInner={
              <ContactRxPrescriptionModal
                addPrescription={addRx}
                headingTitle="Add Contact Prescription"
                helpingTexts={rxHelpingTexts}
                fetchRecaptchaToken={fetchRecaptchaToken}
                isOrderFlow={true}
                patientId={
                  userData?.userType &&
                  (cartData?.PatientId.toString() as string)
                }
                storeId={
                  storeId || getDefaultStoreIdFromLocalStorage().toString()
                }
                setModalOpen={setAddContactRxModal}
                uploadImage={true}
                userType={userData?.userType as string}
                rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                showSnackBar={showSnackBar}
                disableAllInputs={false}
                noDiagnosisCode={true}
                noDoctorName={true}
                noEmployeeName={true}
                guestPaperCaptureId={guestPaperCaptureId}
              />
            }
            cstmStyle={"patientAddNewPrescriptionModal"}
          />
        )}
        {viewContactPrescriptionModal && (
          <PrimaryModal
            modalOpen={viewContactPrescriptionModal}
            modalInner={
              <ContactRxPrescriptionModal
                addPrescription={updateRx}
                headingTitle="Update contact prescription"
                helpingTexts={rxHelpingTexts}
                fetchRecaptchaToken={fetchRecaptchaToken}
                isOrderFlow={true}
                patientId={
                  userData?.userType &&
                  (cartData?.PatientId.toString() as string)
                }
                storeId={
                  storeId || getDefaultStoreIdFromLocalStorage().toString()
                }
                setModalOpen={setViewContactPrescriptionModal}
                uploadImage={true}
                userType={userData?.userType as string}
                rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                formvalues={prescriptionFormValues}
                disableAllInputs={!isPrescriptionEditAllowed}
                showSnackBar={showSnackBar}
                selectedId={selectedPrescription?.Id as number}
                noDiagnosisCode={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
                noDoctorName={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
                noEmployeeName={
                  prescriptionFormValues?.description?.sourceType === "EHR"
                    ? false
                    : true
                }
                pdfSrc={pdfSrc || ""}
                isPdfFile={isPdfFile}
                patientPaperCaptureId={patientPaperCaptureId}
                guestPaperCaptureId={guestPaperCaptureId}
              />
            }
            cstmStyle={"patientAddNewPrescriptionModal"}
          />
        )}
        {isEditClick && (
          <Prescription
            toggle={toggleEditPage}
            isVisible={isEditClick}
            handleSubmit={handleEditCart}
            data={[]}
            productData={null}
            isPofEdit={isPofEdit}
            isPsfEdit={isPsfEdit}
          />
        )}
        {cartLoyaltyPopUp && (
          <PrimaryModal
            modalOpen={cartLoyaltyPopUp}
            setModalOpen={setCartLoyaltyPopUp}
            cstmStyle={"cartLoyaltyPopUpModal"}
            modalInner={
              <LoyaltyPopUpModal
                setCartLoyaltyPopUp={setCartLoyaltyPopUp}
                userType={userData?.userType}
                patientId={cartData?.PatientId.toString() as string}
                cartId={cartData?.Id as string}
                handleRedeemedLoyaltyPoint={handleRedeemedLoyaltyPoint}
                fetchRecaptchaToken={fetchRecaptchaToken}
              />
            }
          />
        )}
        {userData?.userType !== USER_TYPE.ASSOCIATE && show2ndPairPopUp && (
          <PrimaryModal
            modalOpen={show2ndPairPopUp}
            setModalOpen={setShow2ndPairPopUp}
            cstmStyle={"cartLoyaltyPopUpModal"}
            modalInner={
              <SecondPairPopUpModal
                setShow2ndPairPopUp={setShow2ndPairPopUp}
                userType={userData?.userType}
                cartId={cartData?.Id as string}
                fetchRecaptchaToken={fetchRecaptchaToken}
              />
            }
          />
        )}
      </div>
      {deleteCartData && (
        <ConfirmationModal
          content={CART_MESSAGES.CART_DELETE_CONFIRM}
          open={deleteCartData ? true : false}
          handleClose={() => {
            setDeleteCartData(null);
          }}
          performAction={() => {
            handleRemoveClick(
              deleteCartData.cartId,
              deleteCartData.orderId,
              "",
              deleteCartData.product
            );
            setDeleteCartData(null);
          }}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
          Id={+deleteCartData.cartId}
        />
      )}
      {showSamePrescriptionModalCnf && (
        <ConfirmationModal
          btnOneText="No"
          btnTwoText="yes"
          content="Do you want to use the same prescription?"
          handleClose={() => setShowSamePrescriptionModalCnf(false)}
          performAction={() => {
            if (usedRxxListForSamePrescription.length === 1) {
              const data = convertRxForLocalStorageInGuest(
                usedRxxListForSamePrescription[0]
              );
              setShowSamePrescriptionModalCnf(false);
              attachRXToCart(data);
            } else {
              setShowSamePrescriptionModalCnf(false);
              setOpenRxListForGuest(true);
            }
          }}
          Id={0}
          open={showSamePrescriptionModalCnf}
          isRxGuestGridCartFlow={true}
          performActionForRxGuestGridCart={() => {
            if (attachComponentActiveRefs.current.setSelectLensesModalVisible) {
              setShowSamePrescriptionModalCnf(false);
              attachComponentActiveRefs.current.setSelectLensesModalVisible(
                true
              );
              attachComponentActiveRefs.current.setSelectLensesModalVisible =
                null;
            }
          }}
        />
      )}
      {openRxListForGuest && (
        <PrimaryModal
          modalOpen={openRxListForGuest}
          modalInner={
            <CartPrescriptionGrid
              setModalOpen={setOpenRxListForGuest}
              rxList={usedRxxListForSamePrescription}
              handleAddNewRx={() => {
                handleAddNewRx(false, "patientEyeglass");
              }}
              handleContinueWithoutPrescription={() => {
                setOpenRxListForGuest(false);
              }}
              savePrescriptionAddToCart={attachRXToCart}
              rxCount={prescriptionCount}
              rowsPerPage={rowsPerPage}
              rowsPerPageChange={rowsPerPageChange}
              page={page}
              setPage={setPage}
            />
          }
          cstmStyle="prescriptionLoadingModal"
        />
      )}
      {autoShipOpen && selectedProductForAutoShip && (
        <AutoShipSideBar
          openAutoShipSideBar={autoShipOpen}
          setOpenAutoShipSideBar={setAutoShipOpen}
          productData={selectedProductForAutoShip}
          selectedFrequency={
            selectedProductForAutoShip?.OrderSubscriptionFrequency
          }
          handleContactAddQuantity={handleContactAddQuantity}
          setSelectedProductForAutoShip={setSelectedProductForAutoShip}
          cartId={cartData?.Id as string}
          userType={userData?.userType as string}
          getCartDetails={getCartDetails}
        />
      )}
    </>
  );
};

export default ProductSection;
