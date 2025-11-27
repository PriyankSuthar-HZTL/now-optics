import React, { FunctionComponent, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AlertColor, Modal } from "@mui/material";
import {
  otcProductType,
  productTypeCode,
} from "@/constants/productDetail.constants";
import {
  CommonTableSkeletonProps,
  ProductDetailType,
} from "@/types/ProductDetail.types";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  getLensSelectionData,
  getRxSelectConfig,
} from "@/service/order.service";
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
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { LensType } from "@/types/lensSelection.type";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import SelectPatientAssociateModal from "@root/host/src/components/selectPatientAssociateModal/SelectPatientAssociateModal";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import { modifyAddToCartData } from "@/utils/cart.utils";
import {
  getDefaultStoreIdFromLocalStorage,
  getDefaultStoreNumberFromLocalStorage,
  getSelectedPatientFromLocalStorage,
  setGuestToLocalStorage,
  setSelectedPatientToLocalStorage,
} from "@root/host/src/utils/common.utils";
import { associateAddToCart } from "@root/host/src/service/common.service";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { useRouter } from "next/router";
import { addToCartGuest, addToCartPatient } from "@/service/cart.service";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import PrescriptionLoadingView from "@/components/common/selectPatientModal/prescriptionLoadingView/PrescriptionLoadingView";
import PrescriptionFoundView from "@/components/common/selectPatientModal/prescriptionFoundView/PrescriptionFoundView";
import PrescriptionNotFoundView from "@/components/common/selectPatientModal/prescriptionNotFoundView/PrescriptionNotFoundView";
import { AddNewRxPrescriptionModalPropsDTO } from "@root/patient/src/types/Patient.types";
import Prescription from "@/components/prescription/Prescription";
import { getDetails } from "@root/host/src/utils/getSessionData";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { ADD_POF } from "@root/host/src/store/reducer/AddPofReducer";
import { updateCartId } from "@root/host/src/store/reducer/cartIdReducer";
import { AddPrescriptionDTO } from "@root/patient/src/types/MyAccount.types";
import { addPatientPrescription } from "@root/patient/src/service/rx.servics";
import { addMyAccountPrescription } from "@root/patient/src/service/myAccountProfile.service";
import { CatalogPOFProps } from "@/types/catalog.type";

const AddPOFModal = dynamic(() => import("host/AddPOFModal"), {
  ssr: false,
}) as React.FunctionComponent<any>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CommonTableSkeleton = dynamic(() => import("host/CommonTableSkeleton"), {
  ssr: false,
}) as FunctionComponent<CommonTableSkeletonProps>;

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

function CatalogPOF(props: CatalogPOFProps) {
  const {
    getAddPofModalOpen,
    setAddPofModalOpen,
    selectedPatient,
    setSelectedPatient,
    showPatientAssociateModal,
    setShowPatientAssociateModal,
  } = props;
  const [expanded, setExpanded] = useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [showSelectLensesModal, setShowSelectLensesModal] =
    useState<boolean>(false);
  const [productData, setProductData] = useState<ProductDetailType | null>(
    null
  );
  const [eyeglassValues, setEyeglassValues] = React.useState<any>({});
  const [brandHelpText, setBrandHelpText] = React.useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = React.useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = React.useState<string>("");
  const [addContactPrescriptionHeaders, setAddContactPrescriptionHeaders] =
    React.useState<any>([]);
  const [showContactAddPrescriptionModal, setShowContactAddPrescriptionModal] =
    useState<boolean>(false);
  const [addPrescriptionHeaders, setAddPrescriptionHeaders] =
    React.useState<any>([]);
  const [showAddPrescriptionModal, setShowAddPrescriptionModal] =
    useState<boolean>(false);
  const [lensTypeSelectionData, setLensTypeSelectionData] = useState<
    LensType[] | []
  >([]);
  const [showPrescriptionPage, setShowPrescriptionpage] =
    useState<boolean>(false);
  const [id, setId] = useState<string>("");
  const [showSelectPatientModal, setShowSelectPatientModal] =
    useState<boolean>(false);
  const [faViewSelectedUser, setFaViewSelectedUser] =
    useState<selectPatientDataTypes | null>(null);

  const [userInput, setuserInput] = useState<string>("");
  const timeoutRef = useRef<NodeJS.Timeout | string | number | undefined>();
  const [isPatientSearching, setIsPatientSearching] = useState<boolean>(false);
  const [selectPatientData, setSelectPatientData] = useState<
    selectPatientDataTypes[] | null
  >(null);
  const [showSearchScreen, setShowSearchScreen] = useState<boolean>(false);
  const [isFrameOnly, setIsFrameOnly] = useState<boolean>(false);
  const [addNewPrescriptionData, setAddNewPrescriptionData] =
    useState<any>(null);
  const [userId, setUserId] = useState<string | undefined>("");
  const [userLensMaterialSelection, setUserLensMaterialSelection] =
    useState<any>();
  const [selectedPrescriptionId, setSelectedPrescriptionId] = useState<
    number | undefined
  >();
  const [userType, setUserType] = useState<string | undefined>();
  const [contactBoxSelection, setContactBoxSelection] = React.useState<{
    [type: string]: number;
  }>({
    left: 1,
    right: 1,
  });
  const [selectedOtcProductQty, setSelectedOtcProductQty] = useState<number>(1);

  //add pof modal
  const [formDataPOF, setFormDataPOF] = useState<any>({});
  const [isPOFReload, setAddPofIsReload] = useState<boolean>(false);

  //precription modal
  const [showPrescriptionScreen, setShowPrescriptionScreen] =
    useState<boolean>(false);
  const [showNotFoundScreen, setShowNotFoundScreen] = useState<boolean>(false);
  const [showBrandChangeModel, setShowBrandChangeModel] =
    React.useState<boolean>(false);
  const [addPofStatus, setAddPofStatus] = useState<boolean>(false);
  const [storeNumber, setStoreNumber] = useState<number>(
    Number(getDefaultStoreNumberFromLocalStorage())
  );
  const [storeId, setStoreId] = useState(getDefaultStoreIdFromLocalStorage());
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const stepObject = useAppSelector(
    (state: any) => state?.lensSelection?.stepObject
  );

  useEffect(() => {
    getDetails().then((data) => {
      setUserType(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }, []);
  const [patientFromLocalStroage, setpatientFromLocalStroage] =
    useState<any>(null); //patient from local storage
  const { showSnackBar } = useSnackBar();
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id);      
      setStoreNumber(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  function handleAddContactRx(): void {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;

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
        setAddContactPrescriptionHeaders(headers);

        setShowContactAddPrescriptionModal(true);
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

  const handleContinueWithoutPrescription = () => {
    if (productData?.ProductType === productTypeCode.CONTACT) handleAddToCart();
    else {
      getLensSelectionData(id || "undefined")
        .then((res) => {
          setLensTypeSelectionData(res.data.Result.LensTypes);
          setShowPrescriptionpage(true);
          setShowSelectLensesModal(false);
        })
        .catch((error) => {
          showSnackBar(
            error.message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };
  const handleOpenSelectPatient = () => {
    toggleSelectPatientModal(false);
  };
  const toggleSelectPatientModal = (state: boolean) => {
    setShowSelectPatientModal(state);
  };
  const handleShowPrescription = () => {
    handleContinueWithoutPrescription();
  };
  const handleAddNewPrescriptionClick = () => {
    handleAddEyeglassRx();
  };

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setuserInput(value);
  };
  useEffect(() => {
    if (userInput.length > 0) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(debounceApiCall, 1000);
    }
  }, [userInput]);

  useEffect(() => {
    setFaViewSelectedUser(selectedPatient);
  }, [selectedPatient]);

  const debounceApiCall = () => {
    setIsPatientSearching(true);
    if (userInput.length > 0) {
      GetPatientSearchData(userInput, "10")
        .then((res) => {
          setIsPatientSearching(false);
          setSelectPatientData(res.data.Result);
        })
        .catch((err) => {
          setIsPatientSearching(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleContinueClick = () => {
    if (isFrameOnly && selectedPatient) handleAddToCart(true);
    else if (productData?.ProductType === otcProductType && selectedPatient)
      handleAddToCart(false, "OC", selectedOtcProductQty, "N");
    else if (selectedPatient) {
      setAddPofModalOpen(true);
    } else setShowPatientAssociateModal(!showPatientAssociateModal);
  };

  useNonInitialEffect(() => {
    if (formDataPOF) {
      const _formDataPOF = {
        formdata: formDataPOF,
        addPofFlag: addPofStatus,
      };
      dispatch(ADD_POF(_formDataPOF));
    }
  }, [addPofStatus]);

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
  const handleAddToCart = async (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string,
    patientFrameOnly?: boolean
  ) => {
    let modifiedSelectedData = await modifyAddToCartData(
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
      contactBoxSelection
    );
    setAddPofStatus(true);
    const formData = { ...formDataPOF };
    const pof = {
      id: 0,
      manufacturerId:
        formData.productSelectionStep2?.addPOF.isSearchPOF &&
        formData.productSelectionStep2?.addPOF?.valueObject?.ManufacturerId !==
          undefined
          ? formData.productSelectionStep2?.addPOF?.valueObject?.ManufacturerId
          : 0,
      productName:
        formData.productSelectionStep2?.addPOF.isSearchPOF &&
        formData.productSelectionStep2?.addPOF?.valueObject?.ProductName
          ? formData.productSelectionStep2?.addPOF?.valueObject?.ProductName
          : formData.productSelectionStep2?.addPOF.isSearchPOF === false &&
            formData.productSelectionStep2?.addPOF?.valueObject?.frameName
              ?.value !== undefined
          ? formData.productSelectionStep2?.addPOF?.valueObject?.frameName.value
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
        formData.productSelectionStep2?.addPOF?.valueObject?.FrameMaterialId !==
          undefined
          ? formData.productSelectionStep2?.addPOF?.valueObject?.FrameMaterialId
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
        : formData.productSelectionStep2?.addPOF?.valueObject?.id.value,
      isHoldPOF:
        formData.productSelectionStep2?.addPOF?.valueObject?.holdPOF?.value !==
        undefined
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
    let _modifiedSelectedData = {
      ...modifiedSelectedData,
    };
    delete _modifiedSelectedData.Orders[0].ShippingModeId;
    delete _modifiedSelectedData.Orders[0].OrderTypeId;
    delete _modifiedSelectedData.OrderCategoryId;
    _modifiedSelectedData.OrderCategoryCode = "N"; //in case of add pof
    _modifiedSelectedData.OrderTypeCode = "SP"; //in case of add pof

    _modifiedSelectedData.Orders[0].pof = pof || null;
    _modifiedSelectedData.Orders[0].LineItems = getLineItems(null, null);

    let selectedpatient = getSelectedPatientFromLocalStorage();

    if (userType === USER_TYPE.ASSOCIATE && selectedpatient) {
      _modifiedSelectedData.PatientId = selectedpatient?.Id;
      associateAddToCart(_modifiedSelectedData)
        .then((res) => {
          dispatch(updateCartId(res?.data?.Result?.Id));
          if (selectedpatient) {
            setSelectedPatientToLocalStorage(selectedpatient, {
              storeCartId: res?.data?.Result?.Id,
            });

            setAddPofStatus(false);
            router.push(
              `/cart?patientId=${selectedPatient?.Id}&cartId=${res?.data?.Result?.Id}`
            );
          }
        })
        .catch((err) => {
          setAddPofStatus(false);

          showSnackBar(
            err?.response
              ? err?.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userType === USER_TYPE.PATIENT) {
      delete _modifiedSelectedData.CreatedForStoreId;
      delete _modifiedSelectedData.CreatedByStoreId;
      const captchaToken = await fetchRecaptchaToken("Add_To_Cart_Patient");
      addToCartPatient(_modifiedSelectedData, storeNumber, captchaToken)
        .then((res) => {
          setAddPofStatus(false);
          dispatch(updateCartId(res?.data?.Result?.Id));
          localStorage.setItem("patient_cartId", res?.data?.Result?.Id);
          router.push("/cart");
        })
        .catch((err) => {
          setAddPofStatus(false);
          showSnackBar(
            err?.response
              ? err?.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      delete _modifiedSelectedData.CreatedForStoreId;
      delete _modifiedSelectedData.CreatedByStoreId;
      delete _modifiedSelectedData.OrderCategoryId;
      const token = await fetchRecaptchaToken("Add_To_Cart_Guest");
      addToCartGuest(_modifiedSelectedData, token)
        .then((res) => {
          setGuestToLocalStorage(res?.data?.Result?.Id);
          setAddPofStatus(false);
          dispatch(updateCartId(res?.data?.Result?.Id));
          router.push("/cart");
        })
        .catch((err) => {
          setAddPofStatus(false);
          showSnackBar(
            err?.response
              ? err?.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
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
    }[] = [];

    masterProductIds.forEach((id) => {
      lineItemsArray.push({
        masterProductId: id,
        productVariantId: null,
        quantity: 1,
      });
    });

    return lineItemsArray;
  };
  const handlePatientClose = () => {
    setuserInput("");
    setSelectedPatient(null);
    setShowSearchScreen(false);
    setShowPatientAssociateModal(false);
  };

  const handleAddPOF = () => {
    setShowSearchScreen(true);
    setAddPofModalOpen(false);
  };
  const handleLoadingScreenContinue = (selectedPrescriptionId: number) => {
    setSelectedPrescriptionId(selectedPrescriptionId);
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({
        ...addNewPrescriptionData,
        rxId: selectedPrescriptionId,
      })
    );
    setShowSearchScreen(false);
    if (selectedPrescriptionId) {
      handleShowPrescription();
    } else {
      setShowNotFoundScreen(true);
    }
  };
  const handlePrescriptionfoundBack = () => {
    setShowPrescriptionScreen(false);
    setShowSearchScreen(true);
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

  const handleAddPrescriptionSave = (data: any) => {
    if (userType === USER_TYPE.ASSOCIATE) {
      associateSavePrescription(data);
    } else if (userType === USER_TYPE.PATIENT) {
      patientSavePrescription(data);
    }
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({ ...data, rxId: selectedPrescriptionId })
    );
    getLensSelectionData(id || "undefined")
      .then((res) => {
        setLensTypeSelectionData(res.data.Result.LensTypes);
        setAddNewPrescriptionData(data);
        handleShowPrescription();
      })
      .catch((err) => {});
  };
  const togglePrescriptionPage = () => {
    setShowPrescriptionpage(!showPrescriptionPage);
  };

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message.toString(), type as AlertColor);
  };

  return (
    <>
      <PrimaryModal
        modalOpen={showAddPrescriptionModal}
        setModalOpen={setShowAddPrescriptionModal}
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
            storeId={storeId || (getDefaultStoreIdFromLocalStorage().toString())}
            patientId={
              selectedPatient !== null ? selectedPatient?.Id?.toString() : ""
            }
            userType={USER_TYPE.ASSOCIATE}
            showSnackBar={showSnackBar}
          />
        }
        cstmStyle={"patientAddNewPrescriptionModal"}
      />
      <Prescription
        toggle={togglePrescriptionPage}
        isVisible={showPrescriptionPage}
        handleSubmit={handleAddToCart}
        data={lensTypeSelectionData}
        productData={productData}
        setUserLensMaterialSelection={setUserLensMaterialSelection}
      />
      <Modal
        open={
          showPatientAssociateModal ||
          showSearchScreen ||
          showPrescriptionScreen ||
          showNotFoundScreen
        }
        onClose={handlePatientClose}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        data-testid="select-patient-modal"
      >
        <>
          {showSearchScreen && !showPrescriptionScreen ? (
            !showSelectPatientModal && (
              <PrescriptionLoadingView
                userType={userType}
                productType={productData?.ProductType}
                patientId={selectedPatient?.Id.toString()}
                toggle={() => {
                  handleOpenSelectPatient();
                  setShowSearchScreen(false);
                }}
                selectedPatient={selectedPatient}
                handleLoadingScreenContinue={handleLoadingScreenContinue}
                handleShowPrescription={handleShowPrescription}
                handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
              />
            )
          ) : showPrescriptionScreen && !showNotFoundScreen ? (
            !showSelectPatientModal && (
              <PrescriptionFoundView
                eyeglassValues={eyeglassValues}
                setEyeglassValues={setEyeglassValues}
                toggle={() => {
                  handleOpenSelectPatient();
                  setShowPrescriptionScreen(false);
                }}
                handlePrescriptionfoundBack={handlePrescriptionfoundBack}
                showPrescription={handleShowPrescription}
                selectedPrescriptionId={selectedPrescriptionId}
                contactBoxSelection={contactBoxSelection}
                brandName={productData?.ContactLensDetail?.Brand || ""}
                setShowBrandChangeModel={setShowBrandChangeModel}
              />
            )
          ) : showNotFoundScreen ? (
            !showSelectPatientModal && (
              <PrescriptionNotFoundView
                toggle={() => {
                  handleOpenSelectPatient();
                  setShowPrescriptionScreen(false);
                }}
                type="expired"
                handleShowPrescription={handleShowPrescription}
                handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
              />
            )
          ) : (
            <SelectPatientAssociateModal
              toggle={() =>
                setShowPatientAssociateModal(!showPatientAssociateModal)
              }
              userInput={userInput}
              handleUserInput={handleUserInput}
              selectPatientData={selectPatientData}
              selectedPatient={selectedPatient}
              setSelectedPatient={setSelectedPatient}
              handleContinueClick={handleContinueClick}
              isLoading={isPatientSearching}
            />
          )}
        </>
      </Modal>
      <PrimaryModal
        modalOpen={getAddPofModalOpen}
        setModalOpen={setAddPofModalOpen}
        modalInner={
          <AddPOFModal
            setModalOpen={setAddPofModalOpen}
            setIsReload={setAddPofIsReload}
            isReload={isPOFReload}
            formData={formDataPOF}
            setFormData={setFormDataPOF}
            handleNext={handleAddPOF}
            dataParams={{ patientId: faViewSelectedUser?.Id }}
            setSnackBar={setSnackBar}
          />
        }
        cstmStyle={"addNewUserModalWrapper"}
      />
    </>
  );
}

export default CatalogPOF;
