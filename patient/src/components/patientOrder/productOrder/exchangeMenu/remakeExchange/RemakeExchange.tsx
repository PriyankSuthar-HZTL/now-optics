import {
  MENU_TYPE,
  RemakeExchangeConstants,
} from "@/constants/exchangeMenu.constants";
import { AddPrescriptionDTO } from "@/types/MyAccount.types";
import {
  FrameTableDTO,
  SearchProductDTO,
  remakeExchangeDTO,
} from "@/types/exchangeMenu.types";
import AdjustIcon from "@mui/icons-material/Adjust";
import { AlertColor, Box, Button, Grid, Typography } from "@mui/material";
import Step from "@mui/material/Step";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { StepIconProps } from "@mui/material/StepIcon";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import { styled } from "@mui/material/styles";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import style from "./RemakeExchange.module.scss";
import SelectPerceptions from "./SelectPerceptions";

import AddNewRxPrescriptionModal from "@/components/patientRx/addNewRxPrescriptionModal/AddNewRxPrescriptionModal";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
} from "@/constants/account.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getRemakeExchangeApi } from "@/service/exchangeMenu.service";
import {
  addMyAccountPrescription,
  getRxSelectConfig,
} from "@/service/myAccountProfile.service";
import { addPatientPrescription } from "@/service/rx.servics";
import {
  getLensSelectionData,
  getProductDetail,
  getProductPrice,
} from "@/service/warranty.service";
import { prescriptionProps } from "@/types/Patient.types";
import { VooToolDataDTO } from "@/types/common.types";
import { getPatientEyeGlassHeaders } from "@/utils/getRxHeaders";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { productTypeCode } from "@root/host/src/constants/order-common.constant";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { ADD_EXCHANGE_MENU } from "@root/host/src/store/reducer/exchangeMenuReducer";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import { getDetails } from "@root/host/src/utils/getSessionData";
import {
  getSelectedBundleItemIds,
  isSingleVision,
  recoverSpOrderDataFromRemakeExchange,
  removeVariantIdAndNumberFromViewProductData,
} from "@root/order/src/utils/common.utils";
import { getVooToolData } from "@root/order/src/utils/cart.utils";
import { useRouter } from "next/router";
import ProductSelectionStep2 from "./ProductSelectionStep2";
import RemakeExchangeStep1 from "./RemakeExchangeStep1";
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const Prescription = dynamic(() => import("order/Prescription"), {
  ssr: false,
}) as React.FunctionComponent<prescriptionProps>;

const steps = ["Remake/Exchange Type", "Product Selection", "Prescription"];
type Props = {};

const RemakeExchange = (props: Props) => {
  const dispatch: any = useAppDispatch();
  const stepObject = useAppSelector(
    (state: any) => state?.lensSelection?.stepObject
  );
  const stepOneData = useAppSelector((state) => state.lensSelection.step1);
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [showAddPrescriptionModal, setShowAddPrescriptionModal] =
    useState<boolean>(false);
  const [userLensMaterialSelection, setUserLensMaterialSelection] =
    useState<any>();
  const [addPrescriptionHeaders, setAddPrescriptionHeaders] =
    React.useState<any>([]);
  const [lensTypeSelectionData, setLensTypeSelectionData] = useState<
    any[] | []
  >([]);
  const [showPrescriptionPage, setShowPrescriptionpage] =
    useState<boolean>(false);
  const [productData, setProductData] = useState<any>({
    FrameDetail: {
      ProductName: "",
      ProductPrice: null,
      VariantNumber: "",
      Image: [],
    },
  });
  const [searchProduct, setSearchProduct] = useState<SearchProductDTO | null>(
    null
  );
  const [variantNumberId, setVariantNumberId] = useState<string>("");
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<
    number | undefined
  >();
  const [userType, setUserType] = useState<string | undefined>();
  const [pofGetPrice, setPofGetPrice] = useState<any>({});
  const [addNewPrescriptionData, setAddNewPrescriptionData] = useState<any>({});
  const [storeid, setStoreId] = useState<number | null | string>(null);
  const [formData, setFormData] = useState<remakeExchangeDTO>({
    remakeExchangeTypeStep1: {
      remakeType: {
        value: "0",
        error: false,
        errorMessage: "",
      },
      remakeReason: {
        value: "0",
        error: false,
        errorMessage: "",
      },
    },
    productSelectionStep2: {
      barcode: {
        value: null,
        error: false,
        errorMessage: "",
        valueObject: null,
      },
      searchProduct: {
        value: false,
        error: false,
        errorMessage: "",
      },
      purchaseOriginalFrame: {
        value: false,
        error: false,
        errorMessage: "",
      },
      continueWithOriginalFrame: {
        value: false,
        error: false,
        errorMessage: "",
      },
      addPOF: {
        value: null,
        error: false,
        errorMessage: "",
        valueObject: null,
        isSearchPOF: false,
      },
    },
    selectPerceptions: {
      value: null,
      error: false,
      errorMessage: "",
      valueObject: null,
    },
  });
  const [remakeExchangeData, setRemakeExchangeData] = useState<any>();
  const [isloadingRemakeExchangeData, setIsloadingRemakeExchangeData] =
    useState<boolean>(false);
  const [frameSelectTableData, setFrameSelectTableData] = useState<
    FrameTableDTO[]
  >([]);
  const [isPofEdit, setIsPofEdit] = useState<boolean>(false);
  const [isPsfEdit, setIsPsfEdit] = useState<boolean>(false);
  const [isContinueWithOriginalFrame, setIsContinueWithOriginalFrame] =
    useState<boolean>(false);

  useEffect(() => {
    getDetails().then((data) => {
      setUserType(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }, []);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);
  const associateSavePrescription = (payload: AddPrescriptionDTO) => {
    addPatientPrescription(payload)
      .then((res) => {
        const response = res.data.Result;
        setSelectedPrescriptionId(response.Id);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLensDetails(payload, response?.Id?.toString());
      })
      .catch((err) => {
        showSnackBar(
          err?.response?.data?.Message
            ? err?.response?.data?.Message
            : "Something went wrong",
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
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLensDetails(payload, response?.Id?.toString());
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
  const getLineItems = (_masterProductId: any, _productVariantId: any) => {
    const keys = Object.keys(stepObject);
    let masterProductIds: number[] = [];

    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      masterProductIds = [
        ...masterProductIds,
        ...stepData?.stepMasterProductIds,
      ];
    });

    const lineItemsArray: {
      masterProductId: number;
      productVariantId: number | null;
      quantity: number;
    }[] =
      _masterProductId !== 0 || _productVariantId !== 0
        ? [
            {
              masterProductId: _masterProductId,
              productVariantId: _productVariantId,
              quantity: 1,
            },
          ]
        : [];

    masterProductIds.forEach((id) => {
      lineItemsArray.push({
        masterProductId: id,
        productVariantId: null,
        quantity: 1,
      });
    });

    return lineItemsArray;
  };

  const [mainObject, setMainObject] = useState<any>({
    id: 0,
    patientId: 0,
    createdByStoreId: 0,
    createdForStoreId: 0,
    orderCategoryId: 0,
    remakeReasonId: 0,
    warrantyTypeId: 0,
    appointmentId: 0,
    isTaxExempted: true,
    orders: [
      {
        id: "string",
        parentOrderId: "string",

        lensTypeId: 0,
        lensSubTypeId: 0,
        lensMaterialId: 0,
        rxOverrideTypeId: 0,
        patientInsurancePlanId: 0,
        prescription: {
          prescriptionId: 0,
          rightSphere: 0,
          leftSphere: 0,
          rightCylinder: 0,
          leftCylinder: 0,
          rightAxis: 0,
          leftAxis: 0,
          rightAdd: 0,
          leftAdd: 0,
          rightMonoPd: 0,
          leftMonoPd: 0,
          rightPin: 0,
          leftPin: 0,
          rightPup: 0,
          leftPup: 0,
        },
        pof: {
          id: 0,
          manufacturerId: 0,
          productName: "string",
          eyeSize: 0,
          frameTypeId: 0,
          bridge: 0,
          verticalLensHeight: 0,
          effectiveDiameter: 0,
          frameMaterialId: 0,
          temple: 0,
          frameMountId: 0,
          frameId: 0,
          color: "string",
          pofImageFileId: "string",
          isHoldPOF: false,
        },
        lineItems: [
          {
            masterProductId: 0,
            productVariantId: 0,
            eye: 0,
            copayAmount: 0,
            cartPromotions: [0],
          },
        ],
        cartPromotions: [0],
        loyaltyClubs: [0],
      },
    ],
    isPaymentSuccess: true,
    paidAmount: 0,
    paymentMethodNonce: "string",
    paymentTypeId: 0,
    isPreSale: true,
    paymentAddedAtStoreId: 0,
    surchargePercentage: 0,
    surchargeAmount: 0,
    cloverReferenceId: "string",
  });

  const addToCartHandler = () => {
    let _masterProductId = 0;
    let _productVariantId = 0;
    if (formData.productSelectionStep2?.addPOF.isSearchPOF) {
      // _productVariantId = pofGetPrice.ProductVariantId;
      // _masterProductId = pofGetPrice.MasterProductId;
    } else if (
      formData.productSelectionStep2?.barcode.value !== null &&
      formData.productSelectionStep2?.barcode.value !== undefined
    ) {
      _productVariantId =
        formData.productSelectionStep2?.barcode?.valueObject?.Id;
      _masterProductId =
        formData.productSelectionStep2?.barcode?.valueObject?.MasterProductId;
    } else if (
      formData.productSelectionStep2?.purchaseOriginalFrame.value &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject !==
        undefined &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject
        ?.pof === null &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
        (item: any) => item.ProductTypeCode === "FR"
      ).length > 0
    ) {
      // let _FR =
      //   formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
      //     (item: any) => item.ProductTypeCode === "FR"
      //   )[0];
      // _productVariantId = _FR?.ProductVariantId;
      // _masterProductId = _FR?.MasterProductId;
    } else if (
      formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.value === false &&
      formData.productSelectionStep2?.continueWithOriginalFrame?.value ===
        false &&
      pofGetPrice.MasterProductId !== undefined
    ) {
      // _productVariantId = pofGetPrice.ProductVariantId;
      // _masterProductId = pofGetPrice.MasterProductId;
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value === true
    ) {
      // _productVariantId = pofGetPrice.ProductVariantId;
      // _masterProductId = pofGetPrice.MasterProductId;
    }

    let _orderCategoryCode = "";
    if (
      remakeExchangeData?.AllowedOrderCategoryCodeForRemakeExchange !==
        undefined &&
      remakeExchangeData?.AllowedOrderCategoryCodeForRemakeExchange !== null
    ) {
      _orderCategoryCode =
        remakeExchangeData.AllowedOrderCategoryCodeForRemakeExchange;
    } else {
      _orderCategoryCode = "R";
    }
    let _pofObj = null;
    if (formData.productSelectionStep2?.addPOF?.valueObject !== null) {
      _pofObj = {
        id: 0,
        manufacturerId:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject
            ?.ManufacturerId !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.ManufacturerId
            : 0,
        productName:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.ProductName
            ? formData.productSelectionStep2?.addPOF?.valueObject?.ProductName
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.frameName
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.frameName
                .value
            : "string",
        eyeSize:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.EyeSize
            ? formData.productSelectionStep2?.addPOF?.valueObject?.EyeSize
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.eyeSize
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.eyeSize.value
            : 0,
        frameTypeId:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.FrameTypeId !==
            undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.FrameTypeId
            : 0,
        bridge:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.Bridge
            ? formData.productSelectionStep2?.addPOF?.valueObject?.Bridge
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.bridge
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.bridge.value
            : 0,
        verticalLensHeight:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject
            ?.VerticalLensHeight !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.VerticalLensHeight
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject
                ?.verticalLensHeight?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.verticalLensHeight?.value
            : 0,
        effectiveDiameter:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject
            ?.EffectiveDiameter !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.EffectiveDiameter
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject
                ?.effectiveDiameter?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.effectiveDiameter?.value
            : 0,
        frameMaterialId:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject
            ?.FrameMaterialId !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.FrameMaterialId
            : 0,
        temple:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.Temple
            ? formData.productSelectionStep2?.addPOF?.valueObject?.Temple
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.temple
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.temple?.value
            : 0,
        frameMountId:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.FrameMountId !==
            undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.FrameMountId
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.mount
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.mount.value
            : 0,
        frameId:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.ProductVariantId
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.ProductVariantId
            : 0,
        color:
          formData.productSelectionStep2?.addPOF.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject
            ?.ManufacturerColor !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject
                ?.ManufacturerColor
            : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
              formData.productSelectionStep2?.addPOF?.valueObject?.color
                ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.color.value
            : "string",
        pofImageFileId: formData.productSelectionStep2?.addPOF.isSearchPOF
          ? "string"
          : formData.productSelectionStep2?.addPOF?.valueObject?.id !==
            undefined
          ? formData.productSelectionStep2?.addPOF?.valueObject?.id.value
          : 0,
        isHoldPOF:
          formData.productSelectionStep2?.addPOF?.valueObject?.holdPOF
            ?.value !== undefined
            ? formData.productSelectionStep2?.addPOF?.valueObject?.holdPOF.value
            : false,
        PSFOrderNumber:
          formData.productSelectionStep2?.addPOF?.isSearchPOF &&
          formData.productSelectionStep2?.addPOF?.valueObject?.OrderNumber !==
            undefined &&
          formData.productSelectionStep2?.addPOF?.valueObject?.OrderNumber !==
            null
            ? formData.productSelectionStep2?.addPOF?.valueObject?.OrderNumber
            : null,
      };
    }

    const selectedRxData = JSON.parse(
      localStorage.getItem("addNewPrescriptionData") || "{}"
    );

    //frameDetail
    const frameDetail = JSON.parse(
      localStorage.getItem("viewProductData") || "{}"
    );

    const productVariantId =
      frameDetail?.ProductVariantId || frameDetail?.FrameDetail?.VariantId;

    let masterProductIds: number[] = [];
    const keys = Object.keys(stepObject);
    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      masterProductIds = [
        ...masterProductIds,
        ...stepData.stepMasterProductIds,
      ];
    });

    const isSingleVisionBundle = isSingleVision(stepObject, stepOneData);
    const vooToolData = getVooToolData(isSingleVisionBundle);
    const {
      LeftEyeProgressive,
      RightEyeProgressive,
      LeftOCHt,
      RightOCHt,
      LeftPd,
      RightPd,
    } = vooToolData;

    const obj: any = {
      ParentOrderId: query.orderId,
      RxId: selectedRxData?.rxId,
      patientId: remakeExchangeData?.PatientId,
      createdByStoreId: storeid,
      createdForStoreId: storeid,
      OrderCategoryCode: _orderCategoryCode,
      remakeReasonId: formData.remakeExchangeTypeStep1?.remakeReason.value,
      // "remakeTypeId": formData.remakeExchangeTypeStep1?.remakeType.value,
      orders: [
        {
          OrderTypeId: query.OrderTypeId,
          OrderTypeCode: remakeExchangeData?.OrderTypeCode,
          prescription: {
            prescriptionId: selectedRxData?.rxId
              ? selectedRxData?.rxId
              : formData.selectPerceptions?.value
              ? formData.selectPerceptions?.valueObject?.Id
              : selectedPrescriptionId,

            rightSphere:
              addNewPrescriptionData?.RightEyeEntity?.Sphere === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Sphere,
            leftSphere:
              addNewPrescriptionData?.LeftEyeEntity?.Sphere === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Sphere,
            rightCylinder:
              addNewPrescriptionData?.RightEyeEntity?.Cylinder === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Cylinder,
            leftCylinder:
              addNewPrescriptionData?.LeftEyeEntity?.Cylinder === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Cylinder,
            rightAxis:
              addNewPrescriptionData?.RightEyeEntity?.Axis === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Axis,
            leftAxis:
              addNewPrescriptionData?.LeftEyeEntity?.Axis === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Axis,
            rightAdd:
              addNewPrescriptionData?.RightEyeEntity?.Add === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Add,
            leftAdd:
              addNewPrescriptionData?.LeftEyeEntity?.Add == undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Add,
            rightMonoPd:
              addNewPrescriptionData?.RightEyeEntity?.MonoPd === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.MonoPd,
            leftMonoPd:
              addNewPrescriptionData?.LeftEyeEntity?.MonoPd === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.MonoPd,
            rightPin:
              addNewPrescriptionData?.RightEyeEntity?.Pin == undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Pin,
            leftPin:
              addNewPrescriptionData?.LeftEyeEntity?.Pin === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Pin,
            rightPup:
              addNewPrescriptionData?.RightEyeEntity?.Pup === undefined
                ? 0
                : addNewPrescriptionData?.RightEyeEntity?.Pup,
            leftPup:
              addNewPrescriptionData?.LeftEyeEntity?.Pup === undefined
                ? 0
                : addNewPrescriptionData?.LeftEyeEntity?.Pup,
          },
          pof: _pofObj,
          lineItems:
            // [
            //   {
            //     masterProductId: _masterProductId,
            //     productVariantId: _productVariantId,
            //     Quantity: 1,
            //   },
            // ],
            getLineItems(_masterProductId, _productVariantId),
          cartPromotions: [0],
          loyaltyClubs: [0],
          LeftEyeProgressive,
          LeftOCHt,
          LeftPd,
          RightEyeProgressive,
          RightOCHt,
          RightPd,
          RxOverrideTypeId: selectedRxData?.rxOverrideTypeId,
          SelectedMasterProductIdsCsv: masterProductIds.join(","),
          SelectedLensSelectionBundleItemIdsCsv:
            getSelectedBundleItemIds(stepObject).join(","),
          SelectedProductVariantIdsCsv: productVariantId,
          ParentOrderId: query.orderId,
        },
      ],
      isPaymentSuccess: true,
      paidAmount: 0,
      paymentMethodNonce: "string",
      paymentTypeId: 0,
      isPreSale: true,
      paymentAddedAtStoreId: 0,
      surchargePercentage: 0,
      surchargeAmount: 0,
      cloverReferenceId: "string",
      isPurchaseOriginalFrame:
        formData.productSelectionStep2?.purchaseOriginalFrame?.value,
      isContinueWithOriginalFrame:
        formData.productSelectionStep2?.continueWithOriginalFrame?.value,
    };
    setMainObject(obj);
    associateAddToCart(obj)
      .then((res) => {
        setSelectedPatientToLocalStorage({} as any, {
          storeCartId: res?.data?.Result?.Id,
        });
        router.push(
          `/cart?patientId=${obj?.patientId}&cartId=${res?.data?.Result?.Id}&orderId=${query.orderId}`
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleAddPrescriptionSave = (data: any) => {
    if (userType === USER_TYPE.ASSOCIATE) {
      associateSavePrescription(data);
    } else if (userType === USER_TYPE.PATIENT) {
      patientSavePrescription(data);
    }
  };

  const getLensDetails = (data: any, prescriptionId: string) => {
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({ ...data, rxId: prescriptionId })
    );

    let variantNumber = undefined;
    if (formData.productSelectionStep2?.purchaseOriginalFrame?.value) {
      const _FR =
        formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
          (item: any) => item?.ProductTypeCode === "FR"
        );
      variantNumber = _FR[0]?.VariantNumber;
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame?.value ||
      formData.productSelectionStep2?.addPOF?.isSearchPOF ||
      formData.productSelectionStep2?.addPOF?.valueObject?.id !== undefined
    ) {
      const _FR = remakeExchangeData?.LineItem?.filter(
        (item: any) => item?.ProductTypeCode === "FR"
      );
      variantNumber = _FR[0]?.VariantNumber;
    } else {
      variantNumber =
        formData.productSelectionStep2?.barcode?.valueObject?.VariantNumber;
    }

    const _FR = remakeExchangeData?.LineItem?.filter(
      (item: any) => item?.ProductTypeCode === "FR"
    );
    (variantNumber ||
      (remakeExchangeData?.LineItem?.length > 0 && _FR?.length === 0)) &&
      getLensSelectionData(variantNumber || undefined)
        .then((res) => {
          setLensTypeSelectionData(res.data.Result.LensTypes);
          setAddNewPrescriptionData(data);
          handleShowPrescription();
        })
        .catch((err) => {});
  };

  const handleShowPrescription = () => {
    handleContinueWithoutPrescription();
  };

  const handleContinueWithoutPrescription = () => {
    //pof , ispurcharefrma, contunuewithframe - need to pass variant number
    let variantNumber = undefined;
    if (formData.productSelectionStep2?.purchaseOriginalFrame?.value) {
      const _FR =
        formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
          (item: any) => item?.ProductTypeCode === "FR"
        );
      variantNumber = _FR[0]?.VariantNumber;
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame?.value ||
      formData.productSelectionStep2?.addPOF?.isSearchPOF ||
      formData.productSelectionStep2?.addPOF?.valueObject?.id !== undefined
    ) {
      const _FR = remakeExchangeData?.LineItem?.filter(
        (item: any) => item?.ProductTypeCode === "FR"
      );
      variantNumber = _FR[0]?.VariantNumber;
    } else {
      variantNumber =
        formData.productSelectionStep2?.barcode?.valueObject?.VariantNumber;
    }

    const _FR = remakeExchangeData?.LineItem?.filter(
      (item: any) => item?.ProductTypeCode === "FR"
    );

    (variantNumber ||
      (remakeExchangeData?.LineItem?.length > 0 && _FR?.length === 0)) &&
      getLensSelectionData(variantNumber || undefined)
        .then((res) => {
          setLensTypeSelectionData(res.data.Result.LensTypes);
          setShowPrescriptionpage(true);
        })
        .catch((error) => {
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
  };

  function handleAddEyeglassRx(): void {
    getRxSelectConfig()
      .then((res) => {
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

  const handleAddPrescription = () => {
    setFormData((prev: any) => {
      return {
        ...prev,
        selectPerceptions: {
          value: false,
          error: false,
          errorMessage: "",
          valueObject: null,
        },
      };
    });
    // if (productData?.ProductType === productTypeCode.CONTACT)
    // handleAddContactRx();
    // else {
    handleAddEyeglassRx();
    // }
  };
  const togglePrescriptionPage = () => {
    setShowPrescriptionpage(!showPrescriptionPage);
  };

  // token
  const getPrice = async (payload: any, key = "") => {
    const capthcaToken = await fetchRecaptchaToken("Get_Price");
    getProductPrice(payload, capthcaToken)
      .then((res: any) => {
        const result = res.data.Result;
        setProductData((prevProductData: any) => ({
          ...prevProductData,
          FrameDetail: {
            ...prevProductData.FrameDetail,
            ProductName:
              formData.productSelectionStep2?.barcode?.valueObject?.ProductName,
            VariantNumber:
              formData.productSelectionStep2?.barcode?.valueObject
                ?.VariantNumber,
            ProductPrice: result[0].ListPrice,
          },
        }));

        switch (key) {
          case "searchProduct":
            setFrameSelectTableData([
              {
                ProductName:
                  formData.productSelectionStep2?.barcode?.valueObject
                    ?.ProductName,
                Price: result[0].Price,
                ListPrice: result[0].ListPrice,
              },
            ]);
            break;
          case "purchaseOriginalFrame":
            const _FR =
              formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
                (item: any) => item.ProductTypeCode === "FR"
              )[0];
            setFrameSelectTableData([
              {
                ProductName: _FR.ProductName,
                Price: result[0].Price,
                ListPrice: result[0].ListPrice,
              },
            ]);
            break;
          case "addPOFFalse":
            setPofGetPrice(result[0]);
            break;
          case "continueWithOriginalFramePOF":
            setPofGetPrice(result[0]);
            break;
          case "continueWithOriginalFramePSF":
            setPofGetPrice(result[0]);
            break;
          case "addPOFTrue":
            setPofGetPrice(result[0]);
            break;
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
    //select pof , add pof, ispurcharefrma, contunuewithframe - need to pass variant number

    if (
      formData.productSelectionStep2?.barcode?.valueObject?.Id ||
      formData.productSelectionStep2?.addPOF?.valueObject?.Id
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ProductVariantIds: [
          formData.productSelectionStep2?.barcode?.valueObject?.Id,
        ],
      };
      setVariantNumberId(
        formData.productSelectionStep2?.barcode?.valueObject?.VariantNumber
      );
      const productDetail = JSON.parse(
        localStorage.getItem("viewProductData") || "{}"
      );
      localStorage.setItem(
        "viewProductData",
        JSON.stringify({
          ...productDetail,
          FrameDetail: {
            ...productDetail?.FrameDetail,
            VariantId: formData.productSelectionStep2?.barcode?.valueObject?.Id,
            VariantNumber:
              formData.productSelectionStep2?.barcode?.valueObject
                ?.VariantNumber,
          },
        })
      );

      getPrice(payload, "searchProduct");
    }
  }, [formData.productSelectionStep2?.barcode?.valueObject?.MasterProductId]);

  useEffect(() => {
    if (
      formData.productSelectionStep2?.addPOF?.valueObject?.Id !== undefined &&
      formData.productSelectionStep2?.addPOF?.isSearchPOF &&
      formData.productSelectionStep2?.continueWithOriginalFrame.value ===
        false &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.value === false
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [RemakeExchangeConstants.ItemNumberPSF],
      };
      setVariantNumberId(
        formData.productSelectionStep2?.addPOF?.valueObject?.VariantNumber
      );
      removeVariantIdAndNumberFromViewProductData();
      getPrice(payload, "addPOFTrue");
    } else if (
      formData.productSelectionStep2?.addPOF?.valueObject?.frameName?.value !==
        undefined &&
      formData.productSelectionStep2?.addPOF?.isSearchPOF === false &&
      formData.productSelectionStep2?.continueWithOriginalFrame.value ===
        false &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.value === false
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [RemakeExchangeConstants.ItemNumberPOF],
      };
      removeVariantIdAndNumberFromViewProductData();
      getPrice(payload, "addPOFFalse");
    }
  }, [formData.productSelectionStep2?.addPOF?.valueObject]);

  useEffect(() => {
    let isFR = false;
    const _lineItem =
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
        (item: any) => item.ProductTypeCode === "FR"
      );
    if (_lineItem?.length > 0) {
      if (_lineItem[0].ProductTypeCode === "FR") {
        isFR = true;
      } else {
        isFR = false;
      }
    }

    if (
      formData.productSelectionStep2?.purchaseOriginalFrame.value &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject !==
        undefined &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject
        ?.pof === null &&
      isFR
    ) {
      let _FR =
        formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
          (item: any) => item.ProductTypeCode === "FR"
        )[0];
      if (_FR?.ProductVariantId !== undefined) {
        const payload = {
          StoreId: Number(query?.StoreId),
          ProductVariantIds: [_FR?.ProductVariantId],
        };
        setVariantNumberId(_FR?.VariantNumber);
        const productDetail = JSON.parse(
          localStorage.getItem("viewProductData") || "{}"
        );
        localStorage.setItem(
          "viewProductData",
          JSON.stringify({
            ...productDetail,
            FrameDetail: {
              ...productDetail?.FrameDetail,
              VariantId: _FR?.ProductVariantId,
              VariantNumber: _FR?.VariantNumber,
            },
          })
        );
        getPrice(payload, "purchaseOriginalFrame");
      }
    }
  }, [formData.productSelectionStep2?.purchaseOriginalFrame]);
  useEffect(() => {
    if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value &&
      remakeExchangeData !== undefined &&
      remakeExchangeData?.pof === null
    ) {
      let _FR = remakeExchangeData?.LineItem?.filter(
        (item: any) => item?.ProductTypeCode === "FR"
      )[0];

      const payload = {
        StoreId: Number(query?.StoreId),
        ProductVariantIds: [_FR?.ProductVariantId],
      };
      setVariantNumberId(_FR?.VariantNumber);
      const productDetail = JSON.parse(
        localStorage.getItem("viewProductData") || "{}"
      );
      localStorage.setItem(
        "viewProductData",
        JSON.stringify({
          ...productDetail,
          FrameDetail: {
            ...productDetail?.FrameDetail,
            VariantId: _FR?.ProductVariantId,
            VariantNumber: _FR?.VariantNumber,
          },
        })
      );
      getPrice(payload, "continueWithOriginalFramePSF");
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value &&
      remakeExchangeData !== undefined &&
      remakeExchangeData?.pof !== null &&
      remakeExchangeData?.ProductVariantId > 0
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [RemakeExchangeConstants.ItemNumberPSF],
      };
      removeVariantIdAndNumberFromViewProductData();
      getPrice(payload, "continueWithOriginalFramePSF");
    } else if (query?.StoreId !== undefined && query?.StoreId !== null) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [RemakeExchangeConstants.ItemNumberPOF],
      };
      removeVariantIdAndNumberFromViewProductData();
      getPrice(payload, "continueWithOriginalFramePOF");
    }
  }, [
    formData.productSelectionStep2?.continueWithOriginalFrame?.value,
    remakeExchangeData,
  ]);

  const getProduct = (variantNumber: string) => {
    variantNumber &&
      getProductDetail(
        variantNumber,
        query?.StoreId ? query?.StoreId.toString() : storeid?.toString() || ""
      )
        .then((res) => {
          setSearchProduct(res?.data?.Result?.FrameDetail);
          setProductData((prevProductData: any) => ({
            ...prevProductData,
            FrameDetail: {
              ...prevProductData.FrameDetail,
              Images: res?.data?.Result?.FrameDetail.Images,
            },
          }));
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
    if (query.orderId !== undefined && remakeExchangeData) {
      let _FR = remakeExchangeData.LineItem?.filter(
        (item: any) => item.ProductTypeCode === "FR"
      )[0];
      getProduct(_FR?.VariantNumber);
    }
  }, [
    remakeExchangeData,
    formData.productSelectionStep2?.continueWithOriginalFrame.value,
  ]);

  useEffect(() => {
    if (variantNumberId) {
      getProduct(variantNumberId);
    }
  }, [variantNumberId]);

  const setSelectedPatientToLocalStorage = (
    patient: any | {},
    valuesToModify?: Record<string, any>
  ) => {
    const updatedPatient = { ...patient, ...valuesToModify };

    localStorage.setItem(
      "CurrentSelectedPatient",
      JSON.stringify(updatedPatient)
    );
  };

  useNonInitialEffect(() => {
    const exchangeData = {
      formdata: formData,
      mainObject: mainObject,
      orderDetailsApiData: remakeExchangeData,
      addToCartFlag: true,
    };
    dispatch(ADD_EXCHANGE_MENU(exchangeData));
  }, [formData, mainObject, remakeExchangeData]);

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());
  const formStepHeading = [
    "Remake/Exchange On Order Type : Spectacle",
    "Frame",
    "Select Prescription",
  ];
  const router = useRouter();
  const query = router?.query;

  const isStepOptional = (step: number) => {
    return step === 1;
  };
  useEffect(() => {
    if (query.orderId !== undefined) {
      setIsloadingRemakeExchangeData(true);
      getRemakeExchangeApi(query?.orderId?.toString())
        .then((res) => {
          const result = res.data.Result;
          setRemakeExchangeData(result);
          setIsloadingRemakeExchangeData(false);
          const { LeftSegHt, LeftMonoPd, RightMonoPd, RightSegHt } = result;
          //INFO: recover data for SP order
          const vooToolData: VooToolDataDTO = {
            leftOcHt: null,
            rightOcHt: null,
            leftPd: LeftMonoPd,
            rightPd: RightMonoPd,
            leftSegHt: LeftSegHt,
            rightSegHt: RightSegHt,
          };
          const frameItem = result?.LineItem?.find(
            (item: { ProductTypeCode: string }) =>
              item?.ProductTypeCode === productTypeCode.FRAME
          );
          recoverSpOrderDataFromRemakeExchange(
            vooToolData,
            result?.OrderId,
            frameItem
          );
        })
        .catch((error) => {
          setIsloadingRemakeExchangeData(false);
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [query]);

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const storeSearchProductInLocalStorage = () => {
    if (searchProduct) {
      localStorage.setItem(
        "viewProductData",
        JSON.stringify({
          Color: searchProduct?.Color,
          ListPrice: searchProduct?.ListPrice,
          Price: searchProduct?.Price,
          ProductName: searchProduct?.ProductName,
          ProductType: "FR",
          MasterProductId: searchProduct?.MasterProductId,
          FrameDetail: {
            VariantId: searchProduct?.VariantId,
            VariantNumber: searchProduct?.VariantNumber,
          },
        })
      );
    }
  };

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    } else {
      if (
        formData?.productSelectionStep2?.searchProduct?.value ||
        formData?.productSelectionStep2?.purchaseOriginalFrame
      ) {
        storeSearchProductInLocalStorage();
      }
      handleContinueWithoutPrescription();
    }
  };

  const handleBack = () => {
    setIsContinueWithOriginalFrame(false);
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const QontoConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
      top: 10,
      left: "calc(-50% + 16px)",
      right: "calc(50% + 16px)",
    },
    [`&.${stepConnectorClasses.active}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: "var(--primary-color)",
      },
    },
    [`&.${stepConnectorClasses.completed}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: "var(--primary-color)",
      },
    },
    [`& .${stepConnectorClasses.line}`]: {
      borderColor:
        theme.palette.mode === "dark" ? theme.palette.grey[800] : "#eaeaf0",
      borderTopWidth: 3,
      borderRadius: 1,
    },
  }));
  const QontoStepIconRoot = styled("div")<{ ownerState: { active?: boolean } }>(
    ({ theme, ownerState }) => ({
      color:
        theme.palette.mode === "dark" ? theme.palette.grey[700] : "#eaeaf0",
      display: "flex",
      height: 22,
      alignItems: "center",
      ...(ownerState.active && {
        color: "var(--primary-color)",
      }),
      "& .QontoStepIcon-completedIcon": {
        color: "var(--primary-color)",
        zIndex: 1,
        fontSize: "13px !important",
      },
      "& .QontoStepIcon-circle": {
        width: 8,
        height: 8,
        borderRadius: "50%",
        backgroundColor: "currentColor",
      },
    })
  );
  function QontoStepIcon(props: StepIconProps) {
    const { active, completed, className } = props;

    return (
      <QontoStepIconRoot ownerState={{ active }} className={className}>
        {completed ? (
          <AdjustIcon className="QontoStepIcon-completedIcon" />
        ) : (
          <div className="QontoStepIcon-circle" />
        )}
      </QontoStepIconRoot>
    );
  }
  let _nextbtn = false;

  switch (query.menuType) {
    case MENU_TYPE.REMAKE_EXCHANGE:
      if (
        activeStep === 0 &&
        formData.remakeExchangeTypeStep1?.remakeReason.value !== "0" &&
        formData.remakeExchangeTypeStep1?.remakeReason.value !== undefined &&
        formData.remakeExchangeTypeStep1?.remakeType.value !== "0" &&
        formData.remakeExchangeTypeStep1?.remakeType.value !== undefined
      ) {
        _nextbtn = true;
      } else if (
        activeStep === 1 &&
        ((formData.productSelectionStep2?.barcode.value !== null &&
          formData.productSelectionStep2?.barcode.value !== undefined) ||
          (formData.productSelectionStep2?.purchaseOriginalFrame.value !==
            false &&
            formData.productSelectionStep2?.purchaseOriginalFrame.value !==
              undefined))
      ) {
        _nextbtn = true;
      } else if (
        activeStep === 2 &&
        formData.selectPerceptions?.value !== null &&
        formData.selectPerceptions?.value !== undefined &&
        formData.selectPerceptions?.valueObject !== null &&
        formData.selectPerceptions?.valueObject !== undefined
      ) {
        _nextbtn = true;
      }
      break;
    default:
      break;
  }

  return (
    <div className={style.storeTabContainer}>
      <PrimaryModal
        modalOpen={showAddPrescriptionModal}
        modalInner={
          <AddNewRxPrescriptionModal
            showDescription={true}
            showDropdown={false}
            uploadImage={true}
            viewMode={false}
            headingTitle="Add Spectacle Prescription"
            prescriptionType="eyeglass"
            setModalOpen={setShowAddPrescriptionModal}
            prescriptionHeaders={addPrescriptionHeaders}
            type="patientEyeglass"
            addPrescription={handleAddPrescriptionSave}
            storeId={storeid as string}
            patientId={remakeExchangeData?.PatientId}
            userType={USER_TYPE.ASSOCIATE}
          />
        }
        cstmStyle={"patientAddNewPrescriptionModal"}
      />
      {showPrescriptionPage && (
        <Prescription
          toggle={togglePrescriptionPage}
          isVisible={showPrescriptionPage}
          handleSubmit={addToCartHandler}
          data={lensTypeSelectionData}
          productData={productData}
          setUserLensMaterialSelection={setUserLensMaterialSelection}
          selectedPrescriptionId={formData?.selectPerceptions?.valueObject?.Id?.toString()}
          isPofEdit={isPofEdit}
          isPsfEdit={isPsfEdit}
          isContinueWithOriginalFrame={isContinueWithOriginalFrame}
          displaySnackbar={showSnackBar}
        />
      )}
      <Box sx={{ width: "100%" }} className={style.tabBar}>
        <Box className={style.storeContainer}>
          <Box sx={{ width: "100%" }}>
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              connector={<QontoConnector />}
            >
              {query.menuType === MENU_TYPE.REMAKE_EXCHANGE
                ? steps.map((label, index) => {
                    const stepProps: { completed?: boolean } = {};
                    const labelProps: {
                      optional?: React.ReactNode;
                    } = {};

                    if (isStepSkipped(index)) {
                      stepProps.completed = false;
                    }

                    return (
                      <Step key={label} {...stepProps}>
                        <StepLabel
                          {...labelProps}
                          StepIconComponent={QontoStepIcon}
                        >
                          {label}
                        </StepLabel>
                      </Step>
                    );
                  })
                : null}
            </Stepper>
            <Box className={style.storeHeader}>
              <Box className={style.headerLeft}>
                <Typography className="iris_table_heading">
                  {query.menuType === MENU_TYPE.REMAKE_EXCHANGE
                    ? "Product Orders"
                    : null}
                </Typography>
              </Box>

              <Box className={style.subBox1}>
                <Box className={style.headerLeft}>
                  <Typography className="iris_table_heading">
                    {query.menuType === MENU_TYPE.REMAKE_EXCHANGE
                      ? formStepHeading[activeStep]
                      : null}
                  </Typography>
                  {activeStep === steps.length - 1 &&
                    query.PrescriptionId &&
                    (query.menuType === MENU_TYPE.REMAKE_EXCHANGE ? (
                      <Button
                        className={style.secondaryBtn}
                        onClick={() => {
                          localStorage.setItem(
                            "addNewPrescriptionData",
                            JSON.stringify({
                              rxId: query?.PrescriptionId,
                            })
                          );
                          handleNext();
                        }}
                      >
                        Continue with Original Rx
                      </Button>
                    ) : null)}
                </Box>
                <Box className={style.subBox2}>
                  <Box
                    className={style.formContainer}
                    component="form"
                    noValidate
                    data-testid="claim-payments-add-check-or-payment-info-form"
                  >
                    <Box className={style.formGroup}>
                      <Grid container spacing={"20px"}>
                        {activeStep === 0 ? (
                          query.menuType === MENU_TYPE.REMAKE_EXCHANGE ? (
                            <RemakeExchangeStep1
                              formData={formData}
                              setFormData={setFormData}
                            />
                          ) : null
                        ) : null}

                        {/* TODO: IR24-3344, IR24-3275 */}
                        {activeStep === 1 ? (
                          query.menuType === MENU_TYPE.REMAKE_EXCHANGE ? (
                            <ProductSelectionStep2
                              formData={formData}
                              setFormData={setFormData}
                              handleNext={handleNext}
                              frameSelectTableData={frameSelectTableData}
                              remakeExchangeData={remakeExchangeData}
                              setIsPofEdit={setIsPofEdit}
                              setIsPsfEdit={setIsPsfEdit}
                              setIsContinueWithOriginalFrame={
                                setIsContinueWithOriginalFrame
                              }
                            />
                          ) : null
                        ) : null}
                        {activeStep === 2 ? (
                          query.menuType === MENU_TYPE.REMAKE_EXCHANGE ? (
                            <>
                              <Grid item xs={12} md={12}>
                                <SelectPerceptions
                                  formData={formData}
                                  setFormData={setFormData}
                                  handleNext={handleNext}
                                />
                              </Grid>
                            </>
                          ) : null
                        ) : null}
                      </Grid>
                    </Box>
                  </Box>
                </Box>

                <React.Fragment>
                  <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                    {query.menuType === MENU_TYPE.REMAKE_EXCHANGE &&
                    activeStep !== 0 ? (
                      <Button
                        color="inherit"
                        className={style.secondaryBtn}
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        sx={{ mr: 1 }}
                      >
                        Back
                      </Button>
                    ) : null}
                    {query.menuType === MENU_TYPE.REMAKE_EXCHANGE &&
                    activeStep === 0 ? (
                      <Button
                        color="inherit"
                        className={style.secondaryBtn}
                        onClick={() => {
                          router.push(
                            "/patient/" + query.patientId + "?tab_index=5"
                          );
                        }}
                        sx={{ mr: 1 }}
                      >
                        Back
                      </Button>
                    ) : null}
                    {activeStep === steps.length - 1 ? (
                      query.menuType === MENU_TYPE.REMAKE_EXCHANGE ? (
                        <Button
                          className={style.addBtn}
                          onClick={handleAddPrescription}
                        >
                          Add New Prescription
                        </Button>
                      ) : null
                    ) : (
                      ""
                    )}

                    <Box sx={{ flex: "1 1 auto" }} />

                    {_nextbtn && isloadingRemakeExchangeData === false ? (
                      <Button onClick={handleNext} className={style.addBtn}>
                        {activeStep === steps.length - 1 ? "Continue" : "Next"}
                      </Button>
                    ) : null}
                  </Box>
                </React.Fragment>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
};

export default RemakeExchange;
