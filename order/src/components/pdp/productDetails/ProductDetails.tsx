import {
  ColorType,
  EasyReorderDataDetails,
  FrequencyDTO,
  PackType,
  ProductDetailType,
  ProductDetailVariantType,
  ProductDetailsProps,
  SelectedLensType,
} from "@/types/ProductDetail.types";
import styles from "./ProductDetails.module.scss";
import Box from "@mui/material/Box";
import Frame from "./frame/Frame";
import { useEffect, useState } from "react";
import {
  AppEvents,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  getCurrentStoreStockQuantity,
  getLensSelectionData,
  getRxSelectConfig,
} from "@/service/order.service";
import {
  LensType,
  StockQuantityRespForAssociate,
  StockQuantityRespForPatientGuest,
} from "@/types/lensSelection.type";
import {
  addToCartGuest,
  addToCartPatient,
  getStockCountPatientAndGuest,
} from "@/service/cart.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { productTypeCode } from "@/constants/productDetail.constants";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import {
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@root/patient/src/types/Patient.types";
import { UsedRxListItemFromCartDTO } from "@/types/Cart.types";
import React from "react";
import {
  getGuestToLocalStorage,
  getSelectedPatientFromLocalStorage,
  setGuestToLocalStorage,
  setSelectedPatientToLocalStorage,
} from "@root/host/src/utils/common.utils";
import {
  getCartRxListForGuest,
  getVariantIdInCaseOfContactRx,
} from "@/service/rx.service";
import { useRouter } from "next/router";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  addPatientPrescription,
  getRxRangeBasedOnBrandIdItemNumber,
} from "@root/patient/src/service/rx.servics";
import { convertRxDataForVariantId } from "@/utils/rx.utils";
import {
  getEyeData,
  getEyeParams,
  getLeftEyeBrandId,
  getRightEyeBrandId,
  getRXDetailsSelectConfigForEyeglass,
  getSelectedLens,
  toSetRxHelpingTexts,
} from "@/utils/pdp.utils";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { AddPrescriptionDTO } from "@root/host/src/types/MyAccount.types";
import { addMyAccountPrescription } from "@root/patient/src/service/myAccountProfile.service";
import { modifyAddToCartData } from "@/utils/cart.utils";
import { getProductDetailPagePayloadForGTM } from "@/utils/gtm.utils";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import {
  GA_TAG_EVENTS,
  GA_TAG_VARIABLE_PRODUCT,
} from "@root/host/src/constants/google-analytics.constants";
import {
  getLineItemsArray,
  getSelectedBundleItemIds,
} from "@/utils/common.utils";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { updateCartId } from "@root/host/src/store/reducer/cartIdReducer";
import EyeCare from "./eyeCare/EyeCare";
import Contact from "./contact/contact";
import ModalSection from "./common/modalSection/ModalSection";

const ProductDetails = (props: ProductDetailsProps) => {
  const { showSnackBar } = useSnackBar();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const { isLoading, productData, userType, userId, id, setIsLoading } = props;
  const [currentStockQuantity, setCurrentStockQuantity] = useState<string>("0");
  const [IsDirectSupplyFromVendor, setIsDirectSupplyFromVendor] =
    useState<boolean>(false);
  const [currentStoreStockQuantity, setCurrentStoreStockQuantity] =
    useState<string>("0");
  const [patientGuestStockQuantity, setPatientGuestStockQuantity] = useState<
    number | null
  >(null);
  const [storeDcStockQty, setStoreDcStockQty] = useState<{
    storeStockQty: number;
    dcStockQty: number;
  }>({
    storeStockQty: 0,
    dcStockQty: 0,
  });
  const [showStockQuantityModal, setShowStockQuantityModal] =
    useState<boolean>(false);
  const [showSelectPatientModal, setShowSelectPatientModal] =
    useState<boolean>(false);
  const [showSelectLensesModal, setShowSelectLensesModal] =
    useState<boolean>(false);
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [selectedOtcProductQty, setSelectedOtcProductQty] = useState<number>(1);
  const [faViewSelectedUser, setFaViewSelectedUser] =
    useState<selectPatientDataTypes | null>(null);
  const [selectedContactColor, setSelectedContactColor] = useState<ColorType>();
  const [selectedLensPack, setSelectedLensPack] = useState<number | null>(0);
  const [selectedColor, setSelectedColor] = useState<
    ProductDetailVariantType | undefined
  >(undefined);
  const [showSingleLensWarningModel, setShowSingleLensWarningModel] =
    useState<boolean>(false);
  const [showSearchScreen, setShowSearchScreen] = useState<boolean>(false);
  const [showAddPrescriptionModal, setShowAddPrescriptionModal] =
    useState<boolean>(false);
  const [showContactAddPrescriptionModal, setShowContactAddPrescriptionModal] =
    useState<boolean>(false);
  const [showFindPrescriptionModal, setShowFindPrescriptionModal] =
    useState<boolean>(false);
  const [showPrescriptionPage, setShowPrescriptionpage] =
    useState<boolean>(false);
  const [selectedLens, setSelectedLens] = useState<SelectedLensType>();
  const [contactLensPrescriptions, setContactLensPrescriptions] = useState([]);
  const [showPrescriptionLoadingView, setShowPrescriptionLoadingView] =
    useState(false);
  const [showPrescriptionFound, setShowPrescriptionFound] = useState(false);
  const [showPrescriptionNotFound, setShowPrescriptionNotFound] =
    useState(false);
  const [contactVariantId, setContactVariantId] = useState<{
    leftVariantId: number | null;
    rightVariantId: number | null;
  }>({
    leftVariantId: null,
    rightVariantId: null,
  });
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<
    number | undefined
  >();
  const [addNewPrescriptionData, setAddNewPrescriptionData] =
    useState<any>(null);
  const [lensTypeSelectionData, setLensTypeSelectionData] = useState<
    LensType[] | []
  >([]);
  const [isFrameOnly, setIsFrameOnly] = useState<boolean>(false);
  const [userLensMaterialSelection, setUserLensMaterialSelection] =
    useState<any>();
  const [selectedPrescriptionData, setSelectedPrescriptionData] =
    useState<any>(null);
  const [productLoaded, setProductLoaded] = useState<boolean>(false);
  const [addPrescriptionHeaders, setAddPrescriptionHeaders] = useState<any>([]);
  const [eyeglassValues, setEyeglassValues] = useState<any>({});
  const [contactBoxSelection, setContactBoxSelection] = useState<{
    [type: string]: number;
  }>({
    left: 1,
    right: 1,
  });
  const [showBrandChangeModel, setShowBrandChangeModel] =
    useState<boolean>(false);
  const [showLoginPopUp, setShowLoginPopUp] = useState(false);
  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };
  const dispatch = useAppDispatch();
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] =
    useState<rxHeadersBasedOnBrandDTO>({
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
  const [showSamePrescriptionModalCnf, setShowSamePrescriptionModalCnf] =
    useState<boolean>(false);
  const [openRxListForGuest, setOpenRxListForGuest] = useState<boolean>(false);
  const [usedRxxListForSamePrescription, setUsedRxListForSamePrescription] =
    useState<UsedRxListItemFromCartDTO[]>([]);
  const [prescriptionCount, setPrescriptionCount] = useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const handleColorUpdate = (colorObject: ProductDetailVariantType) => {
    setSelectedColor(colorObject);
  };
  const [easyReorderData, setEasyReorderData] =
    useState<EasyReorderDataDetails | null>(null);
  const [selectedEasyReorderFrequency, setSelectedEasyReorderFrequency] =
    useState<FrequencyDTO | null>(null);
  const [warningAlertForEasyReorder, setWarningAlertForEasyReorder] =
    useState<string>("");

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
            toggleSelectLensesModal(false);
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
      toggleSelectLensesModal(false);
    }
  };

  useEffect(() => {
    if (productData) {
      const easyReorderFrequency =
        productData?.ContactLensDetail?.EasyReOrderFrequency ||
        productData?.OtcDetail?.EasyReOrderFrequency ||
        null;
      setEasyReorderData(easyReorderFrequency);
    }
  }, [productData]);

  useEffect(() => {
    if (openRxListForGuest) {
      getRxListForGuestFromCart(true, true);
    }
  }, [openRxListForGuest, page, rowsPerPage]);

  const setHelpingTexts = (result: any) => {
    const rxData = toSetRxHelpingTexts(result);
    setRxHelpingTexts({
      sphereHelpText: rxData.sphereHelpText,
      cylinderHelpText: rxData.cylinderHelpText,
      addHelpText: rxData.addHelpText,
      axisHelpText: rxData.axisHelpText,
      baseCurveHelpText: rxData.baseCurveHelpText,
      diameterHelpText: rxData.diameterHelpText,
      brandHelpText: rxData.brandHelpText,
    });
  };

  const handleAddContactRx = async () => {
    const { left, right } = getSelectedLens();
    const leftParams = getEyeParams(
      contactBoxSelection,
      productData,
      selectedContactColor,
      "left",
      left
    );
    const rightParams = getEyeParams(
      contactBoxSelection,
      productData,
      selectedContactColor,
      "right",
      right
    );
    const promises = [];
    if (leftParams.brandId) {
      promises.push(
        getRxRangeBasedOnBrandIdItemNumber(
          leftParams.itemNumber,
          leftParams.colorId,
          "cl",
          leftParams.brandId
        )
      );
    }
    if (rightParams.brandId) {
      promises.push(
        getRxRangeBasedOnBrandIdItemNumber(
          rightParams.itemNumber,
          rightParams.colorId,
          "cl",
          rightParams.brandId
        )
      );
    }

    const [leftBrand, rightBrand] = await Promise.all(promises);

    setRxHeadersBasedOnBrand({
      leftBrand: leftBrand?.data?.Result || null,
      rightBrand: rightBrand?.data?.Result || null,
    });

    // Use either left or right result to set helping texts
    setHelpingTexts(leftBrand?.data?.Result || rightBrand?.data?.Result);
    setShowContactAddPrescriptionModal(true);
  };

  const onNext = (selectedPrescriptioninfo?: any) => {
    const data = selectedPrescriptioninfo || selectedPrescriptionData;

    const { left, right } = getSelectedLens();
    const leftLens =
      left?.brandId || productData?.ContactLensDetail?.SubBrandId;
    const rightLens =
      right?.brandId || productData?.ContactLensDetail?.SubBrandId;

    const isBrandMismatch = data?.IsSpectacleRx
      ? false
      : (contactBoxSelection?.left && leftLens !== data?.LeftSubBrandId) ||
        (contactBoxSelection?.right && rightLens !== data?.RightSubBrandId);

    if (isBrandMismatch) {
      setShowBrandChangeModel(true);
    } else {
      handleShowPrescription();
    }
  };

  const getVariantIdForContactRx = async (
    prescriptionId: number,
    prescriptionData: any,
    saveAndAddToCart?: (selectedPrescriptionId: number) => void
  ) => {
    const { left, right } = getSelectedLens();

    const leftData = getEyeData(
      contactBoxSelection,
      productData,
      selectedContactColor,
      "left",
      left
    );
    const rightData = getEyeData(
      contactBoxSelection,
      productData,
      selectedContactColor,
      "right",
      right
    );

    const payload = prescriptionData
      ? {
          ...convertRxDataForVariantId(prescriptionData),
          LeftMasterProductId: leftData.masterProductId,
          RightMasterProductId: rightData.masterProductId,
          LeftColorId: leftData.colorId || null,
          RightColorId: rightData.colorId || null,
        }
      : {
          PrescriptionId: prescriptionId || null,
          LeftMasterProductId: leftData.masterProductId,
          RightMasterProductId: rightData.masterProductId,
          LeftColorId: leftData.colorId || null,
          RightColorId: rightData.colorId || null,
        };

    const captchaToken = await fetchRecaptchaToken(
      "chech_variant_availability"
    );

    try {
      const res = await getVariantIdInCaseOfContactRx(payload, captchaToken);
      const { LeftVariantId: leftVariantId, RightVariantId: rightVariantId } =
        res?.data?.Result || {};

      const isUnavailable =
        (contactBoxSelection.left > 0 && !leftVariantId) ||
        (contactBoxSelection.right > 0 && !rightVariantId);

      if (isUnavailable) {
        showSnackBar(
          "Brand/ Rx combination cannot be sold due to availability.",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }

      setContactVariantId({ leftVariantId, rightVariantId });
      setShowPrescriptionLoadingView(false);

      if (prescriptionData) {
        savePrescriptionAddToCart(prescriptionData);
      } else if (saveAndAddToCart) {
        saveAndAddToCart(prescriptionId);
      } else {
        if (
          router?.query?.Ordercategory === "E" &&
          router?.query?.PrescriptionId
        ) {
          setShowPrescriptionFound(true);
        } else {
          onNext();
        }
      }
    } catch (err: any) {
      showSnackBar(
        err?.response?.data?.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    if (
      productData &&
      (productData?.ProductType === productTypeCode.FRAME ||
        productData?.ProductType === productTypeCode.OTC ||
        productData?.ProductType === productTypeCode.OC)
    ) {
      getCurrentStockQuantity();
      window.addEventListener(AppEvents.STORE_CHANGE, () => {
        getCurrentStockQuantity();
      });
    }
    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, [productData, userType]);

  useEffect(() => {
    if (productData) {
      const currentPack = productData?.ContactLensDetail?.PackSizes?.find(
        (pack: PackType) => pack?.IsSelected
      );
      setSelectedLensPack(currentPack?.MasterProductId || 0);
    }
  }, [userType, id, productData]);

  function handleAddEyeglassRx(): void {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;
        const headers = getRXDetailsSelectConfigForEyeglass(result);
        setShowAddPrescriptionModal(true);
        setAddPrescriptionHeaders(headers);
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

  const handleAddToCart = async (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string,
    patientFrameOnly?: boolean,
    masterProductIds?: number[]
  ) => {
    const modifiedSelectedData = await modifyAddToCartData(
      productData,
      id,
      addNewPrescriptionData,
      userId,
      productData?.FrameDetail?.Variants[0],
      userLensMaterialSelection,
      selectedPrescriptionId,
      userType,
      isFrameOnly || isFrame,
      qty,
      orderTypeCode,
      orderCategoryCode,
      contactBoxSelection,
      masterProductIds,
      contactVariantId,
      easyReorderData,
      warningAlertForEasyReorder,
      selectedEasyReorderFrequency
    );

    let selectedpatient = getSelectedPatientFromLocalStorage();
    let item = getProductDetailPagePayloadForGTM(
      productData as ProductDetailType
    );
    AddGTMEvent({
      event: GA_TAG_EVENTS.ADD_TO_CART,
      [GA_TAG_VARIABLE_PRODUCT]: {
        currency: "USD",
        value: item?.price,
        items: [item],
      },
    });
    const payload = {
      pid: `${
        productData?.FrameDetail?.MasterProductId ||
        productData?.ContactLensDetail?.MasterProductId ||
        productData?.OtcDetail?.MasterProductId
      }`,
      variantId: `${
        (productData?.FrameDetail?.VariantId?.toString() as string) ||
        (productData?.ContactLensDetail?.VariantId?.toString() as string) ||
        (productData?.OtcDetail?.VariantId?.toString() as string) ||
        undefined
      }`,
      qty: `${modifiedSelectedData?.Orders[0]?.LineItems[0]?.quantity}`,
      price: `${item?.price}`,
      requestId: `${localStorage.getItem("unbxd-request-id")}`,
    };

    if (productData?.ProductType === productTypeCode.CONTACT) {
      modifiedSelectedData.Orders[0].LineItems =
        modifiedSelectedData.Orders[0].LineItems &&
        modifiedSelectedData.Orders[0].LineItems?.length > 0
          ? modifiedSelectedData.Orders[0].LineItems.map((lineItem: any) => ({
              ...lineItem,
              ColorId: selectedContactColor?.ColorId,
            }))
          : [];
    }

    if (
      productData?.ProductType === productTypeCode.CONTACT &&
      !!selectedLens &&
      (contactBoxSelection?.left === 0 || contactBoxSelection?.right === 0)
    ) {
      modifiedSelectedData.Orders[0].LineItems =
        modifiedSelectedData.Orders[0].LineItems &&
        modifiedSelectedData.Orders[0].LineItems?.length > 0
          ? [
              ...modifiedSelectedData.Orders[0].LineItems,
              {
                ColorId: selectedLens?.colorId,
                Eye: selectedLens?.lensType,
                MasterProductId: selectedLens?.masterProductId,
                ProductVariantId:
                  selectedLens?.lensType === "left"
                    ? contactVariantId?.leftVariantId
                    : contactVariantId?.rightVariantId,
                Quantity: selectedLens?.lensQuantity,
              },
            ]
          : [];
    }

    if (
      (productData?.ProductType === productTypeCode.CONTACT ||
        productData?.ProductType === productTypeCode.FRAME ||
        productData?.ProductType === "OC") &&
      router?.query?.Ordercategory === "E"
    ) {
      modifiedSelectedData.OrderCategoryCode = router?.query?.Ordercategory;
      modifiedSelectedData.Orders[0] = {
        ...modifiedSelectedData.Orders[0],
        OrderCategoryCode: router?.query?.Ordercategory,
        ParentOrderId: router?.query?.ParentOrderId,
        OrderTypeCode:
          productData?.ProductType === productTypeCode.CONTACT ? "CL" : "OC",
      };
      modifiedSelectedData.remakeReasonId = router?.query?.ExchangeReason;
    }

    //Info: cross check the payload incase of SP and isFrameOnly false
    if (
      isFrame === false &&
      orderTypeCode === "SP" &&
      orderCategoryCode === "N"
    ) {
      const productDetail = JSON.parse(
        localStorage.getItem("viewProductData") || "{}"
      );
      const selectedItemVariantId = productDetail?.FrameDetail?.VariantId ?? "";
      modifiedSelectedData.Orders[0].SelectedMasterProductIdsCsv =
        masterProductIds?.join(",");
      modifiedSelectedData.Orders[0].SelectedLensSelectionBundleItemIdsCsv =
        getSelectedBundleItemIds(stepObject).join(",");
      modifiedSelectedData.Orders[0].SelectedProductVariantIdsCsv =
        selectedItemVariantId;
      if (modifiedSelectedData.Orders[0].LineItems.length <= 1) {
        modifiedSelectedData.Orders[0].LineItems =
          getLineItemsArray(masterProductIds);
      }
    }
    setIsLoading(true);
    if (userType === USER_TYPE.ASSOCIATE && selectedpatient) {
      modifiedSelectedData.PatientId = selectedpatient?.Id;
      modifiedSelectedData.IsAgentView = isAgent;
      modifiedSelectedData.EventId = localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null;
      associateAddToCart(modifiedSelectedData)
        .then((res) => {
          setIsLoading(false);
          dispatch(updateCartId(res?.data?.Result?.Id));
          productData?.ProductType === productTypeCode.CONTACT &&
            localStorage.removeItem("selectedLens");
          if (selectedpatient) {
            setSelectedPatientToLocalStorage(selectedpatient, {
              storeCartId: res?.data?.Result?.Id,
            });
            router.push(
              `/cart?patientId=${props.selectedPatient?.Id}&cartId=${res?.data?.Result?.Id}`
            );
          }
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err?.response?.data?.Error?.Message
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userType === USER_TYPE.PATIENT) {
      delete modifiedSelectedData.CreatedForStoreId;
      delete modifiedSelectedData.CreatedByStoreId;
      modifiedSelectedData.IsAgentView = isAgent;
      modifiedSelectedData.EventId = localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null;
      //TODO: Need to uncomment this code after the unbxd analytics api runs successfully
      // handleUnbxdAddToCart(modifiedSelectedData);
      const captchaToken = await fetchRecaptchaToken("Add_To_Cart_Patient");
      addToCartPatient(modifiedSelectedData, props.storeNumber, captchaToken)
        .then((res) => {
          setIsLoading(false);
          productData?.ProductType === productTypeCode.CONTACT &&
            localStorage.removeItem("selectedLens");
          dispatch(updateCartId(res?.data?.Result?.Id));
          localStorage.setItem("patient_cartId", res?.data?.Result?.Id);
          router.push("/cart");
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err?.response?.data?.Error?.Message
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      props.unbxdTrackOrder(payload);
    } else {
      delete modifiedSelectedData.CreatedForStoreId;
      delete modifiedSelectedData.CreatedByStoreId;
      delete modifiedSelectedData.OrderCategoryId;
      modifiedSelectedData.IsAgentView = isAgent;
      modifiedSelectedData.EventId = localStorage.getItem("GuidedSalesEventId")
        ? localStorage.getItem("GuidedSalesEventId")
        : null;
      const token = await fetchRecaptchaToken("Add_To_Cart_Guest");
      addToCartGuest(modifiedSelectedData, token)
        .then((res) => {
          setIsLoading(false);
          productData?.ProductType === productTypeCode.CONTACT &&
            localStorage.removeItem("selectedLens");
          setGuestToLocalStorage(res?.data?.Result?.Id);
          dispatch(updateCartId(res?.data?.Result?.Id));
          router.push("/cart");
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err?.response?.data?.Error?.Message
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      props.unbxdTrackOrder(payload);
    }
  };

  const handleShowPrescription = () => {
    handleContinueWithoutPrescription();
  };

  const handleAddNewPrescriptionClick = () => {
    if (productData?.ProductType === productTypeCode.FRAME)
      handleAddEyeglassRx();
    else if (productData?.ProductType === productTypeCode.CONTACT)
      handleAddContactRx();
  };

  useNonInitialEffect(() => {
    if (addNewPrescriptionData) handleShowPrescription();
  }, [addNewPrescriptionData]);

  const associateSavePrescription = (payload: AddPrescriptionDTO) => {
    addPatientPrescription(payload)
      .then((res) => {
        const response = res.data.Result;
        setSelectedPrescriptionId(response.Id);
        setShowAddPrescriptionModal(false);
        setShowContactAddPrescriptionModal(false);
        localStorage.removeItem("selectedPrescriptionGridItem");
        localStorage.setItem(
          "addNewPrescriptionData",
          JSON.stringify({ ...payload, rxId: response.Id })
        );
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLensSelectionData(id)
          .then((res) => {
            setLensTypeSelectionData(res.data.Result.LensTypes);
            setAddNewPrescriptionData(payload);
          })
          .catch((err) => {});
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
  const patientSavePrescription = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("Add_Rx");
    addMyAccountPrescription(payload, token)
      .then((res) => {
        const response = res.data.Result;
        setSelectedPrescriptionId(response.Id);
        setShowAddPrescriptionModal(false);
        setShowContactAddPrescriptionModal(false);
        localStorage.setItem(
          "addNewPrescriptionData",
          JSON.stringify({ ...payload, rxId: response.Id })
        );
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLensSelectionData(id)
          .then((res) => {
            setLensTypeSelectionData(res.data.Result.LensTypes);
            setAddNewPrescriptionData(payload);
          })
          .catch((err) => {});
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

  // we do this when in guest view after adding prescription
  const savePrescriptionAddToCart = (data: any) => {
    if (userType === USER_TYPE.ASSOCIATE) {
      associateSavePrescription(data);
    } else if (userType === USER_TYPE.PATIENT) {
      patientSavePrescription(data);
    } else {
      localStorage.setItem(
        "addNewPrescriptionData",
        JSON.stringify({ ...data })
      );
      getLensSelectionData(id)
        .then((res) => {
          setLensTypeSelectionData(res.data.Result.LensTypes);
          setAddNewPrescriptionData(data);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const isBrandSame = (
    leftEyeBrandId: number | null,
    rightEyeBrandId: number | null
  ) => {
    let leftProductBrandId = getLeftEyeBrandId(
      contactBoxSelection,
      productData
    );
    let rightProductBrandId = getRightEyeBrandId(
      contactBoxSelection,
      productData
    );
    const { left, right } = getSelectedLens();
    if (left) {
      leftProductBrandId = left.brandId;
    }
    if (right) {
      rightProductBrandId = right.brandId;
    }
    if (leftProductBrandId && rightProductBrandId) {
      return (
        leftEyeBrandId === leftProductBrandId &&
        rightEyeBrandId === rightProductBrandId
      );
    } else if (leftProductBrandId && !rightProductBrandId) {
      return leftEyeBrandId === leftProductBrandId;
    } else if (!leftProductBrandId && rightProductBrandId) {
      return rightEyeBrandId === rightProductBrandId;
    } else {
      return false;
    }
  };

  const handleAddPrescriptionSave = (data: any) => {
    if (productData?.ProductType === productTypeCode.CONTACT) {
      getVariantIdForContactRx(0, data);
    } else {
      savePrescriptionAddToCart(data);
    }
  };

  const handleLoadingScreenContinue = (selectedPrescriptionId: number) => {
    // api call for variant id
    // setSelectedPrescriptionId(selectedPrescriptionId);
    const brandSame = isBrandSame(
      selectedPrescriptionData?.LeftSubBrandId,
      selectedPrescriptionData?.RightSubBrandId
    );
    if (productData?.ProductType === productTypeCode.CONTACT && brandSame) {
      getVariantIdForContactRx(selectedPrescriptionId, null);
    } else if (selectedPrescriptionId) {
      setShowPrescriptionLoadingView(false);
      // TODO: removing the details screen will remove after qa pass
      // setShowPrescriptionFound(true);
      if (
        router?.query?.Ordercategory === "E" &&
        router?.query?.PrescriptionId
      ) {
        setShowPrescriptionFound(true);
      } else {
        onNext();
      }
    }
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({
        ...addNewPrescriptionData,
        rxId: selectedPrescriptionId,
      })
    );
  };

  const handleContactLensColorChange = (color: ColorType) => {
    setSelectedContactColor(color);
  };

  const getCurrentStockQuantity = () => {
    setIsLoading(true);
    const currentSelectedStore = localStorage.getItem("selectedStore");
    if (currentSelectedStore && id && userType === USER_TYPE.ASSOCIATE) {
      const storeId = JSON.parse(currentSelectedStore)?.Id;
      const productId =
        productData?.FrameDetail && productData?.FrameDetail?.VariantId;

      getCurrentStoreStockQuantity(
        (productData?.FrameDetail?.VariantId?.toString() as string) ||
          (productData?.ContactLensDetail?.VariantId?.toString() as string) ||
          (productData?.OtcDetail?.VariantId?.toString() as string),
        storeId
      )
        .then((res) => {
          const stockQuantityResult = res?.data
            ?.Result as StockQuantityRespForAssociate;
          setCurrentStockQuantity(
            `${
              Number(stockQuantityResult.StoreStockQty) +
              Number(stockQuantityResult.AllDcStockQty)
            }`
          );
          setStoreDcStockQty({
            storeStockQty: stockQuantityResult.StoreStockQty,
            dcStockQty: stockQuantityResult.AllDcStockQty,
          });
          setCurrentStoreStockQuantity(`${stockQuantityResult.StoreStockQty}`);
          setIsDirectSupplyFromVendor(
            stockQuantityResult.IsDirectSupplyFromVendor
          );
          setIsLoading(false);
        })

        .catch((err) => {
          setIsLoading(false);
          const errorCode = err?.response?.data?.Error?.Code;
          if (
            errorCode !==
            "Inventory_ProductStockQuantityByStore_CurrentStoreDataNotFound"
          ) {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
          setStoreDcStockQty({
            storeStockQty: 0,
            dcStockQty: 0,
          });
          setCurrentStockQuantity("0");
          setCurrentStoreStockQuantity("0");
          setIsDirectSupplyFromVendor(false);
        });
    } else if (isCDC) {
      showSnackBar(
        "Please select store",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      setIsLoading(false);
    } else {
      let storeId: any = null;
      if (currentSelectedStore) {
        storeId = JSON.parse(currentSelectedStore)?.Id;
      }
      getStockCountPatientAndGuest(
        (productData?.FrameDetail?.VariantNumber.toString() as string) ||
          (productData?.ContactLensDetail?.VariantNumber.toString() as string) ||
          (productData?.OtcDetail?.Model.toString() as string),
        null
      )
        .then((res) => {
          const stockQuantityResult = res?.data
            ?.Result as StockQuantityRespForPatientGuest;
          setPatientGuestStockQuantity(
            Number(stockQuantityResult.EcomDcStockQty) +
              Number(stockQuantityResult.StoreStockQty)
          );
          setCurrentStoreStockQuantity(`${stockQuantityResult.StoreStockQty}`);
          setIsDirectSupplyFromVendor(
            stockQuantityResult.IsDirectSupplyFromVendor
          );
          setIsLoading(false);
        })
        .catch((err) => {
          setIsLoading(false);
          setPatientGuestStockQuantity(0);
          setCurrentStoreStockQuantity("0");
          const errorCode = err?.response?.data?.Error?.Code;
          if (errorCode !== "Product_Stock_QuantityZero") {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
          setIsDirectSupplyFromVendor(false);
        });
    }
  };

  const toggleStockQuantityModal = (state: boolean) => {
    setShowStockQuantityModal(state);
  };

  const toggleSelectPatientModal = (state: boolean) => {
    setShowSelectPatientModal(state);
  };

  const handleOpenSelectPatient = () => {
    toggleSelectPatientModal(false);
  };

  const handleOpenCloseSelectPatient = () => {
    toggleSelectPatientModal(!showSelectPatientModal);
  };

  const toggleSelectLensesModal = (isFrameOnly?: boolean) => {
    if (isFrameOnly) handleAddToCart(true);
    else {
      if (!userType) {
        setShowSelectLensesModal(!showSelectLensesModal);
      } else {
        handleFindPrescription();
      }
    }
  };

  const handleContinueWithoutPrescription = () => {
    if (productData?.ProductType === productTypeCode.CONTACT) handleAddToCart();
    else {
      setShowPrescriptionpage(true);
      setShowSelectLensesModal(false);
    }
  };

  const handleAddPrescription = () => {
    if (productData?.ProductType === productTypeCode.CONTACT)
      handleAddContactRx();
    else {
      handleAddEyeglassRx();
    }
    setShowSelectLensesModal(false);
  };

  const togglefindPrescriptionModal = () => {
    setShowFindPrescriptionModal(!showFindPrescriptionModal);
  };

  const handleFindPrescription = async () => {
    setShowSelectLensesModal(false);
    if (!userType) {
      setShowLoginPopUp(true);
    } else if (userType == USER_TYPE.ASSOCIATE && !isAgent) {
      setShowPrescriptionLoadingView(false);
    } else {
      setShowPrescriptionLoadingView(true);
    }
  };

  const handlefindPrescriptionBackClick = () => {
    setShowFindPrescriptionModal(false);
    setShowSelectLensesModal(true);
  };

  const togglePrescriptionPage = () => {
    setShowPrescriptionpage(!showPrescriptionPage);
  };

  return (
    <Box className={styles.productWrapper}>
      {productData?.ProductType === "FR" ? (
        <Frame
          frameDetails={productData as ProductDetailType}
          userType={userType}
          userId={userId}
          patientGuestStockQuantity={patientGuestStockQuantity}
          currentStockQuantity={currentStockQuantity}
          isloading={isLoading}
          storeDcStockQty={storeDcStockQty}
          IsDirectSupplyFromVendor={IsDirectSupplyFromVendor}
          toggleStockQuantityModal={toggleStockQuantityModal}
          patientId={props.selectedPatient?.Id}
          toggleSelectPatientModal={toggleSelectPatientModal}
          handleAddToCart={handleAddToCart}
          toggleSelectLensesModal={toggleSelectLensesModal}
          setIsFrameOnly={setIsFrameOnly}
          setShowSearchScreen={setShowSearchScreen}
          onGuestSelectLensesClick={getRxListForGuestFromCart}
        />
      ) : productData?.ProductType === "OC" ? (
        <EyeCare
          eyeCareDetails={productData as ProductDetailType}
          userType={userType}
          currentStockQuantity={currentStockQuantity}
          isloading={isLoading}
          IsDirectSupplyFromVendor={IsDirectSupplyFromVendor}
          patientGuestStockQuantity={patientGuestStockQuantity}
          setSelectedOtcProductQty={setSelectedOtcProductQty}
          handleAddToCart={handleAddToCart}
          setSelectedPatient={props.setSelectedPatient}
          selectedOtcProductQty={selectedOtcProductQty}
          toggleSelectPatientModal={toggleSelectPatientModal}
          storeDcStockQty={storeDcStockQty}
          easyReorderData={easyReorderData}
          selectedEasyReorderFrequency={selectedEasyReorderFrequency}
          setSelectedEasyReorderFrequency={setSelectedEasyReorderFrequency}
        />
      ) : productData?.ProductType === "CL" ? (
        <Contact
          contactDetails={productData as ProductDetailType}
          userType={userType}
          userId={userId}
          selectedLens={selectedLens}
          setSelectedLens={setSelectedLens}
          easyreorderData={easyReorderData}
          warningAlertForEasyReorder={warningAlertForEasyReorder}
          setWarningAlertForEasyReorder={setWarningAlertForEasyReorder}
          contactBoxSelection={contactBoxSelection}
          setContactBoxSelection={setContactBoxSelection}
          selectedContactColor={selectedContactColor}
          toggleSelectLensesModal={toggleSelectLensesModal}
          setSelectedLensPack={setSelectedLensPack}
          selectedColor={selectedColor}
          setShowSingleLensWarningModel={setShowSingleLensWarningModel}
          setShowSearchScreen={setShowSearchScreen}
          toggleSelectPatientModal={toggleSelectPatientModal}
          handleContactLensColorChange={handleContactLensColorChange}
          isCDC={isCDC}
          selectedEasyReorderFrequency={selectedEasyReorderFrequency}
          setSelectedEasyReorderFrequency={setSelectedEasyReorderFrequency}
        />
      ) : null}
      <ModalSection
        toggleSelectLensesModal={toggleSelectLensesModal}
        showSelectLensesModal={showSelectLensesModal}
        handleAddPrescription={handleAddPrescription}
        handleFindPrescription={handleFindPrescription}
        handleContinueWithoutPrescription={handleContinueWithoutPrescription}
        showAddPrescriptionModal={showAddPrescriptionModal}
        setShowAddPrescriptionModal={setShowAddPrescriptionModal}
        addPrescriptionHeaders={addPrescriptionHeaders}
        handleAddPrescriptionSave={handleAddPrescriptionSave}
        selectedStore={props.selectedStore}
        userType={userType}
        userId={userId}
        prescriptionPatientId={props.prescriptionPatientId}
        productData={productData}
        showContactAddPrescriptionModal={showContactAddPrescriptionModal}
        setShowContactAddPrescriptionModal={setShowContactAddPrescriptionModal}
        rxHelpingTexts={rxHelpingTexts}
        rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
        togglefindPrescriptionModal={togglefindPrescriptionModal}
        showFindPrescriptionModal={showFindPrescriptionModal}
        handlefindPrescriptionBackClick={handlefindPrescriptionBackClick}
        togglePrescriptionPage={togglePrescriptionPage}
        showPrescriptionPage={showPrescriptionPage}
        handleAddToCart={handleAddToCart}
        lensTypeSelectionData={lensTypeSelectionData}
        setUserLensMaterialSelection={setUserLensMaterialSelection}
        showSelectPatientModal={showSelectPatientModal}
        handleOpenSelectPatient={handleOpenSelectPatient}
        handleShowPrescription={handleShowPrescription}
        setFaViewSelectedUser={setFaViewSelectedUser}
        handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
        isFrameOnly={isFrameOnly}
        setSelectedPrescriptionId={setSelectedPrescriptionId}
        selectedPrescriptionId={selectedPrescriptionId}
        selectedOtcProductQty={selectedOtcProductQty}
        contactBoxSelection={contactBoxSelection}
        setShowBrandChangeModel={setShowBrandChangeModel}
        selectedPatient={props.selectedPatient}
        setSelectedPatient={props.setSelectedPatient}
        setShowSingleLensWarningModel={setShowSingleLensWarningModel}
        showSearchScreen={showSearchScreen}
        setShowSearchScreen={setShowSearchScreen}
        selectedLens={selectedLens}
        eyeglassValues={eyeglassValues}
        setEyeglassValues={setEyeglassValues}
        getVariantIdForContactRx={getVariantIdForContactRx}
        isBrandSame={isBrandSame}
        onNext={onNext}
        setSelectedPrescriptionData={setSelectedPrescriptionData}
        showStockQuantityModal={showStockQuantityModal}
        toggleStockQuantityModal={toggleStockQuantityModal}
        currentStoreStockQuantity={currentStoreStockQuantity}
        showPrescriptionLoadingView={showPrescriptionLoadingView}
        setShowPrescriptionLoadingView={setShowPrescriptionLoadingView}
        handleLoadingScreenContinue={handleLoadingScreenContinue}
        setShowPrescriptionNotFound={setShowPrescriptionNotFound}
        showBrandChangeModel={showBrandChangeModel}
        handleAddContactRx={handleAddContactRx}
        handleOpenCloseSelectPatient={handleOpenCloseSelectPatient}
        selectedPrescriptionData={selectedPrescriptionData}
        showPrescriptionFound={showPrescriptionFound}
        setShowPrescriptionFound={setShowPrescriptionFound}
        showPrescriptionNotFound={showPrescriptionNotFound}
        showSingleLensWarningModel={showSingleLensWarningModel}
        selectedContactColor={selectedContactColor}
        setShowSelectPatientModal={setShowSelectPatientModal}
        easyReorderData={easyReorderData}
        selectedEasyReorderFrequency={selectedEasyReorderFrequency}
        showLoginPopUp={showLoginPopUp}
        setShowLoginPopUp={setShowLoginPopUp}
        setSnackBar={setSnackBar}
        showSamePrescriptionModalCnf={showSamePrescriptionModalCnf}
        setShowSamePrescriptionModalCnf={setShowSamePrescriptionModalCnf}
        usedRxxListForSamePrescription={usedRxxListForSamePrescription}
        savePrescriptionAddToCart={savePrescriptionAddToCart}
        setOpenRxListForGuest={setOpenRxListForGuest}
        openRxListForGuest={openRxListForGuest}
        prescriptionCount={prescriptionCount}
        rowsPerPage={rowsPerPage}
        rowsPerPageChange={rowsPerPageChange}
        page={page}
        setPage={setPage}
      />
    </Box>
  );
};

export default ProductDetails;
