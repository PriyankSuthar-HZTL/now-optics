import React, { useState, useEffect } from "react";
import style from "./WarrantyOrder.module.scss";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import { styled } from "@mui/material/styles";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { StepIconProps } from "@mui/material/StepIcon";
import AdjustIcon from "@mui/icons-material/Adjust";
import {
  Box,
  Button,
  Grid,
  Typography,
  AlertColor,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { MENU_TYPE, WarrantyConstants } from "@/constants/warranty.constants";
import SelectPerceptions from "../exchangeMenu/remakeExchange/SelectPerceptions";
import WarrantyOrderStep2 from "./WarrantyOrderStep2";
import { useRouter } from "next/router";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { WARRANTY_MENU } from "@root/host/src/store/reducer/warrantyMenuReducer";
import {
  FrameTableDTO,
  SelectOption,
  WarrantyState,
  warrantyOrderDTO,
} from "@/types/warrantyOrder.types";
import {
  getAvailableWarrantyByOrderId,
  getCurrentStoreStockQuantity,
  getLensSelectionData,
  getOrderDetails,
  getProductDetail,
  getProductPrice,
} from "@/service/warranty.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { prescriptionProps } from "@/types/Patient.types";
import AddNewRxPrescriptionModal from "@/components/patientRx/addNewRxPrescriptionModal/AddNewRxPrescriptionModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import { USER_TYPE } from "../../../../../../host/src/constants/common.constants";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import { getPatientEyeGlassHeaders } from "@/utils/getRxHeaders";
import {
  addMyAccountPrescription,
  getRxSelectConfig,
} from "@/service/myAccountProfile.service";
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
import { addPatientPrescription } from "@/service/rx.servics";
import { AddPrescriptionDTO } from "@/types/MyAccount.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { Permission } from "@/constants/patient-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { VooToolDataDTO } from "@/types/common.types";
import { recoverSpOrderDataFromRemakeExchange } from "@root/order/src/utils/common.utils";
import { productTypeCode } from "@root/host/src/constants/order-common.constant";

const steps = ["Warranty", "Product Selection", "Prescription"];
type Props = {};

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const Prescription = dynamic(() => import("order/Prescription"), {
  ssr: false,
}) as React.FunctionComponent<prescriptionProps>;

const WarrantyOrder = (props: Props) => {
  const dispatch = useAppDispatch();
  const stepObject = useAppSelector(
    (state: any) => state?.lensSelection?.stepObject
  );
  useEffect(() => {}, [stepObject]);
  const [showAddPrescriptionModal, setShowAddPrescriptionModal] =
    useState<boolean>(false);
  const [userLensMaterialSelection, setUserLensMaterialSelection] =
    useState<any>();
  const [addPrescriptionHeaders, setAddPrescriptionHeaders] =
    React.useState<any>([]);
  const [lensTypeSelectionData, setLensTypeSelectionData] = useState<
    any[] | []
  >([]);
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<
    number | undefined
  >();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [userType, setUserType] = useState<string | undefined>();
  const [showPrescriptionPage, setShowPrescriptionpage] =
    useState<boolean>(false);
  const [storeId, setStoreId] = useState<number | null | string>(null);
  const [variantNumberId, setVariantNumberId] = useState<string>("");
  const [productId, setProductId] = useState<string>("");
  const [currentStockQuantity, setCurrentStockQuantity] = useState<number>(0);
  const [dcStockQuantity, setDcStockQuantity] = useState<number>(0);
  const [productData, setProductData] = useState<any | null>({
    FrameDetail: {
      ProductName: "",
      ProductPrice: null,
      VariantNumber: "",
      Images: [],
    },
  });
  const [isPofEdit, setIsPofEdit] = useState<boolean>(false);
  const [isPsfEdit, setIsPsfEdit] = useState<boolean>(false);
  const [isContinueWithOriginalFrame, setIsContinueWithOriginalFrame] =
    useState<boolean>(false);

  const order = [
    "FrameOnlyWarranty",
    "LensOnlyWarranty",
    "FrameAndLensWarranty",
  ];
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
  const patientSavePrescription = (payload: AddPrescriptionDTO) => {
    addMyAccountPrescription(payload)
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

  const getLineItems = (
    _masterProductId: any,
    _productVariantId: any,
    key: any
  ) => {
    const keys = Object.keys(stepObject);
    let masterProductIds: number[] = [];
    if (key == 1) {
      const lineItemsArray: {
        masterProductId: number;
        productVariantId: number | null;
        quantity: number;
      }[] = [
        {
          masterProductId: _masterProductId,
          productVariantId: _productVariantId,
          quantity: 1,
        },
      ];
      return lineItemsArray;
    }
    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      masterProductIds = [
        ...masterProductIds,
        ...stepData.stepMasterProductIds,
      ];
    });
    const lineItemsArray: {
      masterProductId: number;
      productVariantId: number | null;
      quantity: number;
    }[] =
      _productVariantId || _masterProductId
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

  const [isLoadingWarrantyData, setIsLoadingWarrantyData] =
    useState<boolean>(false);
  const [frameSelectTableData, setFrameSelectTableData] = useState<
    FrameTableDTO[]
  >([]);
  const [orderDetailsData, setOrderDetailsData] = useState<any>();
  const [pofGetPrice, setPofGetPrice] = useState<any>({});
  const [addNewPrescriptionData, setAddNewPrescriptionData] = useState<any>({});
  const [availableWarranty, setAvailableWarranty] = useState([]);
  const { showSnackBar } = useSnackBar();
  const [warranty, setWarranty] = useState<WarrantyState>({
    frameWarrantyClick: false,
    lensWarrantyClick: false,
    frameAndLensWarrantyClick: false,
    id: 0,
    code: "",
  });
  const [formData, setFormData] = useState<warrantyOrderDTO>({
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
        value: true,
        error: false,
        errorMessage: "",
      },
      continueWithOriginalFrame: {
        value: false,
        error: false,
        errorMessage: "",
      },
      selectedOptions: {
        value: true,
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
      warrantyDetails: {
        id: 0,
        code: "",
        description: "",
        frameWarrantyClick: false,
        lensWarrantyClick: false,
        frameAndLensWarrantyClick: false,
      },
      continueWithOriginalPackage: {
        value: false,
        error: false,
        errorMessage: "",
      },
    },
    selectPerceptions: {
      value: null,
      error: false,
      errorMessage: "",
      valueObject: null,
    },
  });

  const handleLensSelectionCheckboxChange = (
    value: string | number | boolean,
    key: string = ""
  ) => {
    if (key === "continueOriginalLens") {
      setFormData((prev: any) => {
        return {
          ...prev,
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            continueWithOriginalPackage: {
              value:
                !prev.productSelectionStep2.continueWithOriginalPackage.value,
              error: false,
              errorMessage: "",
            },
          },
        };
      });
    }
  };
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
          isHoldPOF: true,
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

  const addToCartHandler = async (key?: number) => {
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
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.map(
        (item: any) => item.ProductTypeCode === "FR"
      ).length > 0 &&
      formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
        (item: any) => item.ProductTypeCode === "FR"
      )[0]
    ) {
      let _FR =
        formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
          (item: any) => item.ProductTypeCode === "FR"
        )[0];
      _productVariantId = _FR?.ProductVariantId;
      _masterProductId = _FR?.MasterProductId;
    } else if (
      formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
      pofGetPrice.MasterProductId !== undefined
    ) {
      // _productVariantId = pofGetPrice.ProductVariantId;
      // _masterProductId = pofGetPrice.MasterProductId;
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value === true
    ) {
      _productVariantId = pofGetPrice.ProductVariantId;
      _masterProductId = pofGetPrice.MasterProductId;
    }

    let _orderCategoryCode = "W";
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
        ProductName:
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

    const obj: any = {
      RxId: selectedRxData?.rxId,
      patientId: orderDetailsData?.PatientId,
      createdByStoreId: storeId,
      createdForStoreId: storeId,
      OrderCategoryCode: _orderCategoryCode,
      WarrantyTypeId: formData?.productSelectionStep2?.warrantyDetails.id,

      Orders: [
        {
          RxOverrideTypeId: selectedRxData?.rxOverrideTypeId,
          ParentOrderId: query.orderId,
          OrderTypeCode: orderDetailsData?.OrderTypeCode,
          prescription: {
            prescriptionId: formData.selectPerceptions?.value
              ? formData.selectPerceptions?.valueObject?.Id
              : selectedPrescriptionId,

            rightSphere:
              addNewPrescriptionData?.RightEyeEntity?.Sphere == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Sphere,
            leftSphere:
              addNewPrescriptionData?.LeftEyeEntity?.Sphere == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Sphere,
            rightCylinder:
              addNewPrescriptionData?.RightEyeEntity?.Cylinder == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Cylinder,
            leftCylinder:
              addNewPrescriptionData?.LeftEyeEntity?.Cylinder == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Cylinder,
            rightAxis:
              addNewPrescriptionData?.RightEyeEntity?.Axis == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Axis,
            leftAxis:
              addNewPrescriptionData?.LeftEyeEntity?.Axis == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Axis,
            rightAdd:
              addNewPrescriptionData?.RightEyeEntity?.Add == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Add,
            leftAdd:
              addNewPrescriptionData?.LeftEyeEntity?.Add == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Add,
            rightMonoPd:
              addNewPrescriptionData?.RightEyeEntity?.MonoPd == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.MonoPd,
            leftMonoPd:
              addNewPrescriptionData?.LeftEyeEntity?.MonoPd == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.MonoPd,
            rightPin:
              addNewPrescriptionData?.RightEyeEntity?.Pin == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Pin,
            leftPin:
              addNewPrescriptionData?.LeftEyeEntity?.Pin == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Pin,
            rightPup:
              addNewPrescriptionData?.RightEyeEntity?.Pup == undefined
                ? 0
                : addNewPrescriptionData.RightEyeEntity.Pup,
            leftPup:
              addNewPrescriptionData?.LeftEyeEntity?.Pup == undefined
                ? 0
                : addNewPrescriptionData.LeftEyeEntity.Pup,
          },
          POF: _pofObj,
          lineItems: getLineItems(_masterProductId, _productVariantId, key),
          cartPromotions: [0],
          loyaltyClubs: [0],
          LeftEyeProgressive: localStorage.getItem("left_eye_progressive"),
          LeftOCHt: localStorage.getItem("left_oc_ht"),
          LeftPd: localStorage.getItem("left_pd"),
          RightEyeProgressive: localStorage.getItem("right_eye_progressive"),
          RightOCHt: localStorage.getItem("right_oc_ht"),
          RightPd: localStorage.getItem("right_pd"),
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
      isStoreStock: formData.productSelectionStep2?.selectedOptions.value,
    };
    setMainObject(obj);
    associateAddToCart(obj)
      .then((res) => {
        setSelectedPatientToLocalStorage({} as any, {
          storeCartId: res?.data?.Result?.Id,
        });
        router.push(
          `/cart?patientId=${obj?.patientId}&cartId=${res?.data?.Result?.Id}`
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
      formData.productSelectionStep2?.continueWithOriginalFrame ||
      formData.productSelectionStep2?.addPOF?.valueObject !== null
    ) {
      variantNumber = productData?.FrameDetail?.VariantNumber;
    } else if (formData.productSelectionStep2?.addPOF?.isSearchPOF) {
      variantNumber =
        formData.productSelectionStep2?.addPOF?.valueObject?.ProductVariantId;
    } else {
      variantNumber =
        formData.productSelectionStep2?.barcode?.valueObject?.VariantNumber;
    }

    (variantNumber || productData?.FrameDetail?.ProductType === "POF") &&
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
    let variantNumber = undefined;
    if (formData.productSelectionStep2?.purchaseOriginalFrame?.value) {
      const _FR =
        formData.productSelectionStep2?.purchaseOriginalFrame?.valueObject?.LineItem?.filter(
          (item: any) => item?.ProductTypeCode === "FR"
        );
      variantNumber = _FR[0]?.VariantNumber;
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame ||
      formData.productSelectionStep2?.addPOF?.valueObject !== null
    ) {
      variantNumber = productData?.FrameDetail?.VariantNumber;
    } else if (formData.productSelectionStep2?.addPOF?.isSearchPOF) {
      variantNumber =
        formData.productSelectionStep2?.addPOF?.valueObject?.ProductVariantId;
    } else {
      variantNumber =
        formData.productSelectionStep2?.barcode?.valueObject?.VariantNumber;
    }

    (variantNumber || productData?.FrameDetail?.ProductType === "POF") &&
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

  const getPrice = async (payload: any, key = "") => {
    const captchaToken = await fetchRecaptchaToken("warranty_order");
    getProductPrice(payload, captchaToken)
      .then((res: any) => {
        const result = res.data.Result;
        if (formData.productSelectionStep2?.barcode?.value) {
          setProductData((prevProductData: any) => ({
            ...prevProductData,
            FrameDetail: {
              ...prevProductData.FrameDetail,
              ProductName:
                formData.productSelectionStep2?.barcode?.valueObject
                  ?.ProductName,
              VariantNumber:
                formData.productSelectionStep2?.barcode?.valueObject
                  ?.VariantNumber,
              ProductPrice: result[0].ListPrice,
              ProductType: result[0]?.ProductType,
            },
          }));
        } else {
          setProductData((prevProductData: any) => ({
            ...prevProductData,
            FrameDetail: {
              ...prevProductData.FrameDetail,
              ProductType: result[0]?.ProductType,
            },
          }));
        }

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
    if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value &&
      orderDetailsData !== undefined &&
      orderDetailsData?.pof === null
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ProductVariantIds: [productData?.FrameDetail?.VariantId],
      };

      getPrice(payload, "continueWithOriginalFramePSF");
    } else if (
      formData.productSelectionStep2?.continueWithOriginalFrame.value &&
      orderDetailsData !== undefined &&
      orderDetailsData?.pof !== null &&
      orderDetailsData?.ProductVariantId > 0
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [WarrantyConstants.ItemNumberPSF],
      };
      getPrice(payload, "continueWithOriginalFramePSF");
    } else if (query?.StoreId !== undefined && query?.StoreId !== null) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [WarrantyConstants.ItemNumberPOF],
      };
      getPrice(payload, "continueWithOriginalFramePOF");
    }
  }, [formData.productSelectionStep2?.continueWithOriginalFrame?.value]);

  useEffect(() => {
    if (
      formData.productSelectionStep2?.addPOF?.valueObject?.Id !== undefined &&
      formData.productSelectionStep2?.addPOF?.isSearchPOF
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [WarrantyConstants.ItemNumberPSF],
      };
      setVariantNumberId(
        formData.productSelectionStep2?.addPOF?.valueObject?.VariantNumber
      );
      setProductId(
        formData.productSelectionStep2?.addPOF?.valueObject?.VariantNumber
      );
      getPrice(payload, "addPOFTrue");
    } else if (
      formData.productSelectionStep2?.addPOF?.valueObject?.frameName?.value !==
        undefined &&
      formData.productSelectionStep2?.addPOF?.isSearchPOF === false
    ) {
      const payload = {
        StoreId: Number(query?.StoreId),
        ItemNumbers: [WarrantyConstants.ItemNumberPOF],
      };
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
        setProductId(_FR?.ProductVariantId);
        getPrice(payload, "purchaseOriginalFrame");
      }
    }
  }, [formData.productSelectionStep2?.purchaseOriginalFrame]);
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
      setProductId(formData.productSelectionStep2?.barcode?.valueObject?.Id);
      getPrice(payload, "searchProduct");
    }
  }, [formData.productSelectionStep2?.barcode?.valueObject?.MasterProductId]);
  // useEffect(() => {
  //     let _mainObject = { ...mainObject };
  //     _mainObject.Id = 0;
  //     _mainObject.paidAmount = 0;
  //     setMainObject(_mainObject);
  // }, [formData]);

  useNonInitialEffect(() => {
    const warrantyData = {
      formdata: formData,
      mainObject: mainObject,
      orderDetailsApiData: orderDetailsData,
      addToCartFlag: true,
    };
    dispatch(WARRANTY_MENU(warrantyData));
  }, [formData, mainObject, orderDetailsData]);
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());

  const formStepHeading = [
    "Order Sub-Category",
    formData.productSelectionStep2?.warrantyDetails?.frameWarrantyClick
      ? "Frame"
      : formData.productSelectionStep2?.warrantyDetails?.lensWarrantyClick
      ? "Lens"
      : "Frame & Lens",
    "Select Prescription",
  ];

  const continueWithOrignalFrame = () => {
    if (
      orderDetailsData?.pof == null ||
      orderDetailsData?.pof?.ProductVariantId > 0
    ) {
      setIsPsfEdit(true);
    } else if (orderDetailsData?.pof != null) {
      setIsPofEdit(true);
    } else {
      if (
        orderDetailsData?.pof &&
        orderDetailsData?.pof?.ProductVariantId === null
      ) {
        setIsPofEdit(true);
      }
      if (
        orderDetailsData?.pof &&
        orderDetailsData?.pof?.ProductVariantId !== null
      ) {
        setIsPsfEdit(true);
      }
    }
    setFormData((prev: any) => {
      return {
        ...prev,
        productSelectionStep2: {
          ...prev.productSelectionStep2,
          barcode: {
            value: null,
            error: false,
            errorMessage: "",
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
            value: true,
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
      };
    });
    handleNext();
  };
  const handleClick = (data: SelectOption) => {
    if (data.Code == "FrameOnlyWarranty") {
      setFormData((prev: any) => {
        return {
          ...prev,
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            warrantyDetails: {
              id: data.Id,
              code: data.Code,
              description: data.Description,
              frameWarrantyClick: true,
              lensWarrantyClick: false,
              frameAndLensWarrantyClick: false,
            },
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
              value: true,
              error: false,
              errorMessage: "",
            },
            continueWithOriginalFrame: {
              value: false,
              error: false,
              errorMessage: "",
            },
            selectedOptions: {
              value: true,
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

            continueWithOriginalPackage: {
              value: false,
              error: false,
              errorMessage: "",
            },
          },

          selectPerceptions: {
            value: null,
            error: false,
            errorMessage: "",
            valueObject: null,
          },
        };
      });
    }
    if (data.Code == "LensOnlyWarranty") {
      setIsContinueWithOriginalFrame(true);
      setFormData((prev: any) => {
        return {
          ...prev,
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            warrantyDetails: {
              id: data.Id,
              code: data.Code,
              description: data.Description,
              frameWarrantyClick: false,
              lensWarrantyClick: true,
              frameAndLensWarrantyClick: false,
            },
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
            selectedOptions: {
              value: true,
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

            continueWithOriginalPackage: {
              value: false,
              error: false,
              errorMessage: "",
            },
          },

          selectPerceptions: {
            value: null,
            error: false,
            errorMessage: "",
            valueObject: null,
          },
        };
      });
      handleNext();
      continueWithOrignalFrame();
    }
    if (data.Code == "FrameAndLensWarranty") {
      setFormData((prev: any) => {
        return {
          ...prev,
          productSelectionStep2: {
            ...prev.productSelectionStep2,
            warrantyDetails: {
              id: data.Id,
              code: data.Code,
              description: data.Description,
              frameWarrantyClick: false,
              lensWarrantyClick: false,
              frameAndLensWarrantyClick: true,
            },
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
            selectedOptions: {
              value: true,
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

            continueWithOriginalPackage: {
              value: false,
              error: false,
              errorMessage: "",
            },
          },

          selectPerceptions: {
            value: null,
            error: false,
            errorMessage: "",
            valueObject: null,
          },
        };
      });
      handleNext();
    }
  };
  const router = useRouter();
  const query = router?.query;
  const isStepOptional = (step: number) => {
    return step === 1;
  };
  useEffect(() => {
    if (query.orderId !== undefined) {
      setIsLoadingWarrantyData(true);
      getOrderDetails(query?.orderId?.toString())
        .then((res) => {
          const result = res.data.Result;
          setOrderDetailsData(result);
          setIsLoadingWarrantyData(false);
          const { LeftSegHt, LeftMonoPd, RightMonoPd, RightSegHt } = result;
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
          setIsLoadingWarrantyData(false);
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [query]);

  const getProduct = (variantNumber: string) => {
    variantNumber &&
      getProductDetail(
        variantNumber,
        query?.StoreId ? query?.StoreId.toString() : storeId?.toString() || ""
      )
        .then((res) => {
          setProductData((prevProductData: any) => ({
            ...prevProductData,
            FrameDetail: {
              ...prevProductData.FrameDetail,
              ...res?.data?.Result?.FrameDetail,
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

  const getCurrentStockQuantity = (variantNumber: string) => {
    if (query.StoreId != undefined) {
      getCurrentStoreStockQuantity(variantNumber, query?.StoreId?.toString())
        .then((res) => {
          setCurrentStockQuantity(res?.data?.Result?.StoreStockQty);
          setDcStockQuantity(res?.data?.Result?.AllDcStockQty);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setCurrentStockQuantity(0);
          setDcStockQuantity(0);
        });
    }
  };
  useEffect(() => {
    if (query.orderId !== undefined && orderDetailsData) {
      let _FR = orderDetailsData.LineItem?.filter(
        (item: any) => item.ProductTypeCode === "FR"
      )[0];
      getProduct(_FR?.VariantNumber);
    }
  }, [
    orderDetailsData,
    formData.productSelectionStep2?.continueWithOriginalFrame.value,
  ]);

  useEffect(() => {
    if (productId && activeStep == 1) {
      getCurrentStockQuantity(productId);
    }
  }, [
    productId,
    activeStep,
    formData.productSelectionStep2?.continueWithOriginalFrame.value,
  ]);

  useEffect(() => {
    if (variantNumberId) {
      getProduct(variantNumberId);
    }
  }, [variantNumberId]);

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    } else {
      handleContinueWithoutPrescription();
    }
  };

  const handleBack = () => {
    setIsContinueWithOriginalFrame(false);
    if (formData.productSelectionStep2?.warrantyDetails?.lensWarrantyClick) {
      setActiveStep((prevActiveStep) => prevActiveStep - 2);
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    }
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
    case MENU_TYPE.WARRANTY:
      if (
        activeStep === 0 &&
        formData.productSelectionStep2?.warrantyDetails?.frameWarrantyClick ==
          true
      ) {
        _nextbtn = true;
      } else if (
        activeStep === 1 &&
        ((formData.productSelectionStep2?.barcode.value !== null &&
          formData.productSelectionStep2?.barcode.value !== undefined &&
          formData.productSelectionStep2?.selectedOptions.value !== null &&
          formData.productSelectionStep2?.selectedOptions.value !==
            undefined) ||
          (formData.productSelectionStep2?.purchaseOriginalFrame.value !==
            false &&
            formData.productSelectionStep2?.purchaseOriginalFrame.value !==
              undefined &&
            formData.productSelectionStep2?.selectedOptions.value !== null &&
            formData.productSelectionStep2?.selectedOptions.value !==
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
  const permissions = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PRODUCT_ORDER,
    })
  ) as boolean[];

  const isWarrantyPermission = permissions[1];
  const getWarranty = async () => {
    getAvailableWarrantyByOrderId(query.orderId as string)
      .then((response) => {
        setAvailableWarranty(response?.data?.Result);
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
  const isDisabled =
    (formData?.productSelectionStep2?.selectedOptions?.value &&
      currentStockQuantity == 0 &&
      activeStep == 1) ||
    (!formData?.productSelectionStep2?.selectedOptions?.value &&
      dcStockQuantity == 0 &&
      activeStep == 1) ||
    (currentStockQuantity == 0 && activeStep == 1 && dcStockQuantity == 0);

  useEffect(() => {
    if (query.orderId && isWarrantyPermission) getWarranty();
  }, [query.orderId]);

  return (
    <div className={style.storeTabContainer}>
      <Box sx={{ width: "100%" }} className={style.tabBar}>
        <Box className={style.storeContainer}>
          <Box sx={{ width: "100%" }}>
            <Stepper
              activeStep={activeStep}
              alternativeLabel
              connector={<QontoConnector />}
            >
              {query.menuType === MENU_TYPE.WARRANTY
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
                  {query.menuType === MENU_TYPE.WARRANTY
                    ? "Warranty Order"
                    : null}
                </Typography>
              </Box>

              <Box className={style.subBox1}>
                <Box className={style.headerLeft}>
                  <Typography className="iris_table_heading">
                    {query.menuType === MENU_TYPE.WARRANTY
                      ? formStepHeading[activeStep]
                      : null}
                  </Typography>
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
                          query.menuType === MENU_TYPE.WARRANTY ? (
                            <Grid
                              container
                              sx={{ gap: 2 }}
                              style={{ padding: "30px" }}
                            >
                              {availableWarranty
                                .sort(
                                  (a: SelectOption, b: SelectOption) =>
                                    order.indexOf(a.Code) -
                                    order.indexOf(b.Code)
                                )
                                ?.map((item: SelectOption, index) => (
                                  <>
                                    <Button
                                      key={index}
                                      onClick={() => handleClick(item)}
                                      className={style.addBtn}
                                    >
                                      {item.Description}
                                    </Button>
                                  </>
                                ))}
                            </Grid>
                          ) : null
                        ) : null}

                        {activeStep === 1
                          ? query.menuType === MENU_TYPE.WARRANTY &&
                            !formData.productSelectionStep2?.warrantyDetails
                              ?.lensWarrantyClick &&
                            !formData.productSelectionStep2?.warrantyDetails
                              ?.frameAndLensWarrantyClick && (
                              <WarrantyOrderStep2
                                type={"frame"}
                                formData={formData}
                                setFormData={setFormData}
                                handleNext={handleNext}
                                warrantyId={warranty.id}
                                frameSelectTableData={frameSelectTableData}
                                orderDetailsData={orderDetailsData}
                                currentStockQuantity={currentStockQuantity}
                                dcStockQuantity={dcStockQuantity}
                                setIsPofEdit={setIsPofEdit}
                                setIsPsfEdit={setIsPsfEdit}
                              />
                            )
                          : null}
                        {activeStep === 1 ? (
                          query.menuType === MENU_TYPE.WARRANTY &&
                          formData.productSelectionStep2?.warrantyDetails
                            ?.lensWarrantyClick ? (
                            <WarrantyOrderStep2
                              type={"lens"}
                              formData={formData}
                              setFormData={setFormData}
                              handleNext={handleNext}
                              warrantyId={warranty.id}
                              frameSelectTableData={frameSelectTableData}
                              orderDetailsData={orderDetailsData}
                              currentStockQuantity={currentStockQuantity}
                              dcStockQuantity={dcStockQuantity}
                              setIsPofEdit={setIsPofEdit}
                              setIsPsfEdit={setIsPsfEdit}
                            />
                          ) : null
                        ) : null}
                        {activeStep === 1 ? (
                          query.menuType === MENU_TYPE.WARRANTY &&
                          formData.productSelectionStep2?.warrantyDetails
                            ?.frameAndLensWarrantyClick ? (
                            <WarrantyOrderStep2
                              type={"frameAndLens"}
                              formData={formData}
                              setFormData={setFormData}
                              handleNext={handleNext}
                              warrantyId={warranty.id}
                              frameSelectTableData={frameSelectTableData}
                              orderDetailsData={orderDetailsData}
                              currentStockQuantity={currentStockQuantity}
                              dcStockQuantity={dcStockQuantity}
                              setIsPofEdit={setIsPofEdit}
                              setIsPsfEdit={setIsPsfEdit}
                            />
                          ) : null
                        ) : null}
                        {activeStep === 2 ? (
                          query.menuType === MENU_TYPE.WARRANTY ? (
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
                      <div
                        className={style.formRowContainer}
                        style={{ alignItems: "center" }}
                      >
                        {formData.productSelectionStep2?.warrantyDetails
                          ?.frameWarrantyClick == true &&
                          activeStep == 0 && (
                            <FormControlLabel
                              className={style.checkBoxLabel}
                              style={{ paddingLeft: "15px" }}
                              control={
                                <Checkbox
                                  name="searchProduct"
                                  className={style.checkBox}
                                  onChange={(e) =>
                                    handleLensSelectionCheckboxChange(
                                      e.target.checked,
                                      "continueOriginalLens"
                                    )
                                  }
                                  checked={
                                    formData?.productSelectionStep2
                                      ?.continueWithOriginalPackage?.value ||
                                    false
                                  }
                                />
                              }
                              label={
                                <span className={style.checkBoxLabelText}>
                                  Continue with Original Package/Lens Material
                                </span>
                              }
                            />
                          )}
                      </div>
                    </Box>
                  </Box>
                </Box>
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
                      storeId={query.StoreId as string}
                      patientId={orderDetailsData?.PatientId}
                      userType={USER_TYPE.ASSOCIATE}
                    />
                  }
                  cstmStyle={"patientAddNewPrescriptionModal"}
                />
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
                {activeStep === steps.length ? (
                  query.menuType === MENU_TYPE.WARRANTY ? (
                    <React.Fragment>
                      <Typography sx={{ mt: 2, mb: 1 }}>
                        redirected to cart
                      </Typography>
                      <Box
                        sx={{ display: "flex", flexDirection: "row", pt: 2 }}
                      >
                        <Box sx={{ flex: "1 1 auto" }} />
                        <Button className={style.addBtn} onClick={handleReset}>
                          Continue
                        </Button>
                      </Box>
                    </React.Fragment>
                  ) : null
                ) : (
                  <React.Fragment>
                    <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                      {query.menuType === MENU_TYPE.WARRANTY &&
                      activeStep !== 0 ? (
                        <Button
                          color="inherit"
                          className={style.secondaryBtn}
                          onClick={handleBack}
                          sx={{ mr: 1 }}
                        >
                          Back
                        </Button>
                      ) : null}
                      {query.menuType === MENU_TYPE.WARRANTY &&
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
                        query.menuType === MENU_TYPE.WARRANTY ? (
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

                      {_nextbtn &&
                      !(
                        (formData.productSelectionStep2
                          ?.continueWithOriginalPackage.value ||
                          (formData.productSelectionStep2?.warrantyDetails
                            ?.frameWarrantyClick &&
                            formData.productSelectionStep2
                              ?.purchaseOriginalFrame.value)) &&
                        activeStep == 1
                      ) &&
                      isLoadingWarrantyData === false ? (
                        <>
                          <Button
                            onClick={handleNext}
                            className={`${style.addBtn}`}
                            style={{ opacity: isDisabled ? 0.4 : 1 }}
                            disabled={isDisabled}
                          >
                            {activeStep === steps.length - 1
                              ? "Continue"
                              : "Next"}
                          </Button>
                        </>
                      ) : null}
                      {_nextbtn &&
                      (formData.productSelectionStep2
                        ?.continueWithOriginalPackage.value ||
                        (formData.productSelectionStep2?.warrantyDetails
                          ?.frameWarrantyClick &&
                          formData.productSelectionStep2?.purchaseOriginalFrame
                            .value)) &&
                      activeStep == 1 &&
                      isLoadingWarrantyData === false ? (
                        <Button
                          disabled={isDisabled}
                          style={{ opacity: isDisabled ? 0.4 : 1 }}
                          onClick={() => addToCartHandler(1)}
                          className={style.addBtn}
                        >
                          {"Add to cart"}
                        </Button>
                      ) : null}
                    </Box>
                  </React.Fragment>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  );
};

export default WarrantyOrder;
