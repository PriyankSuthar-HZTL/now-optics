import { Button, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./AddNewPlan.module.scss";
import { useEffect, useState } from "react";
import {
  AddNewPlansFormDTO,
  InsurancePlanData,
  InsurancePlanDetailsDTO,
  PlanPatientResponsibilitiesDTO,
} from "../../../types/insurancePlans.types";
import {
  AddNewPlanConstants,
  FormValidationCharLimit,
} from "../../../constants/insurancePlans.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import InsurancePlanAvailability from "./InsurancePlanAvailability";
import MandatoryFieldSettingsATTOO from "./MandatoryFieldSettingsATTOO";
import InsuranceMasking from "./InsuranceMasking";
import InsuranceCarrierDetails from "./InsuranceCarrierDetails";
import PlanDetails from "./PlanDetails";
import { InsuranceCarrierDataDTO } from "../../../types/insuranceCarriers.types";
import {
  GetInsurancePlanById,
  SaveInsurancePlan,
  UpdateInsurancePlan,
} from "../../../service/insurancePlans.service";
import { SelectOption } from "../../../types/common.types";
import { GetInsuranceCarrierById } from "../../../service/insuranceCarrier.service";
import PlanPatientResponsibility from "./PlanPatientResponsibility/PlanPatientResponsibility";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function AddNewPlan(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  insuranceCarrier?: InsuranceCarrierDataDTO;
  editPlanId?: number;
  isInEditMode?: boolean;
  getInsurancePlansData?: () => void;
}) {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setModalOpen(false);
  const { isInEditMode, editPlanId, getInsurancePlansData } = props;
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);
  const [storeSelectedOptions, setStoreSelectedOptions] = useState<
    SelectOption[]
  >([]);
  const [initialMasterProductData, setInitialMasterProductData] = useState<
    SelectOption[]
  >([]);
  const [insuranceCarrierDetails, setInsuranceCarrierDetails] =
    useState<InsuranceCarrierDataDTO>(
      props?.insuranceCarrier as InsuranceCarrierDataDTO
    );
  const [availabilityError, setAvailabilityError] = useState<{
    error: boolean;
    errorMessage: string;
  }>({
    error: false,
    errorMessage: AddNewPlanConstants.ERROR.AVAILABILITY,
  });
  const [planPatientRespError, setPlanPatientRespError] = useState<
    {
      error: boolean;
      errorMessage: string;
    }[]
  >([]);
  const [formValues, setFormValues] = useState<AddNewPlansFormDTO>({
    description: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.DESCRIPTION,
    },
    code: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.CODE,
    },
    webName: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.WEB_NAME,
    },
    imageUrl: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.IMAGE_URL,
    },
    isStantonAccess: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isWebExport: {
      value: false,
      error: false,
      errorMessage: "",
    },
    allowMoreThanOnePair: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isDiscounted: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isGroupIdMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isMemberIdMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isExamAuthorizationRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isMaterialAuthorizationRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isEmployerNameMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    IsBillingAddressRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    memberIdMinLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.MEMBER_ID_MIN_LENGTH,
    },
    memberIdMaxLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.MEMBER_ID_MAX_LENGTH,
    },
    memberIdMask: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.MEMBER_ID_MASK,
    },
    groupIdMinLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.GROUP_ID_MIN_LENGTH,
    },
    groupIdMaxLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.GROUP_ID_MAX_LENGTH,
    },
    groupIdMask: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.DESCRIPTION,
    },
    preAuthorizationNumberMinLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.GROUP_ID_MIN_LENGTH,
    },
    preAuthorizationNumberMaxLength: {
      value: null,
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.GROUP_ID_MAX_LENGTH,
    },
    preAuthorizationNumberMask: {
      value: "",
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.DESCRIPTION,
    },
    isReferringPhysicianNameMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isReferringPhysicianNpiMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isAdvancedBeneficiaryNoticeMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isSurgeryDateMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    companyCategoryIds: {
      value: [],
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.COMPANY_CATEGORY,
    },
    storeIds: {
      value: [],
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.STORE,
    },
    taxEntityIds: {
      value: [],
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.TAX_ENTITY,
    },
    dmaIds: {
      value: [],
      error: false,
      errorMessage: AddNewPlanConstants.ERROR.DMA,
    },
    planPatientResponsibility: [
      {
        id: {
          value: 0,
        },
        isNew: {
          value: true,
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
        discountTypeId: {
          value: null,
          error: false,
          errorMessage: "",
        },
      },
    ],
  });

  const getInsurancePlanDetails = async (id: number) => {
    GetInsurancePlanById(id)
      .then((res) => {
        const data: InsurancePlanDetailsDTO = res?.data?.Result;
        setFormValues({
          ...formValues,
          description: {
            value: data.Description,
            error: false,
            errorMessage: "",
          },
          code: {
            value: data.Code,
            error: false,
            errorMessage: "",
          },
          webName: {
            value: data.WebName,
            error: false,
            errorMessage: "",
          },
          imageUrl: {
            value: data.ImageUrl || "",
            error: false,
            errorMessage: "",
          },
          isStantonAccess: {
            value: data.IsStantonAccess,
            error: false,
            errorMessage: "",
          },
          isWebExport: {
            value: data.IsWebExport,
            error: false,
            errorMessage: "",
          },
          allowMoreThanOnePair: {
            value: data.AllowMoreThanOnePair,
            error: false,
            errorMessage: "",
          },
          isDiscounted: {
            value: data.IsDiscounted,
            error: false,
            errorMessage: "",
          },
          isGroupIdMandatory: {
            value: data.IsGroupIdMandatory,
            error: false,
            errorMessage: "",
          },
          isMemberIdMandatory: {
            value: data.IsMemberIdMandatory,
            error: false,
            errorMessage: "",
          },
          isExamAuthorizationRequired: {
            value: data.IsExamAuthorizationRequired,
            error: false,
            errorMessage: "",
          },
          isMaterialAuthorizationRequired: {
            value: data.IsMaterialAuthorizationRequired,
            error: false,
            errorMessage: "",
          },
          isEmployerNameMandatory: {
            value: data.IsEmployerNameMandatory,
            error: false,
            errorMessage: "",
          },
          IsBillingAddressRequired: {
            value: data.IsBillingAddressRequired,
            error: false,
            errorMessage: "",
          },
          memberIdMinLength: {
            value: data.MemberIdMinLength,
            error: false,
            errorMessage: "",
          },
          memberIdMaxLength: {
            value: data.MemberIdMaxLength,
            error: false,
            errorMessage: "",
          },
          memberIdMask: {
            value: data.MemberIdMask || "",
            error: false,
            errorMessage: "",
          },
          groupIdMinLength: {
            value: data.GroupIdMinLength,
            error: false,
            errorMessage: "",
          },
          groupIdMaxLength: {
            value: data.GroupIdMaxLength,
            error: false,
            errorMessage: "",
          },
          groupIdMask: {
            value: data.GroupIdMask || "",
            error: false,
            errorMessage: "",
          },
          preAuthorizationNumberMinLength: {
            value: data.PreAuthorizationNumberMinLength,
            error: false,
            errorMessage: "",
          },
          preAuthorizationNumberMaxLength: {
            value: data.PreAuthorizationNumberMaxLength,
            error: false,
            errorMessage: "",
          },
          preAuthorizationNumberMask: {
            value: data.PreAuthorizationNumberMask || "",
            error: false,
            errorMessage: "",
          },
          isReferringPhysicianNameMandatory: {
            value: data.IsReferringPhysicianNameMandatory,
            error: false,
            errorMessage: "",
          },
          isReferringPhysicianNpiMandatory: {
            value: data.IsReferringPhysicianNpiMandatory,
            error: false,
            errorMessage: "",
          },
          isAdvancedBeneficiaryNoticeMandatory: {
            value: data.IsAdvancedBeneficiaryNoticeMandatory,
            error: false,
            errorMessage: "",
          },
          isSurgeryDateMandatory: {
            value: data.IsSurgeryDateMandatory,
            error: false,
            errorMessage: "",
          },
          companyCategoryIds: {
            value: data.InsurancePlanCompanyCategoryAvailabilities.map(
              (item: SelectOption) => {
                return item.Id;
              }
            ),
            error: false,
            errorMessage: "",
          },
          storeIds: {
            value: data.InsurancePlanStoreAvailabilities.map(
              (item: SelectOption) => {
                return item.Id;
              }
            ),
            error: false,
            errorMessage: "",
          },
          taxEntityIds: {
            value: data.InsurancePlanTaxEntityAvailabilities.map(
              (item: SelectOption) => {
                return item.Id;
              }
            ),
            error: false,
            errorMessage: "",
          },
          dmaIds: {
            value: data.InsurancePlanDmaAvailabilities.map(
              (item: SelectOption) => {
                return item.Id;
              }
            ),
            error: false,
            errorMessage: "",
          },
          planPatientResponsibility:
            data.PlanPatientResponsibilities.length > 0
              ? data.PlanPatientResponsibilities.map(
                  (pprItem: PlanPatientResponsibilitiesDTO) => {
                    return {
                      id: {
                        value: pprItem.Id ? pprItem.Id : 0,
                      },
                      isNew: {
                        value: pprItem.Id ? false : true,
                      },
                      discountValue: {
                        ...formValues.planPatientResponsibility[0][
                          "discountValue"
                        ],
                        value: pprItem?.DiscountValue
                          ? pprItem?.DiscountValue
                          : null,
                      },
                      discountTypeId: {
                        ...formValues.planPatientResponsibility[0][
                          "discountTypeId"
                        ],
                        value: pprItem?.DiscountType
                          ? pprItem?.DiscountType?.Id
                          : null,
                      },
                      productTypeId: {
                        ...formValues.planPatientResponsibility[0][
                          "productTypeId"
                        ],
                        value: pprItem?.ProductType
                          ? pprItem?.ProductType?.Id
                          : null,
                      },
                      productGroupId: {
                        ...formValues.planPatientResponsibility[0][
                          "productGroupId"
                        ],
                        value: pprItem?.ProductGroup
                          ? pprItem?.ProductGroup?.Id
                          : null,
                      },
                      masterProductId: {
                        ...formValues.planPatientResponsibility[0][
                          "masterProductId"
                        ],
                        value: pprItem?.MasterProduct
                          ? pprItem?.MasterProduct?.Id
                          : null,
                      },
                    };
                  }
                )
              : formValues.planPatientResponsibility,
        });
        setInitialMasterProductData(
          data?.PlanPatientResponsibilities?.map((pprItem: any) => {
            return pprItem.MasterProduct;
          })
        );
        getInsuranceCarrierDetails(data.InsuranceCarrier.Id);
        setStoreSelectedOptions(data.InsurancePlanStoreAvailabilities);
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

  const getInsuranceCarrierDetails = async (id: number) => {
    GetInsuranceCarrierById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceCarrierDetails({
          ...insuranceCarrierDetails,
          Id: data?.Id,
          Code: data?.Code,
          Description: data?.Description,
          CarrierType: data?.IsVisionCarrier ? "Vision" : "Health",
          IsGroupIdMandatory: data?.IsGroupIdMandatory,
          IsMemberIdMandatory: data?.IsMemberIdMandatory,
          IsBillingAddressRequired: data?.IsBillingAddressRequired,
          IsEmployerNameMandatory: data?.IsEmployerNameMandatory,
          IsExamAuthorizationRequired: data?.IsExamAuthorizationRequired,
          IsMaterialAuthorizationRequired:
            data?.IsMaterialAuthorizationRequired,
        });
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

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const addNewInsurancePlan = async (data: InsurancePlanData) => {
    SaveInsurancePlan(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (getInsurancePlansData) {
          getInsurancePlansData();
        }
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const editInsurancePlan = async (data: InsurancePlanData) => {
    UpdateInsurancePlan(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (getInsurancePlansData) {
          getInsurancePlansData();
        }
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const validateFormData = () => {
    let newFormValues = { ...formValues };
    let isFormValid = true;
    const { planPatientResponsibility } = newFormValues;
    const newPlanPatientRespErrors = [...planPatientRespError];
    const newPlanPatientResponsibility = [...planPatientResponsibility];
    const seenCombinations = new Set();
    if (!formValues.description.value) {
      newFormValues = {
        ...newFormValues,
        description: {
          ...newFormValues.description,
          error: true,
        },
      };
      isFormValid = false;
    } else if (
      formValues.description.value.length > FormValidationCharLimit.DESCRIPTION
    ) {
      newFormValues = {
        ...newFormValues,
        description: {
          ...newFormValues.description,
          error: true,
          errorMessage: AddNewPlanConstants.ERROR.DESCRIPTION_LENGTH,
        },
      };
      isFormValid = false;
    }
    if (!formValues.code.value) {
      newFormValues = {
        ...newFormValues,
        code: {
          ...newFormValues.code,
          error: true,
        },
      };
      isFormValid = false;
    } else if (formValues.code.value.length > FormValidationCharLimit.CODE) {
      newFormValues = {
        ...newFormValues,
        code: {
          ...newFormValues.code,
          error: true,
          errorMessage: AddNewPlanConstants.ERROR.CODE_LENGTH,
        },
      };
      isFormValid = false;
    }
    if (!formValues.webName.value) {
      newFormValues = {
        ...newFormValues,
        webName: {
          ...newFormValues.webName,
          error: true,
        },
      };
      isFormValid = false;
    } else if (
      formValues.webName.value.length > FormValidationCharLimit.WEB_NAME
    ) {
      newFormValues = {
        ...newFormValues,
        webName: {
          ...newFormValues.webName,
          error: true,
          errorMessage: AddNewPlanConstants.ERROR.WEB_NAME_LENGTH,
        },
      };
      isFormValid = false;
    }
    if (formValues.isStantonAccess.value && !formValues.imageUrl.value) {
      newFormValues = {
        ...newFormValues,
        imageUrl: {
          ...newFormValues.imageUrl,
          error: true,
        },
      };
      isFormValid = false;
    }
    if (
      (formValues.memberIdMinLength.value ||
        formValues.memberIdMaxLength.value ||
        formValues.memberIdMask.value) &&
      (!formValues.memberIdMinLength.value ||
        !formValues.memberIdMaxLength.value ||
        !formValues.memberIdMask.value)
    ) {
      if (!formValues.memberIdMinLength.value) {
        newFormValues = {
          ...newFormValues,
          memberIdMinLength: {
            ...newFormValues.memberIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.memberIdMaxLength.value) {
        newFormValues = {
          ...newFormValues,
          memberIdMaxLength: {
            ...newFormValues.memberIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.memberIdMask.value) {
        newFormValues = {
          ...newFormValues,
          memberIdMask: {
            ...newFormValues.memberIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      isFormValid = false;
    } else {
      if (
        formValues.memberIdMinLength.value &&
        Number(formValues.memberIdMinLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMinLength: {
            ...newFormValues.memberIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.memberIdMaxLength.value &&
        Number(formValues.memberIdMaxLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMaxLength: {
            ...newFormValues.memberIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.memberIdMinLength.value &&
        formValues.memberIdMaxLength.value &&
        Number(formValues.memberIdMinLength.value) >
          Number(formValues.memberIdMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMinLength: {
            ...newFormValues.memberIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_COMPARISION,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.memberIdMaxLength.value &&
        formValues.memberIdMinLength.value &&
        Number(formValues.memberIdMaxLength.value) <
          Number(formValues.memberIdMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMaxLength: {
            ...newFormValues.memberIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_COMPARISION,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.memberIdMinLength.value &&
        formValues.memberIdMask.value &&
        Number(formValues.memberIdMask.value.length) <
          Number(formValues.memberIdMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMask: {
            ...newFormValues.memberIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MIN,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.memberIdMaxLength.value &&
        formValues.memberIdMask.value &&
        Number(formValues.memberIdMask.value.length) >
          Number(formValues.memberIdMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          memberIdMask: {
            ...newFormValues.memberIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MAX,
          },
        };
        isFormValid = false;
      }
    }

    if (
      (formValues.groupIdMinLength.value ||
        formValues.groupIdMaxLength.value ||
        formValues.groupIdMask.value) &&
      (!formValues.groupIdMinLength.value ||
        !formValues.groupIdMaxLength.value ||
        !formValues.groupIdMask.value)
    ) {
      if (!formValues.groupIdMinLength.value) {
        newFormValues = {
          ...newFormValues,
          groupIdMinLength: {
            ...newFormValues.groupIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.groupIdMaxLength.value) {
        newFormValues = {
          ...newFormValues,
          groupIdMaxLength: {
            ...newFormValues.groupIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.groupIdMask.value) {
        newFormValues = {
          ...newFormValues,
          groupIdMask: {
            ...newFormValues.groupIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      isFormValid = false;
    } else {
      if (
        formValues.groupIdMinLength.value &&
        Number(formValues.groupIdMinLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMinLength: {
            ...newFormValues.groupIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.groupIdMaxLength.value &&
        Number(formValues.groupIdMaxLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMaxLength: {
            ...newFormValues.groupIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.groupIdMinLength.value &&
        formValues.groupIdMaxLength.value &&
        Number(formValues.groupIdMinLength.value) >
          Number(formValues.groupIdMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMinLength: {
            ...newFormValues.groupIdMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_COMPARISION,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.groupIdMaxLength.value &&
        formValues.groupIdMinLength.value &&
        Number(formValues.groupIdMaxLength.value) <
          Number(formValues.groupIdMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMaxLength: {
            ...newFormValues.groupIdMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_COMPARISION,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.groupIdMinLength.value &&
        formValues.groupIdMask.value &&
        Number(formValues.groupIdMask.value.length) <
          Number(formValues.groupIdMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMask: {
            ...newFormValues.groupIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MIN,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.groupIdMaxLength.value &&
        formValues.groupIdMask.value &&
        Number(formValues.groupIdMask.value.length) >
          Number(formValues.groupIdMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          groupIdMask: {
            ...newFormValues.groupIdMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MAX,
          },
        };
        isFormValid = false;
      }
    }
    if (
      (formValues.preAuthorizationNumberMinLength.value ||
        formValues.preAuthorizationNumberMaxLength.value ||
        formValues.preAuthorizationNumberMask.value) &&
      (!formValues.preAuthorizationNumberMinLength.value ||
        !formValues.preAuthorizationNumberMaxLength.value ||
        !formValues.preAuthorizationNumberMask.value)
    ) {
      if (!formValues.preAuthorizationNumberMinLength.value) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMinLength: {
            ...newFormValues.preAuthorizationNumberMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.preAuthorizationNumberMaxLength.value) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMaxLength: {
            ...newFormValues.preAuthorizationNumberMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      if (!formValues.preAuthorizationNumberMask.value) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMask: {
            ...newFormValues.preAuthorizationNumberMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_FIELD,
          },
        };
      }
      isFormValid = false;
    } else {
      if (
        formValues.preAuthorizationNumberMinLength.value &&
        Number(formValues.preAuthorizationNumberMinLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMinLength: {
            ...newFormValues.preAuthorizationNumberMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.preAuthorizationNumberMaxLength.value &&
        Number(formValues.preAuthorizationNumberMaxLength.value) <= 0
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMaxLength: {
            ...newFormValues.preAuthorizationNumberMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_LENGTH,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.preAuthorizationNumberMinLength.value &&
        formValues.preAuthorizationNumberMaxLength.value &&
        Number(formValues.preAuthorizationNumberMinLength.value) >
          Number(formValues.preAuthorizationNumberMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMinLength: {
            ...newFormValues.preAuthorizationNumberMinLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MIN_COMPARISION,
          },
        };
        isFormValid = false;
      }
      if (
        formValues.preAuthorizationNumberMaxLength.value &&
        formValues.preAuthorizationNumberMinLength.value &&
        Number(formValues.preAuthorizationNumberMaxLength.value) <
          Number(formValues.preAuthorizationNumberMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMaxLength: {
            ...newFormValues.preAuthorizationNumberMaxLength,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MAX_COMPARISION,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.preAuthorizationNumberMinLength.value &&
        formValues.preAuthorizationNumberMask.value &&
        Number(formValues.preAuthorizationNumberMask.value.length) <
          Number(formValues.preAuthorizationNumberMinLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMask: {
            ...newFormValues.preAuthorizationNumberMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MIN,
          },
        };
        isFormValid = false;
      }

      if (
        formValues.preAuthorizationNumberMaxLength.value &&
        formValues.preAuthorizationNumberMask.value &&
        Number(formValues.preAuthorizationNumberMask.value.length) >
          Number(formValues.preAuthorizationNumberMaxLength.value)
      ) {
        newFormValues = {
          ...newFormValues,
          preAuthorizationNumberMask: {
            ...newFormValues.preAuthorizationNumberMask,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.MASK_LENGTH_MAX,
          },
        };
        isFormValid = false;
      }
    }

    if (
      formValues.companyCategoryIds.value.length === 0 &&
      formValues.storeIds.value.length === 0 &&
      formValues.taxEntityIds.value.length === 0 &&
      formValues.dmaIds.value.length === 0
    ) {
      setAvailabilityError({
        error: true,
        errorMessage: AddNewPlanConstants.ERROR.AVAILABILITY,
      });
      isFormValid = false;
    }

    const hasNonNullValue = newPlanPatientResponsibility.some((obj) =>
      Object.entries(obj)
        .filter(([key]) => key !== "id" && key !== "isNew")
        .some(([, field]) => {
          const value = field.value;
          return (
            (typeof value === "string" && value !== "") ||
            (typeof value === "number" && value !== null) ||
            (typeof value === "boolean" && value !== null)
          );
        })
    );
    if (hasNonNullValue) {
      newPlanPatientResponsibility.forEach((plan, index) => {
        const hasAtLeastOneProductField = [
          plan.masterProductId.value,
          plan.productGroupId.value,
          plan.productTypeId.value,
        ].some((value) => {
          return (
            (typeof value === "string" && value !== "") ||
            (typeof value === "number" && value !== null) ||
            (typeof value === "boolean" && value !== null)
          );
        });

        const combinationKey = `${plan.masterProductId.value || "null"}-${
          plan.productGroupId.value || "null"
        }-${plan.productTypeId.value || "null"}`;

        if (!hasAtLeastOneProductField) {
          newPlanPatientRespErrors[index] = {
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.ATLEAST_ONE_PRODUCT_FIELD,
          };
          isFormValid = false;
        } else {
          newPlanPatientRespErrors[index] = { error: false, errorMessage: "" };
        }

        if (seenCombinations.has(combinationKey)) {
          newPlanPatientRespErrors[index] = {
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.DUPLICATE_COMB,
          };
          isFormValid = false;
        } else {
          seenCombinations.add(combinationKey);
        }

        if (!plan.discountTypeId.value) {
          plan.discountTypeId = {
            ...plan.discountTypeId,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.DISCOUNT_TYPE_ID,
          };
          isFormValid = false;
        }

        if (plan.discountValue.value === null) {
          plan.discountValue = {
            ...plan.discountValue,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.DISCOUNT_VALUE,
          };
          isFormValid = false;
        } else if (plan.discountValue.value <= 0) {
          plan.discountValue = {
            ...plan.discountValue,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.DISCOUNT_VALUE_MIN,
          };
          isFormValid = false;
        } else if (plan.discountValue.value > 100) {
          plan.discountValue = {
            ...plan.discountValue,
            error: true,
            errorMessage: AddNewPlanConstants.ERROR.DISCOUNT_VALUE_PERCENTAGE,
          };
          isFormValid = false;
        }
      });
    }

    setPlanPatientRespError(newPlanPatientRespErrors);
    newFormValues = {
      ...newFormValues,
      planPatientResponsibility: newPlanPatientResponsibility,
    };
    setFormValues(newFormValues);

    return isFormValid;
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isFormValid = validateFormData();
    if (!isFormValid) {
      return;
    }

    const PlanPatientRespValues = formValues.planPatientResponsibility.map(
      (item) => ({
        Id: item.isNew.value ? 0 : item.id.value,
        ProductTypeId: item.productTypeId.value as number,
        DiscountTypeId: item.discountTypeId.value as number,
        DiscountValue: item.discountValue.value as number,
        ProductGroupId: item.productGroupId.value as number,
        MasterProductId: item.masterProductId.value as number,
      })
    );

    const newPlanData: InsurancePlanData = {
      id: 0,
      insuranceCarrierId: insuranceCarrierDetails?.Id as number,
      description: formValues.description.value,
      code: formValues.code.value,
      webName: formValues.webName.value,
      isStantonAccess: formValues.isStantonAccess.value,
      imageUrl: formValues.imageUrl.value ? formValues.imageUrl.value : null,
      isWebExport: formValues.isWebExport.value,
      allowMoreThanOnePair: formValues.allowMoreThanOnePair.value,
      isDiscounted: formValues.isDiscounted.value,
      isGroupIdMandatory: formValues.isGroupIdMandatory.value,
      isMemberIdMandatory: formValues.isMemberIdMandatory.value,
      IsBillingAddressRequired: formValues.IsBillingAddressRequired.value,
      isExamAuthorizationRequired: formValues.isExamAuthorizationRequired.value,
      isMaterialAuthorizationRequired:
        formValues.isMaterialAuthorizationRequired.value,
      isEmployerNameMandatory: formValues.isEmployerNameMandatory.value,
      memberIdMinLength: formValues.memberIdMinLength.value,
      memberIdMaxLength: formValues.memberIdMaxLength.value,
      memberIdMask:
        formValues.memberIdMask.value === ""
          ? null
          : formValues.memberIdMask.value,
      groupIdMinLength: formValues.groupIdMinLength.value,
      groupIdMaxLength: formValues.groupIdMaxLength.value,
      groupIdMask:
        formValues.groupIdMask.value === ""
          ? null
          : formValues.groupIdMask.value,
      preAuthorizationNumberMinLength:
        formValues.preAuthorizationNumberMinLength.value,
      preAuthorizationNumberMaxLength:
        formValues.preAuthorizationNumberMaxLength.value,
      preAuthorizationNumberMask:
        formValues.preAuthorizationNumberMask.value === ""
          ? null
          : formValues.preAuthorizationNumberMask.value,
      isReferringPhysicianNameMandatory:
        formValues.isReferringPhysicianNameMandatory.value,
      isReferringPhysicianNpiMandatory:
        formValues.isReferringPhysicianNpiMandatory.value,
      isAdvancedBeneficiaryNoticeMandatory:
        formValues.isAdvancedBeneficiaryNoticeMandatory.value,
      isSurgeryDateMandatory: formValues.isSurgeryDateMandatory.value,
      companyCategoryIds: formValues.companyCategoryIds.value,
      storeIds: formValues.storeIds.value,
      taxEntityIds: formValues.taxEntityIds.value,
      dmaIds: formValues.dmaIds.value,
      PlanPatientResponsibilities: PlanPatientRespValues,
    };
    if (isInEditMode && editPlanId) {
      editInsurancePlan({ ...newPlanData, id: editPlanId });
    } else {
      addNewInsurancePlan(newPlanData);
    }
  };

  useEffect(() => {
    if (isInEditMode && editPlanId) {
      getInsurancePlanDetails(editPlanId);
    }
  }, [isInEditMode, editPlanId]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {isInEditMode ? "Edit Plan" : "Add New Plan"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-plan-modal-close-button"
          onClick={handleClose}
          aria-label="close"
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
        data-testid="add-new-plan-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <PlanDetails
              formValues={formValues}
              setFormValues={setFormValues}
              handleTextFieldChange={handleTextFieldChange}
              handleCheckboxChange={handleCheckboxChange}
            />
            <InsuranceCarrierDetails
              formValues={formValues}
              insuranceCarrier={insuranceCarrierDetails}
              setFormValues={setFormValues}
              handleCheckboxChange={handleCheckboxChange}
              isInEditMode={isInEditMode}
            />
          </div>
          <div className={style.formRowContainer}>
            <InsuranceMasking
              formValues={formValues}
              setFormValues={setFormValues}
              handleTextFieldChange={handleTextFieldChange}
            />
            <MandatoryFieldSettingsATTOO
              formValues={formValues}
              setFormValues={setFormValues}
              handleCheckboxChange={handleCheckboxChange}
            />
          </div>

          <InsurancePlanAvailability
            formValues={formValues}
            setFormValues={setFormValues}
            isInEditMode={isInEditMode}
            storeSelectedOptions={storeSelectedOptions}
            availabilityError={availabilityError}
            setAvailabilityError={setAvailabilityError}
          />
          <PlanPatientResponsibility
            formValues={formValues}
            setFormValues={setFormValues}
            initialMasterProductData={initialMasterProductData}
            planPatientRespError={planPatientRespError}
            setPlanPatientRespError={setPlanPatientRespError}
          />
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={addButtonDisabled}
          data-testid="add-new-plan-submit-button"
        >
          {isInEditMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
}

export default AddNewPlan;
