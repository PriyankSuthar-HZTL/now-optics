import {
  Box,
  Typography,
  Button,
  SelectChangeEvent,
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from "@mui/material";
import style from "./PromotionForm.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import PromotionDetails from "./PromotionDetails";
import { useEffect, useState } from "react";
import { FormValues } from "@/types/PromotionSetup.types";
import {
  CONTACT_LENS_PRODUCT_TYPE_CODE,
  FRAME_PRODUCT_TYPE_CODE,
  PercentageDiscountTypeCode,
  PromotionDetailsValidationCriteria,
  PromotionFormConstants,
} from "@/constants/PromotionSetup.constants";
import { SelectOption } from "@/types/Store.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import arrowDownIcon from "@root/assets/Images/icons/arrow-down.svg";
import Image from "next/image";
import PromotionEligiReq from "./PromotionEligiReq";
import PromotionBenefiits from "./PromotionBenefits";
import dayjs from "dayjs";
import {
  AddPromotion,
  GetOrderTypeDropdown,
  GetProductTypeDropdown,
  GetPromotionById,
  UpdatePromotion,
} from "@/service/promotionsSetup.service";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PromotionForm = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getPromotions: () => void;
  promotionId?: number;
  editMode?: boolean;
  copyMode?: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const { setModalOpen, getPromotions, editMode, copyMode, promotionId } =
    props;
  const [availabilityError, setAvailabilityError] = useState({
    error: false,
    errorMessage: "",
  });
  const formData = new FormData();
  const [isPromotionDetailsAccordionOpen, setIsPromotionDetailsAccordionOpen] =
    useState<boolean>(true);
  const [
    isPromotionEligiReqAccordionOpen,
    setIsPromotionEligiReqAccordionOpen,
  ] = useState<boolean>(false);
  const [
    isPromotionBenefitsAccordionOpen,
    setIsPromotionBenefitsAccordionOpen,
  ] = useState<boolean>(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [updateButtonDisabled, setUpdateButtonDisabled] =
    useState<boolean>(false);
  const [initialStoreSelectOptions, setInitialStoreSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [initialPromotionSelectOptions, setInitialPromotionSelectOptions] =
    useState<SelectOption[]>([]);
  const [
    initialMasterProductSelectOptions,
    setInitialMasterProductSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [
    initialProductVariantSelectOptions,
    setInitialProductVariantSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [discountTypeSelectOptions, setdiscountTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderTypeSelectOptions, setOrderTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [productTypeSelectOptions, setProductTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [frameCategorySelectOptions, setFrameCategorySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [
    contactLensSupplyTypeSelectOptions,
    setContactLensSupplyTypeSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [productGroupSelectOptions, setProductGroupSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [applyTypeSelectOptions, setApplyTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [uniqueCodeFile, setUniqueCodeFile] = useState<File | null>(null);
  //the formvalues for add new prommotion
  const [formValues, setFormValues] = useState<FormValues>({
    id: {
      value: 0,
    },
    code: {
      value: "",
      error: false,
      errorMessage: PromotionFormConstants.ERROR_MESSAGE.CODE,
    },
    description: {
      value: "",
      error: false,
      errorMessage: PromotionFormConstants.ERROR_MESSAGE.DESCRIPTION,
    },
    startDate: {
      value: dayjs().format(DATE_FORMAT),
      error: false,
      errorMessage: PromotionFormConstants.ERROR_MESSAGE.START_DATE,
    },
    endDate: {
      value: null,
      error: false,
      errorMessage: "",
    },
    companyIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    storeIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    districtIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    dmaIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    brandIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    compatiblePromotionIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    compatibleLoyaltyClubIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    disclaimerMessage: {
      value: "",
      error: false,
      errorMessage: "",
    },
    insuredOrderQuantity: {
      value: null,
      error: false,
      errorMessage: "",
    },
    paperCaptureCategoryId: {
      value: null,
      error: false,
      errorMessage: "",
    },
    promotionCategoryId: {
      value: null,
      error: false,
      errorMessage: "",
    },
    isCodeRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    ageRestriction: {
      value: false,
      error: false,
      errorMessage: "",
    },
    employeePromotion: {
      value: false,
      error: false,
      errorMessage: "",
    },
    payRollIdRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    employeePromotionLimit: {
      value: null,
      error: false,
      errorMessage: "",
    },
    automaticPromotion: {
      value: false,
      error: false,
      errorMessage: "",
    },
    inStoreSpecial: {
      value: false,
      error: false,
      errorMessage: "",
    },
    excludePof: {
      value: false,
      error: false,
      errorMessage: "",
    },
    pofFeeFree: {
      value: false,
      error: false,
      errorMessage: "",
    },
    generatesCredit: {
      value: false,
      error: false,
      errorMessage: "",
    },
    examCreditApplicable: {
      value: false,
      error: false,
      errorMessage: "",
    },
    allowIfAMCM: {
      value: false,
      error: false,
      errorMessage: "",
    },
    IsAvailbleWhileBuildingCart: {
      value: false,
      error: false,
      errorMessage: "",
    },
    uniqueCodeUpload: {
      value: false,
      error: false,
      errorMessage: "",
    },
    managerCredentials: {
      value: false,
      error: false,
      errorMessage: "",
    },
    patientTelephoneRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    loyaltyClubId: {
      value: null,
      error: false,
      errorMessage: "",
    },
    lastTransactionLimit: {
      value: null,
      error: false,
      errorMessage: "",
    },
    lastTransactionMinimumPurchase: {
      value: null,
      error: false,
      errorMessage: "",
    },
    minAge: {
      value: null,
      error: false,
      errorMessage: "",
    },
    maxAge: {
      value: null,
      error: false,
      errorMessage: "",
    },
    polyUpgradeKids: {
      value: false,
      error: false,
      errorMessage: "",
    },
    polyUpgradeMinAge: {
      value: null,
      error: false,
      errorMessage: "",
    },
    // promotion eligibility
    promotionEligibility: [
      {
        id: {
          value: 0,
        },
        isNew: {
          value: true,
        },
        orderTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        frameCategoryId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        contactLensSupplyTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productGroupId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        masterProductId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productVariantId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        minQuantity: {
          value: null,
          error: false,
          errorMessage: "",
        },
        maxQuantity: {
          value: null,
          error: false,
          errorMessage: "",
        },
        minPrice: {
          value: null,
          error: false,
          errorMessage: "",
        },
        maxPrice: {
          value: null,
          error: false,
          errorMessage: "",
        },
        isApplyTotalOff: {
          value: false,
          error: false,
          errorMessage: "",
        },
        isMandatory: {
          value: true,
          error: false,
          errorMessage: "",
        },
      },
    ],
    // promotion benefits
    promotionBenefits: [
      {
        id: {
          value: 0,
        },
        isNew: {
          value: true,
        },
        totalOffPurchase: {
          value: true,
          error: false,
          errorMessage: "",
        },
        totalOffPurchaseApplyTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        isProductType: {
          value: false,
          error: false,
          errorMessage: "",
        },
        frameCategoryId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        contactLensSupplyTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        discountTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        discountValue: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productGroupId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        masterProductId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        productVariantId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        orderTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        applyTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
        applyQuantity: {
          value: null,
          error: false,
          errorMessage: "",
        },
        excluded: {
          value: false,
          error: false,
          errorMessage: "",
        },
        excludedMasterProductId: {
          value: [],
          error: false,
          errorMessage: "",
        },
        excludedProductVariantId: {
          value: [],
          error: false,
          errorMessage: "",
        },
      },
    ],
    unifiedAppliedTypeId: {
      value: null,
      error: false,
      errorMessage: "",
    },
    isApplyTypeOrder: {
      value: false,
      error: false,
      errorMessage: "",
    },
  });

  const [fieldDisabledStatus, setFieldDisabledStatus] = useState<{
    automaticPromotion: boolean;
    codeRequired: boolean;
    requireInsurance: boolean;
    inStoreSpecial: boolean;
    ageRule: boolean;
    requirePaperCapture: boolean;
    employeePromotion: boolean;
  }>({
    automaticPromotion: false,
    codeRequired: false,
    requireInsurance: false,
    inStoreSpecial: false,
    ageRule: false,
    requirePaperCapture: false,
    employeePromotion: false,
  });
  const handleRuleCheck = () => {
    const fieldsToCheck = [
      "automaticPromotion",
      "isCodeRequired",
      "insuredOrderQuantity",
      "inStoreSpecial",
      "ageRestriction",
      "paperCaptureCategoryId",
      "employeePromotion",
    ];

    const fieldAllowedStatus = {
      automaticPromotion: true,
      codeRequired: true,
      requireInsurance: true,
      inStoreSpecial: true,
      ageRule: true,
      requirePaperCapture: true,
      employeePromotion: true,
    };

    fieldsToCheck.forEach((field) => {
      if (
        (field === "paperCaptureCategoryId" && formValues[field].value) ||
        (field === "insuredOrderQuantity" && formValues[field].value) ||
        ((field === "automaticPromotion" ||
          field === "isCodeRequired" ||
          field === "inStoreSpecial" ||
          field === "ageRestriction" ||
          field === "employeePromotion") &&
          (formValues[field as keyof FormValues] as { value: boolean })
            ?.value === true)
      ) {
        fieldAllowedStatus.automaticPromotion =
          fieldAllowedStatus.automaticPromotion &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].automaticPromotion;

        fieldAllowedStatus.codeRequired =
          fieldAllowedStatus.codeRequired &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].isCodeRequired;

        fieldAllowedStatus.requireInsurance =
          fieldAllowedStatus.requireInsurance &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].insuredOrderQuantity;

        fieldAllowedStatus.inStoreSpecial =
          fieldAllowedStatus.inStoreSpecial &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].inStoreSpecial;

        fieldAllowedStatus.ageRule =
          fieldAllowedStatus.ageRule &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].ageRestriction;

        fieldAllowedStatus.requirePaperCapture =
          fieldAllowedStatus.requirePaperCapture &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].paperCaptureCategoryId;

        fieldAllowedStatus.employeePromotion =
          fieldAllowedStatus.employeePromotion &&
          PromotionDetailsValidationCriteria[
            field as keyof typeof PromotionDetailsValidationCriteria
          ].employeePromotion;
      }
    });

    setFieldDisabledStatus({
      automaticPromotion: !fieldAllowedStatus.automaticPromotion,
      codeRequired: !fieldAllowedStatus.codeRequired,
      requireInsurance: !fieldAllowedStatus.requireInsurance,
      inStoreSpecial: !fieldAllowedStatus.inStoreSpecial,
      ageRule: !fieldAllowedStatus.ageRule,
      requirePaperCapture: !fieldAllowedStatus.requirePaperCapture,
      employeePromotion: !fieldAllowedStatus.employeePromotion,
    });
  };

  const findUnifiedApplyTypeId = (PromotionBenefits: any) => {
    const applyTypeId = PromotionBenefits.find(
      (benefit: any) => !benefit.IsTotalPurchaseOff
    )?.ApplyType?.Id;
    if (applyTypeId) return applyTypeId;
    return null;
  };
  const getPromotionDetails = async (id: number) => {
    GetPromotionById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues((prevState: FormValues) => ({
          ...prevState,
          id: {
            ...prevState["id"],
            value: copyMode ? 0 : data?.Id,
          },
          isApplyTypeOrder: {
            ...prevState["isApplyTypeOrder"],
            value: data?.ApplyTypeOrder,
          },
          code: {
            ...prevState["code"],
            value: data?.Code,
          },
          description: {
            ...prevState["description"],
            value: data?.Description,
          },
          startDate: {
            ...prevState["startDate"],
            value: editMode
              ? dayjs(data?.StartDate).isValid()
                ? dayjs(data?.StartDate).format(DATE_FORMAT)
                : null
              : dayjs().format(DATE_FORMAT),
          },
          endDate: {
            ...prevState["endDate"],
            value: dayjs(data?.EndDate).isValid()
              ? dayjs(data?.EndDate).format(DATE_FORMAT)
              : null,
          },
          companyIds: {
            ...prevState["companyIds"],
            value: data?.CompanyAvailability?.map(
              (item: SelectOption) => item.Id
            ),
          },
          storeIds: {
            ...prevState["storeIds"],
            value: data?.StoreAvailability?.map(
              (item: SelectOption) => item.Id
            ),
          },
          districtIds: {
            ...prevState["districtIds"],
            value: data?.DistrictAvailability?.map(
              (item: SelectOption) => item.Id
            ),
          },
          dmaIds: {
            ...prevState["dmaIds"],
            value: data?.DmaAvailability?.map((item: SelectOption) => item.Id),
          },
          brandIds: {
            ...prevState["brandIds"],
            value: data?.StoreBrandAvailability?.map(
              (item: SelectOption) => item.Id
            ),
          },
          compatiblePromotionIds: {
            ...prevState["compatiblePromotionIds"],
            value: data?.PromotionCompatibility?.map(
              (item: SelectOption) => item.Id
            ),
          },
          compatibleLoyaltyClubIds: {
            ...prevState["compatibleLoyaltyClubIds"],
            value: data?.PromotionLoyaltyClubDetailCompatibility?.map(
              (item: SelectOption) => item.Id
            ),
          },
          disclaimerMessage: {
            ...prevState["disclaimerMessage"],
            value: data?.DisclaimerMessage ? data?.DisclaimerMessage : "",
          },
          insuredOrderQuantity: {
            ...prevState["insuredOrderQuantity"],
            value: data?.MustInsuredOrderQuantity
              ? data?.MustInsuredOrderQuantity
              : null,
          },
          paperCaptureCategoryId: {
            ...prevState["paperCaptureCategoryId"],
            value: data?.RequiredPaperCaptureCategory
              ? data?.RequiredPaperCaptureCategory?.Id
              : null,
          },
          promotionCategoryId: {
            ...prevState["promotionCategoryId"],
            value: data?.PromotionCategory ? data?.PromotionCategory?.Id : null,
          },
          isCodeRequired: {
            ...prevState["isCodeRequired"],
            value: data?.IsCodeRequired ? true : false,
          },
          uniqueCodeUpload: {
            ...prevState["uniqueCodeUpload"],
            value:
              data?.IsCodeRequired &&
              !data?.IsManagerCredentialRequired &&
              !data?.IsReferrerPatientTelephoneRequired
                ? true
                : false,
          },
          managerCredentials: {
            ...prevState["managerCredentials"],
            value: data?.IsManagerCredentialRequired ? true : false,
          },
          patientTelephoneRequired: {
            ...prevState["patientTelephoneRequired"],
            value: data?.IsReferrerPatientTelephoneRequired ? true : false,
          },
          loyaltyClubId: {
            ...prevState["loyaltyClubId"],
            value: data?.LoyaltyClubDetail ? data?.LoyaltyClubDetail?.Id : null,
          },
          lastTransactionLimit: {
            ...prevState["lastTransactionLimit"],
            value: data?.ReferrerLastTransactionDayLimit
              ? data?.ReferrerLastTransactionDayLimit
              : null,
          },
          lastTransactionMinimumPurchase: {
            ...prevState["lastTransactionMinimumPurchase"],
            value: data?.ReferrerLastTransactionMinimumPurchasePrice
              ? data?.ReferrerLastTransactionMinimumPurchasePrice
              : null,
          },
          ageRestriction: {
            ...prevState["ageRestriction"],
            value: data?.MinimumAge !== null ? true : false,
          },
          minAge: {
            ...prevState["minAge"],
            value: data?.MinimumAge ? data?.MinimumAge : null,
          },
          maxAge: {
            ...prevState["maxAge"],
            value: data?.MaximumAge ? data?.MaximumAge : null,
          },
          polyUpgradeKids: {
            ...prevState["polyUpgradeKids"],
            value: data?.IsPolyUpgradeForKidsAllowed ? true : false,
          },
          polyUpgradeMinAge: {
            ...prevState["polyUpgradeMinAge"],
            value: data?.PolyUpgradeMinimumAge
              ? data?.PolyUpgradeMinimumAge
              : null,
          },
          employeePromotion: {
            ...prevState["employeePromotion"],
            value: data?.IsEmployeePromotion ? true : false,
          },
          payRollIdRequired: {
            ...prevState["payRollIdRequired"],
            value: data?.IsEmployeePayrollIdRequired ? true : false,
          },
          employeePromotionLimit: {
            ...prevState["employeePromotionLimit"],
            value: data?.EmployeePromotionLimit
              ? data?.EmployeePromotionLimit
              : null,
          },
          automaticPromotion: {
            ...prevState["automaticPromotion"],
            value: data?.IsAutomaticPromotion ? true : false,
          },
          inStoreSpecial: {
            ...prevState["inStoreSpecial"],
            value: data?.IsInStoreSpecial ? true : false,
          },
          excludePof: {
            ...prevState["excludePof"],
            value: data?.DoNotAllowOnPof ? true : false,
          },
          pofFeeFree: {
            ...prevState["pofFeeFree"],
            value: data?.IsPoffree ? true : false,
          },
          allowIfAMCM: {
            ...prevState["allowIfAMCM"],
            value: data?.AllowIfEitherMandatoryConditionIsTrue ? true : false,
          },
          IsAvailbleWhileBuildingCart: {
            ...prevState["IsAvailbleWhileBuildingCart"],
            value: data?.IsAvailbleWhileBuildingCart ? true : false,
          },
          generatesCredit: {
            ...prevState["generatesCredit"],
            value: data?.GeneratesExamCredit ? true : false,
          },
          examCreditApplicable: {
            ...prevState["examCreditApplicable"],
            value: data?.CanAvailExamCredit ? true : false,
          },
          promotionEligibility: data.PromotionEligibility?.map(
            (peItem: any) => {
              return {
                id: {
                  value: peItem?.Id,
                },
                isNew: {
                  value: copyMode ? true : false,
                },
                orderTypeId: {
                  ...formValues.promotionEligibility[0]["orderTypeId"],
                  value: peItem?.OrderType ? peItem?.OrderType?.Id : null,
                },
                productTypeId: {
                  ...formValues.promotionEligibility[0]["productTypeId"],
                  value: peItem?.ProductType ? peItem?.ProductType?.Id : null,
                },
                frameCategoryId: {
                  ...formValues.promotionEligibility[0]["frameCategoryId"],
                  value: peItem?.FrameCategory
                    ? peItem?.FrameCategory?.Id
                    : null,
                },
                contactLensSupplyTypeId: {
                  ...formValues.promotionEligibility[0][
                    "contactLensSupplyTypeId"
                  ],
                  value: peItem?.ContactLensMonthSupply
                    ? peItem?.ContactLensMonthSupply.Id
                    : null,
                },
                productGroupId: {
                  ...formValues.promotionEligibility[0]["productGroupId"],
                  value: peItem?.ProductGroup ? peItem?.ProductGroup?.Id : null,
                },
                masterProductId: {
                  ...formValues.promotionEligibility[0]["masterProductId"],
                  value: peItem?.MasterProduct
                    ? peItem?.MasterProduct?.Id
                    : null,
                },
                productVariantId: {
                  ...formValues.promotionEligibility[0]["productVariantId"],
                  value: peItem?.ProductVariant
                    ? peItem?.ProductVariant?.Id
                    : null,
                },
                minQuantity: {
                  ...formValues.promotionEligibility[0]["minQuantity"],
                  value: peItem?.MinQty,
                },
                maxQuantity: {
                  ...formValues.promotionEligibility[0]["maxQuantity"],
                  value: peItem?.MaxQty,
                },
                minPrice: {
                  ...formValues.promotionEligibility[0]["minPrice"],
                  value: peItem?.MinPrice,
                },
                maxPrice: {
                  ...formValues.promotionEligibility[0]["maxPrice"],
                  value: peItem?.MaxPrice,
                },
                isApplyTotalOff: {
                  ...formValues.promotionEligibility[0]["isApplyTotalOff"],
                  value: peItem?.IsApplyTotalOff ? true : false,
                },
                isMandatory: {
                  ...formValues.promotionEligibility[0]["isMandatory"],
                  value: peItem?.IsMandatory ? true : false,
                },
              };
            }
          ),
          unifiedAppliedTypeId: {
            ...prevState["unifiedAppliedTypeId"],
            value:
              data?.ApplyTypeOrder && data?.PromotionBenefits.length > 0
                ? findUnifiedApplyTypeId(data?.PromotionBenefits)
                : null,
          },
          promotionBenefits: data?.PromotionBenefits?.map((pbItem: any) => {
            return {
              id: {
                value: pbItem?.Id,
              },
              isNew: {
                value: copyMode ? true : false,
              },
              totalOffPurchase: {
                ...formValues.promotionBenefits[0]["totalOffPurchase"],
                value: pbItem?.IsTotalPurchaseOff ? true : false,
              },
              totalOffPurchaseApplyTypeId: {
                ...formValues.promotionBenefits[0][
                  "totalOffPurchaseApplyTypeId"
                ],
                value: pbItem?.IsTotalPurchaseOff
                  ? pbItem?.ApplyType
                    ? pbItem?.ApplyType?.Id
                    : null
                  : null,
              },
              isProductType: {
                ...formValues.promotionBenefits[0]["isProductType"],
                value: !pbItem?.IsTotalPurchaseOff,
              },
              frameCategoryId: {
                ...formValues.promotionBenefits[0]["frameCategoryId"],
                value: pbItem?.FrameCategory ? pbItem?.FrameCategory?.Id : null,
              },
              contactLensSupplyTypeId: {
                ...formValues.promotionEligibility[0][
                  "contactLensSupplyTypeId"
                ],
                value: pbItem?.ContactLensMonthSupply
                  ? pbItem?.ContactLensMonthSupply.Id
                  : null,
              },
              discountTypeId: {
                ...formValues.promotionBenefits[0]["discountTypeId"],
                value: pbItem?.DiscountType ? pbItem?.DiscountType?.Id : null,
              },
              discountValue: {
                ...formValues.promotionBenefits[0]["discountValue"],
                value: pbItem?.DiscountValue,
              },
              productTypeId: {
                ...formValues.promotionBenefits[0]["productTypeId"],
                value: pbItem?.ProductType ? pbItem?.ProductType?.Id : null,
              },
              productGroupId: {
                ...formValues.promotionBenefits[0]["productGroupId"],
                value: pbItem?.ProductGroup ? pbItem?.ProductGroup?.Id : null,
              },
              masterProductId: {
                ...formValues.promotionBenefits[0]["masterProductId"],
                value: pbItem?.MasterProduct ? pbItem?.MasterProduct?.Id : null,
              },
              productVariantId: {
                ...formValues.promotionBenefits[0]["productVariantId"],
                value: pbItem?.ProductVariant
                  ? pbItem?.ProductVariant?.Id
                  : null,
              },
              orderTypeId: {
                ...formValues.promotionBenefits[0]["orderTypeId"],
                value: pbItem?.OrderType ? pbItem?.OrderType?.Id : null,
              },
              applyTypeId: {
                ...formValues.promotionBenefits[0]["applyTypeId"],
                value: pbItem?.ApplyType ? pbItem?.ApplyType?.Id : null,
              },
              applyQuantity: {
                ...formValues.promotionBenefits[0]["applyQuantity"],
                value: pbItem?.ApplyQuantity ? pbItem?.ApplyQuantity : null,
              },
              excluded: {
                ...formValues.promotionBenefits[0]["excluded"],
                value:
                  pbItem?.PromotionBenefitExcludedProducts &&
                  (pbItem?.PromotionBenefitExcludedProducts?.MasterProducts
                    ?.length > 0 ||
                    pbItem?.PromotionBenefitExcludedProducts?.ProductVariants
                      ?.length > 0)
                    ? true
                    : false,
              },
              excludedMasterProductId: {
                ...formValues.promotionBenefits[0]["excludedMasterProductId"],
                value:
                  pbItem?.PromotionBenefitExcludedProducts?.MasterProducts?.map(
                    (item: SelectOption) => item.Id
                  ),
              },
              excludedProductVariantId: {
                ...formValues.promotionBenefits[0]["excludedProductVariantId"],
                value:
                  pbItem?.PromotionBenefitExcludedProducts?.ProductVariants?.map(
                    (item: SelectOption) => item.Id
                  ),
              },
            };
          }),
        }));

        setInitialStoreSelectOptions(
          data?.StoreAvailability.map((item: SelectOption) => item)
        );

        setInitialPromotionSelectOptions(
          data?.PromotionCompatibility.map((item: SelectOption) => item)
        );

        setInitialMasterProductSelectOptions(
          [
            ...data?.PromotionEligibility?.map(
              (peItem: (typeof data)["PromotionEligibility"]) => {
                return peItem.MasterProduct;
              }
            ),
            ...data.PromotionBenefits?.map(
              (peItem: (typeof data)["PromotionBenefiits"]) => {
                return peItem.MasterProduct;
              }
            ),
            ...data.PromotionBenefits?.map(
              (pbItem: (typeof data)["PromotionBenefits"]) => {
                return pbItem?.PromotionBenefitExcludedProducts?.MasterProducts;
              }
            )?.flat(),
          ].filter((item) => item && item.Id)
        );

        setInitialProductVariantSelectOptions(
          [
            ...data?.PromotionEligibility.map(
              (peItem: (typeof data)["PromotionEligibility"]) => {
                return peItem?.ProductVariant;
              }
            ),
            ...data.PromotionBenefits.map(
              (peItem: (typeof data)["PromotionBenefiits"]) => {
                return peItem?.ProductVariant;
              }
            ),
            ...data.PromotionBenefits.map(
              (pbItem: (typeof data)["PromotionBenefiits"]) => {
                return pbItem?.PromotionBenefitExcludedProducts
                  ?.ProductVariants;
              }
            )?.flat(),
          ].filter((item) => item && item.Id)
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getDiscountTypeSelectOptions = async () => {
    getAllMasterLookupByType("DiscountType")
      .then((res) => {
        const data = res?.data?.Result;
        setdiscountTypeSelectOptions(
          data.filter(
            (item: SelectOption) => item.Code !== "PercentOfOriginalMaxRetail"
          )
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getProductTypeSelectOprions = async () => {
    GetProductTypeDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setProductTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getProductGroupSelectOptions = async () => {
    getAllMasterLookupByType("ProductGroup")
      .then((res) => {
        const data = res?.data?.Result;
        setProductGroupSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getOrderTypeSelectOprions = async () => {
    GetOrderTypeDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setOrderTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getFrameCategorySelectOptions = async () => {
    getAllMasterLookupByType("FrameCategory")
      .then((res) => {
        const data = res?.data?.Result;
        setFrameCategorySelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getContactLensSupplyTypeSelectOptions = async () => {
    getAllMasterLookupByType("VisionClubContactLensSupplyType")
      .then((res) => {
        const data = res?.data?.Result;
        setContactLensSupplyTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getApplyTypeSelectOptions = async () => {
    getAllMasterLookupByType("PromotionApplyType")
      .then((res) => {
        const data = res?.data?.Result;
        setApplyTypeSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  // add new promotion API call
  const addPromotion = async (data: any) => {
    setAddButtonDisabled(true);
    AddPromotion(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (getPromotions) {
          getPromotions();
        }
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        setAddButtonDisabled(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  // update promotion API call
  const updatePromotion = async (data: any) => {
    setUpdateButtonDisabled(true);
    UpdatePromotion(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (getPromotions) {
          getPromotions();
        }
        setUpdateButtonDisabled(false);
      })
      .catch((err) => {
        setUpdateButtonDisabled(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    const isNumberField = [
      "insuredOrderQuantity",
      "employeePromotionLimit",
      "lastTransactionLimit",
      "lastTransactionMinimumPurchase",
      "minAge",
      "maxAge",
    ].includes(name);

    setFormValues((prevState) => ({
      ...prevState,
      [name]: {
        ...prevState[name as keyof FormValues],
        value: isNumberField ? (value ? Number(value) : null) : value,
        error: false,
        errorMessage: "",
      },
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  //checkbox value onchange function
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: checked,
        error: false,
      },
    });
  };

  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: SelectOption[]
  ) => {
    setAvailabilityError({
      error: false,
      errorMessage: "",
    });
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: [...value.map((item: SelectOption) => item.Id)],
        error: false,
      },
    });
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let newFormValues = { ...formValues };

    if (
      name === "uniqueCodeUpload" ||
      name === "managerCredentials" ||
      name === "patientTelephoneRequired"
    ) {
      newFormValues = {
        ...newFormValues,
        uniqueCodeUpload: {
          ...newFormValues["uniqueCodeUpload"],
          value: false,
          error: false,
        },
        managerCredentials: {
          ...newFormValues["managerCredentials"],
          value: false,
          error: false,
        },
        patientTelephoneRequired: {
          ...newFormValues["patientTelephoneRequired"],
          value: false,
          error: false,
        },
      };
    }
    newFormValues = {
      ...newFormValues,
      [name]: {
        ...newFormValues[name as keyof typeof newFormValues],
        value: true,
        error: false,
      },
    };

    setFormValues(newFormValues);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  const validateTotalOffEligibilityRule = () => {
    const hasTotalOffBenefit = formValues.promotionBenefits.some(
      (pb) => pb.totalOffPurchase.value
    );
    const hasApplyTotalOffEligibility = formValues.promotionEligibility.some(
      (pe) => pe.isApplyTotalOff.value
    );

    if (hasTotalOffBenefit && !hasApplyTotalOffEligibility) {
      showSnackBar(
        "At least one eligibility rule must have Apply Total Off selected.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return false;
    }
    return true;
  };

  // promotion form validation functions
  const validatePromotionDetails = () => {
    let isValid = true;
    const newFormValues = { ...formValues };
    const {
      code,
      description,
      startDate,
      companyIds,
      storeIds,
      districtIds,
      dmaIds,
      brandIds,
    } = newFormValues;

    if (!code.value) {
      newFormValues.code = {
        ...code,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.CODE,
      };
      isValid = false;
    }

    if (!description.value) {
      newFormValues.description = {
        ...description,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.DESCRIPTION,
      };
      isValid = false;
    }

    if (!startDate.value) {
      newFormValues.startDate = {
        ...startDate,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.START_DATE,
      };
      isValid = false;
    }

    if (
      companyIds.value.length === 0 &&
      storeIds.value.length === 0 &&
      districtIds.value.length === 0 &&
      dmaIds.value.length === 0 &&
      brandIds.value.length === 0
    ) {
      setAvailabilityError({
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.AVAILABILITY,
      });
      isValid = false;
    }

    if (
      formValues.isCodeRequired.value &&
      !(
        formValues.uniqueCodeUpload.value ||
        formValues.managerCredentials.value ||
        formValues.patientTelephoneRequired.value
      )
    ) {
      newFormValues.isCodeRequired = {
        ...formValues.isCodeRequired,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.CODE_REQUIRED,
      };
      isValid = false;
    }

    if (
      formValues?.ageRestriction?.value &&
      formValues?.minAge?.value === null
    ) {
      newFormValues.minAge = {
        ...formValues.minAge,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.MIN_AGE,
      };
      isValid = false;
    }

    if (formValues?.minAge?.value !== null && formValues?.minAge.value < 0) {
      newFormValues.minAge = {
        ...formValues.minAge,
        error: true,
        errorMessage: PromotionFormConstants.ERROR_MESSAGE.MIN_AGE_INVALID,
      };
      isValid = false;
    }

    if (
      formValues?.minAge?.value !== null &&
      formValues?.maxAge?.value !== null &&
      formValues?.minAge?.value > formValues?.maxAge?.value
    ) {
      newFormValues.minAge = {
        ...formValues.minAge,
        error: true,
        errorMessage:
          PromotionFormConstants.ERROR_MESSAGE.MIN_AGE_GREATER_THAN_MAX,
      };
      isValid = false;
    }

    setFormValues(newFormValues);
    return isValid;
  };

  //validating promotion eligibility
  const validatePromotionEligibility = () => {
    if(!validateTotalOffEligibilityRule()) return false;
    let isValid = true;
    const newFormValues = { ...formValues };
    const { promotionEligibility, promotionBenefits } = newFormValues;
    promotionEligibility.forEach((peItem) => {
      if (
        !peItem?.orderTypeId?.value &&
        !peItem?.productTypeId?.value &&
        !peItem?.productGroupId?.value &&
        !peItem?.masterProductId?.value &&
        !peItem?.productVariantId?.value
      ) {
        peItem.orderTypeId = {
          ...peItem.orderTypeId,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_ATLEAST_ONE,
        };
        peItem.productTypeId = {
          ...peItem.productTypeId,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_ATLEAST_ONE,
        };

        peItem.productGroupId = {
          ...peItem.productGroupId,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_ATLEAST_ONE,
        };

        peItem.masterProductId = {
          ...peItem.masterProductId,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_ATLEAST_ONE,
        };

        peItem.productVariantId = {
          ...peItem.productVariantId,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_ATLEAST_ONE,
        };

        isValid = false;
      }

      if (!peItem.minQuantity.value || peItem.minQuantity.value < 1) {
        peItem.minQuantity = {
          ...peItem.minQuantity,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PE_MIN_QUANTITY,
        };
        isValid = false;
      }

      if (
        peItem.minQuantity.value !== null &&
        peItem.maxQuantity.value !== null
      ) {
        if (peItem.minQuantity.value > peItem.maxQuantity.value) {
          peItem.minQuantity = {
            ...peItem.minQuantity,
            error: true,
            errorMessage:
              PromotionFormConstants.ERROR_MESSAGE
                .MIN_QUANTITY_GREATER_THAN_MAX,
          };
          isValid = false;
        } else {
          peItem.minQuantity = {
            ...peItem.minQuantity,
            error: false,
            errorMessage: "",
          };
        }
      }

      if (peItem.minPrice.value !== null && peItem.maxPrice.value !== null) {
        if (peItem.minPrice.value > peItem.maxPrice.value) {
          peItem.minPrice = {
            ...peItem.minPrice,
            error: true,
            errorMessage:
              PromotionFormConstants.ERROR_MESSAGE.MIN_PRICE_GREATER_THAN_MAX,
          };
          isValid = false;
        } else {
          peItem.minPrice = {
            ...peItem.minPrice,
            error: false,
            errorMessage: "",
          };
        }
      }
    });

    setFormValues(newFormValues);

    return isValid;
  };

  //validating promotion benifits
  const validatePromotionBenefits = () => {
    let isValid = true;
    const newFormValues = { ...formValues };
    const { promotionBenefits } = newFormValues;

    promotionBenefits.forEach((pbItem) => {
      if (!pbItem.discountTypeId.value) {
        pbItem.discountTypeId = {
          ...pbItem.discountTypeId,
          error: true,
          errorMessage:
            PromotionFormConstants.ERROR_MESSAGE.PB_DISCOUNT_TYPE_ID,
        };
        isValid = false;
      }

      if (pbItem.discountValue.value === null) {
        pbItem.discountValue = {
          ...pbItem.discountValue,
          error: true,
          errorMessage: PromotionFormConstants.ERROR_MESSAGE.PB_DISCOUNT_VALUE,
        };
        isValid = false;
      }

      if (pbItem.isProductType.value) {
        if (!pbItem.productTypeId.value) {
          pbItem.productTypeId = {
            ...pbItem.productTypeId,
            error: true,
            errorMessage:
              PromotionFormConstants.ERROR_MESSAGE.PB_PRODUCT_TYPE_ID,
          };
          isValid = false;
        }
        if (!pbItem.applyTypeId.value) {
          pbItem.applyTypeId = {
            ...pbItem.applyTypeId,
            error: true,
            errorMessage: PromotionFormConstants.ERROR_MESSAGE.PB_APPLY_TYPE_ID,
          };
          isValid = false;
        }
      }
      if (pbItem.totalOffPurchase.value && formValues.isApplyTypeOrder.value) {
        if (!pbItem.totalOffPurchaseApplyTypeId.value) {
          pbItem.totalOffPurchaseApplyTypeId = {
            ...pbItem.totalOffPurchaseApplyTypeId,
            error: true,
            errorMessage: PromotionFormConstants.ERROR_MESSAGE.PB_APPLY_TYPE_ID,
          };
          isValid = false;
        }
      }

      if (
        pbItem.discountValue.value &&
        discountTypeSelectOptions.find(
          (item) => item.Id === pbItem.discountTypeId.value
        )?.Code === PercentageDiscountTypeCode
      ) {
        if (pbItem.discountValue.value > 100) {
          pbItem.discountValue = {
            ...pbItem.discountValue,
            error: true,
            errorMessage:
              PromotionFormConstants.ERROR_MESSAGE.PB_DISCOUNT_VALUE_PERCENTAGE,
          };
          isValid = false;
        }
      }
    });

    setFormValues(newFormValues);

    return isValid;
  };

  //payload for add new promotion
  const getPayload = () => {
    const payload = {
      data: {
        id: formValues.id.value,
        applyTypeOrder: formValues.isApplyTypeOrder.value,
        code: formValues.code.value,
        description: formValues.description.value,
        startDate: dayjs(formValues.startDate.value).isValid()
          ? dayjs(formValues.startDate.value)?.format(DATE_FORMAT)
          : null,
        disclaimerMessage: formValues.disclaimerMessage.value,
        endDate: dayjs(formValues.endDate.value).isValid()
          ? dayjs(formValues.endDate.value)?.format(DATE_FORMAT)
          : null,
        isAutomaticPromotion: formValues.automaticPromotion.value,
        isCodeRequired: formValues.isCodeRequired.value,
        mustInsuredOrderQuantity: formValues.insuredOrderQuantity.value,
        isInStoreSpecial: formValues.inStoreSpecial.value,
        isAgeRestriction: formValues.ageRestriction.value,
        minimumAge: formValues.ageRestriction.value
          ? formValues.minAge.value
          : null,
        maximumAge: formValues.ageRestriction.value
          ? formValues.maxAge.value
          : null,
        isPolyUpgradeForKidsAllowed: formValues.ageRestriction.value
          ? formValues.polyUpgradeKids.value
          : false,
        polyUpgradeMinimumAge: formValues.ageRestriction.value
          ? formValues.polyUpgradeMinAge.value
          : null,
        requiredPaperCaptureCategoryId: formValues.paperCaptureCategoryId.value,
        promotionCategoryId: formValues.promotionCategoryId.value,
        isEmployeePromotion: formValues.employeePromotion.value,
        isEmployeePayrollIdRequired:
          formValues.employeePromotion.value &&
          formValues.payRollIdRequired.value
            ? true
            : false,
        EmployeePromotionLimit: formValues.employeePromotion.value
          ? formValues.employeePromotionLimit.value
          : null,
        isManagerCredentialRequired: formValues.isCodeRequired.value
          ? formValues.managerCredentials.value
          : false,
        canAvailExamCredit: formValues.examCreditApplicable.value,
        generatesExamCredit: formValues.generatesCredit.value,
        doNotAllowOnPof: formValues.excludePof.value,
        isReferrerPatientTelephoneRequired: formValues.isCodeRequired.value
          ? formValues.patientTelephoneRequired.value
          : false,
        companyAvailability: formValues.companyIds.value,
        dmaAvailability: formValues.dmaIds.value,
        districtAvailability: formValues.districtIds.value,
        storeBrandAvailability: formValues.brandIds.value,
        storeAvailability: formValues.storeIds.value,
        promotionCompatibility: formValues.compatiblePromotionIds.value,
        PromotionLoyaltyClubDetailCompatibility:
          formValues.compatibleLoyaltyClubIds.value,
        AllowIfEitherMandatoryConditionIsTrue: formValues.allowIfAMCM.value,
        IsAvailbleWhileBuildingCart:
          formValues.IsAvailbleWhileBuildingCart.value,
        IsPoffree: formValues.pofFeeFree.value,
        loyaltyClubDetailId:
          formValues.isCodeRequired.value &&
          formValues.patientTelephoneRequired.value
            ? formValues.loyaltyClubId.value
            : null,
        referrerLastTransactionMinimumPurchasePrice:
          formValues.isCodeRequired.value &&
          formValues.patientTelephoneRequired.value
            ? formValues.lastTransactionMinimumPurchase.value
            : null,
        referrerLastTransactionDayLimit:
          formValues.isCodeRequired.value &&
          formValues.patientTelephoneRequired.value
            ? formValues.lastTransactionLimit.value
            : null,
        promotionEligibility: [
          ...formValues.promotionEligibility.map((peItem) => {
            return {
              id: peItem.isNew.value ? 0 : peItem.id.value,
              promotionId: formValues.id.value,
              minQty: peItem.minQuantity.value,
              maxQty: peItem.maxQuantity.value,
              minPrice: peItem.minPrice.value,
              maxPrice: peItem.maxPrice.value,
              orderTypeId: peItem.orderTypeId.value,
              masterProductId: peItem.masterProductId.value,
              productVariantId: peItem.productVariantId.value,
              productGroupId: peItem.productGroupId.value,
              productTypeId: peItem.productTypeId.value,
              isMandatory: peItem.isMandatory.value,
              isApplyTotalOff: peItem.isApplyTotalOff.value,
              contactLensMonthSupply:
                productTypeSelectOptions?.find(
                  (option) => option.Code === CONTACT_LENS_PRODUCT_TYPE_CODE
                )?.Id === peItem.productTypeId.value
                  ? peItem.contactLensSupplyTypeId.value
                  : null,
              frameCategoryId:
                productTypeSelectOptions?.find(
                  (option) => option.Code === FRAME_PRODUCT_TYPE_CODE
                )?.Id === peItem.productTypeId.value
                  ? peItem.frameCategoryId.value
                  : null,
            };
          }),
        ],
        promotionBenefits: [
          ...formValues.promotionBenefits.map((pbItem) => {
            return {
              id: pbItem?.isNew?.value ? 0 : pbItem.id.value,
              promotionId: formValues.id.value,
              productTypeId: pbItem.productTypeId.value,
              masterProductId: pbItem.masterProductId.value,
              productVariantId: pbItem.productVariantId.value,
              contactLensMonthSupply:
                productTypeSelectOptions?.find(
                  (option) => option.Code === CONTACT_LENS_PRODUCT_TYPE_CODE
                )?.Id === pbItem.productTypeId.value
                  ? pbItem.contactLensSupplyTypeId.value
                  : null,
              applyTypeId: pbItem.totalOffPurchase.value
                ? pbItem.totalOffPurchaseApplyTypeId.value
                : pbItem.applyTypeId.value,
              applyQuantity: pbItem.applyQuantity.value,
              discountTypeId: pbItem.discountTypeId.value,
              discountValue: pbItem.discountValue.value,
              frameCategoryId:
                productTypeSelectOptions?.find(
                  (option) => option.Code === FRAME_PRODUCT_TYPE_CODE
                )?.Id === pbItem.productTypeId.value
                  ? pbItem.frameCategoryId.value
                  : null,
              orderTypeId: pbItem.orderTypeId.value,
              productGroupId: pbItem.productGroupId.value,
              isTotalPurchaseOff: pbItem.totalOffPurchase.value,
              excludedProducts: {
                promotionBenefitId: pbItem.id.value,
                masterProductIds:
                  !pbItem.excluded.value ||
                  !pbItem.excludedMasterProductId.value ||
                  pbItem.excludedMasterProductId.value?.length === 0
                    ? null
                    : pbItem.excludedMasterProductId.value,
                productVariantIds:
                  !pbItem.excluded.value ||
                  !pbItem.excludedProductVariantId.value ||
                  pbItem.excludedProductVariantId.value?.length === 0
                    ? null
                    : pbItem.excludedProductVariantId.value,
              },
            };
          }),
        ],
      },
    };
    return payload;
  };

  const handleUpdatePromotionDetails = () => {
    if (validatePromotionDetails()) {
      const payload = getPayload();
      formData.append("PromotionData", JSON.stringify(payload.data));
      formData.append("PromotionCodeFile", uniqueCodeFile as File);

      updatePromotion(formData);
    }
  };

  const handleUpdatePromotionEligibility = () => {
    if (validatePromotionEligibility()) {
      const payload = getPayload();
      formData.append("PromotionData", JSON.stringify(payload.data));
      formData.append("PromotionCodeFile", uniqueCodeFile as File);

      updatePromotion(formData);
    }
  };

  const handleUpdatePromotionBenefits = () => {
    if (validatePromotionBenefits()) {
      const payload = getPayload();

      formData.append("PromotionData", JSON.stringify(payload.data));
      formData.append("PromotionCodeFile", uniqueCodeFile as File);

      updatePromotion(formData);
    }
  };

  // const validateEligibiltyForBenifit = () => {
  //   let isValid = true;
  //   const newFormValues = { ...formValues };
  //   const { promotionEligibility, promotionBenefits } = newFormValues;
  //   const atleastOneTotalOffPurchase = promotionBenefits.find(
  //     (pbItem) => pbItem.totalOffPurchase.value
  //   );
  //   if (promotionBenefits.length > 0 && promotionBenefits.find(pbItem => pbItem.totalOffPurchase.value)) {
  //     con
  //   }
  // }

  //handleSubmit for adding new promotion
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      validatePromotionDetails() &&
      validatePromotionEligibility() &&
      validatePromotionBenefits()
    ) {
      const payload = getPayload();

      formData.append("PromotionData", JSON.stringify(payload.data));
      formData.append("PromotionCodeFile", uniqueCodeFile as File);
      addPromotion(formData);
    }
  };

  const handlePromotionDetailsOpen = () => {
    setIsPromotionDetailsAccordionOpen(!isPromotionDetailsAccordionOpen);

    setIsPromotionEligiReqAccordionOpen(false);
    setIsPromotionBenefitsAccordionOpen(false);

    if (editMode && promotionId) {
      getPromotionDetails(promotionId);
    }
  };

  const handlePromotionEligiReqOpen = () => {
    setIsPromotionEligiReqAccordionOpen(!isPromotionEligiReqAccordionOpen);

    setIsPromotionDetailsAccordionOpen(false);
    setIsPromotionBenefitsAccordionOpen(false);

    if (editMode && promotionId) {
      getPromotionDetails(promotionId);
    }
  };

  const handlePromotionBenefitsOpen = () => {
    setIsPromotionBenefitsAccordionOpen(!isPromotionBenefitsAccordionOpen);

    setIsPromotionDetailsAccordionOpen(false);
    setIsPromotionEligiReqAccordionOpen(false);

    if (editMode && promotionId) {
      getPromotionDetails(promotionId);
    }
  };

  useEffect(() => {
    if (promotionId) {
      getPromotionDetails(promotionId);
    }
  }, [editMode, copyMode, promotionId]);

  useEffect(() => {
    handleRuleCheck();
  }, [
    formValues.automaticPromotion.value,
    formValues.isCodeRequired.value,
    formValues.insuredOrderQuantity.value,
    formValues.inStoreSpecial.value,
    formValues.ageRestriction.value,
    formValues.paperCaptureCategoryId.value,
    formValues.employeePromotion.value,
  ]);

  useEffect(() => {
    if (fieldDisabledStatus.automaticPromotion) {
      setFormValues((prevState) => ({
        ...prevState,
        automaticPromotion: {
          ...prevState["automaticPromotion"],
          value: false,
        },
      }));
    }

    if (fieldDisabledStatus.codeRequired) {
      setFormValues((prevState) => ({
        ...prevState,
        isCodeRequired: {
          ...prevState["isCodeRequired"],
          value: false,
        },
      }));
    }

    if (fieldDisabledStatus.requireInsurance) {
      setFormValues((prevState) => ({
        ...prevState,
        insuredOrderQuantity: {
          ...prevState["insuredOrderQuantity"],
          value: null,
        },
      }));
    }

    if (fieldDisabledStatus.inStoreSpecial) {
      setFormValues((prevState) => ({
        ...prevState,
        inStoreSpecial: {
          ...prevState["inStoreSpecial"],
          value: false,
        },
      }));
    }

    if (fieldDisabledStatus.ageRule) {
      setFormValues((prevState) => ({
        ...prevState,
        ageRestriction: {
          ...prevState["ageRestriction"],
          value: false,
        },
      }));
    }

    if (fieldDisabledStatus.requirePaperCapture) {
      setFormValues((prevState) => ({
        ...prevState,
        paperCaptureCategoryId: {
          ...prevState["paperCaptureCategoryId"],
          value: null,
        },
      }));
    }

    if (fieldDisabledStatus.employeePromotion) {
      setFormValues((prevState) => ({
        ...prevState,
        employeePromotion: {
          ...prevState["employeePromotion"],
          value: false,
        },
      }));
    }
  }, [fieldDisabledStatus]);

  useEffect(() => {
    getDiscountTypeSelectOptions();
    getProductTypeSelectOprions();
    getProductGroupSelectOptions();
    getOrderTypeSelectOprions();
    getFrameCategorySelectOptions();
    getContactLensSupplyTypeSelectOptions();
    getApplyTypeSelectOptions();
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {editMode
            ? "Edit Promotion"
            : copyMode
            ? "Copy Promotion"
            : "Add Promotion"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-carrier-modal-close-button"
          aria-label="close"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="add-new-carrier-form"
      >
        <Box className={style.formGroup}>
          {/* PROMOTION DETAILS */}
          <Accordion
            className={style.accordion}
            expanded={isPromotionDetailsAccordionOpen}
            onChange={handlePromotionDetailsOpen}
          >
            <AccordionSummary
              expandIcon={
                <Image
                  src={arrowDownIcon}
                  width={20}
                  height={20}
                  alt={"arrow-down-icon"}
                />
              }
              aria-controls="promotion-details"
              id="promotion-details-header"
            >
              <Typography className={style.subHeading}>
                Promotion Details
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <PromotionDetails
                initialStoreSelectOptions={initialStoreSelectOptions}
                initialPromotionSelectOptions={initialPromotionSelectOptions}
                updateButtonDisabled={updateButtonDisabled}
                editMode={editMode}
                copyMode={copyMode}
                formValues={formValues}
                setFormValues={setFormValues}
                handleTextFieldChange={handleTextFieldChange}
                handleMultipleSelectChange={handleMultipleSelectChange}
                availabilityError={availabilityError}
                setAvailabilityError={setAvailabilityError}
                handleSelectChange={handleSelectChange}
                handleCheckboxChange={handleCheckboxChange}
                handleRadioChange={handleRadioChange}
                updatePromotionDetails={handleUpdatePromotionDetails}
                setUniqueCodeFile={setUniqueCodeFile}
                fieldDisabledStatus={fieldDisabledStatus}
              />
            </AccordionDetails>
          </Accordion>
          {/* PROMOTION ELEGIBILITY REQUIREMENTS */}
          <Accordion
            className={style.accordion}
            expanded={isPromotionEligiReqAccordionOpen}
            onChange={handlePromotionEligiReqOpen}
          >
            <AccordionSummary
              expandIcon={
                <Image
                  src={arrowDownIcon}
                  width={20}
                  height={20}
                  alt={"arrow-down-icon"}
                />
              }
              aria-controls="promotion-elligi-req"
              id="promotion-elligi-req-header"
            >
              <Typography className={style.subHeading}>
                Promotion Eligibility Requirements
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <PromotionEligiReq
                initialMasterProductSelectOptions={
                  initialMasterProductSelectOptions
                }
                initialProductVariantSelectOptions={
                  initialProductVariantSelectOptions
                }
                updatePromotionEligibility={handleUpdatePromotionEligibility}
                updateButtonDisabled={updateButtonDisabled}
                editMode={editMode}
                formValues={formValues}
                setFormValues={setFormValues}
                orderTypeSelectOptions={orderTypeSelectOptions}
                productTypeSelectOptions={productTypeSelectOptions}
                frameCategorySelectOptions={frameCategorySelectOptions}
                contactLensSupplyTypeSelectOptions={
                  contactLensSupplyTypeSelectOptions
                }
                productGroupSelectOptions={productGroupSelectOptions}
                handleCheckboxChange={handleCheckboxChange}
              />
            </AccordionDetails>
          </Accordion>
          {/* PROMOTION BENIFITS */}
          <Accordion
            className={style.accordion}
            expanded={isPromotionBenefitsAccordionOpen}
            onChange={handlePromotionBenefitsOpen}
          >
            <AccordionSummary
              expandIcon={
                <Image
                  src={arrowDownIcon}
                  width={20}
                  height={20}
                  alt={"arrow-down-icon"}
                />
              }
              aria-controls="promotion-benf"
              id="promotion-elligi-benf"
            >
              <Typography className={style.subHeading}>
                Promotion Benefits
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <PromotionBenefiits
                handleUpdatePromotionBenefits={handleUpdatePromotionBenefits}
                initialMasterProductSelectOptions={
                  initialMasterProductSelectOptions
                }
                initialProductVariantSelectOptions={
                  initialProductVariantSelectOptions
                }
                updateButtonDisabled={updateButtonDisabled}
                editMode={editMode}
                formValues={formValues}
                setFormValues={setFormValues}
                discountTypeSelectOptions={discountTypeSelectOptions}
                orderTypeSelectOptions={orderTypeSelectOptions}
                productTypeSelectOptions={productTypeSelectOptions}
                frameCategorySelectOptions={frameCategorySelectOptions}
                contactLensSupplyTypeSelectOptions={
                  contactLensSupplyTypeSelectOptions
                }
                productGroupSelectOptions={productGroupSelectOptions}
                applyTypeSelectOptions={applyTypeSelectOptions}
              />
            </AccordionDetails>
          </Accordion>
        </Box>
        {!editMode && (
          <Button
            type="submit"
            variant="contained"
            color="primary"
            className={`rightAlignedActionBtn ${style.addBtn}`}
            data-testid="submit-button"
            disabled={addButtonDisabled}
          >
            {copyMode ? "COPY" : "ADD"}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default PromotionForm;
