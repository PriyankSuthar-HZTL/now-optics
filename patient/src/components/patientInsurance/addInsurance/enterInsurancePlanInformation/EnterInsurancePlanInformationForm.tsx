import {
  AlertColor,
  Autocomplete,
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import style from "./EnterInsurancePlanInformationForm.module.scss";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { selectCarrierOptions } from "@/constants/patientInsurance.constants";
import { FunctionComponent, useEffect, useState } from "react";
import {
  AddInsurance,
  GetBenefitSheetByInsurancePlanId,
  GetInsuranceById,
  GetInsuranceCarrierCredentialByInsuranceCarrierAndStore,
  GetInsuranceCarrierExpirationDate,
  GetInsurancePlansByCarrierId,
  UpdateInsurance,
  getInsuranceCarriersByStoreId,
} from "@/service/insurance.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../constants/patientInsurance.constants";
import {
  DEBOUNCE_TIME,
  NUMBER_OF_SEARCH_RECORD,
  SNACKBAR_COLOR_TYPE,
  isNameValidRegex,
  isSearchValidRegex,
} from "@root/host/src/constants/common.constants";
import { GetAllRelationshipsTypes } from "@root/host/src/service/common.service";
import { RelationTypesOptionsDTO } from "@root/host/src/types/addPatientModal.types";
import {
  AddInsurancePayloadType,
  EditInsuranceDataDTO,
  EnterInsPlanInfoFormDTO,
  EnterInsPlanInfoFormProps,
  InsurancePlansDTO,
  PatientDatatype,
} from "@/types/Patient.types";
import dayjs from "dayjs";
import Image from "next/image";
import searchIcon from "@root/assets/Images/icons/searchIcon.svg";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import { nameFieldValidator } from "@root/host/src/utils/common.utils";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useDebounce } from "@/hooks/useDebounce";
import { useAppSelector } from "@root/host/src/store/useStore";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { getPatient } from "@/service/demographics.service";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { BillingAddressModalProps } from "@root/host/src/types/billingAddressModal.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const BillingAddressModal = dynamic(() => import("host/BillingAddressModal"), {
  ssr: false,
}) as FunctionComponent<BillingAddressModalProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const EnterInsurancePlanInformationForm = (
  props: EnterInsPlanInfoFormProps
) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const INITIAL_VALUE = {
    carrierType: {
      value: "",
      error: false,
      errorMessage: "",
    },
    insuranceCarrierType: {
      value: "",
      error: false,
      errorMessage: "",
    },
    insurancePlanType: {
      value: "",
      error: false,
      errorMessage: "",
    },
    relationshipType: {
      value: "0_false_Self",
      error: false,
      errorMessage: "",
    },
    expirationDate: {
      value: null,
      error: false,
      errorMessage: "",
    },
    memberId: {
      value: "",
      error: false,
      errorMessage: "",
    },
    groupId: {
      value: "",
      error: false,
      errorMessage: "",
    },
    materialAuthorization: {
      value: "",
      error: false,
      errorMessage: "",
    },
    examAuthorization: {
      value: "",
      error: false,
      errorMessage: "",
    },
    gender: {
      value: "",
      error: false,
      errorMessage: "",
    },
    employer: {
      value: "",
      error: false,
      errorMessage: "",
    },
    firstName: {
      value: "",
      error: false,
      errorMessage: "",
    },
    lastName: {
      value: "",
      error: false,
      errorMessage: "",
    },
    dob: {
      value: null,
      error: false,
      errorMessage: "",
    },
  };

  const RELATION_INITIAL_VALUE: RelationTypesOptionsDTO[] = [
    {
      Id: 0,
      IsReverseRelationship: false,
      Description: "Self",
    },
  ];
  const { showSnackBar } = useSnackBar();
  const [storeId, setStoreId] = useState<string | null>(null);
  const [insuranceCarrierOptions, setInsuranceCarrierOptions] = useState<
    InsurancePlansDTO[] | null
  >(null);
  const [insurancePlanOptions, setInsurancePlanOptions] = useState<
    InsurancePlansDTO[] | null
  >(null);
  const [relationTypesOptions, setRelationTypesOptions] = useState<
    RelationTypesOptionsDTO[]
  >(RELATION_INITIAL_VALUE);
  const [formValues, setFormValues] =
    useState<EnterInsPlanInfoFormDTO>(INITIAL_VALUE);
  const [insurancePlanSelected, setInsurancePlanSelected] =
    useState<InsurancePlansDTO>();
  const [loading, setLoading] = useState(false);
  const [allPatientsData, setAllPatientsData] = useState<PatientDatatype[]>([]);
  const [openAutocomplete, setOpenAutocomplete] = useState(false);
  const [primaryPatientId, setPrimaryPatientId] = useState<string>("");
  const [editInsuranceData, setEditInsuranceData] =
    useState<EditInsuranceDataDTO>();
  const [value, setValue] = useState<PatientDatatype | null>(
    allPatientsData[0]
  );
  const [fetchExpirationDate, setFetchExpirationDate] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, DEBOUNCE_TIME);
  const [genderOptions, setGenderOptions] = useState([]);
  const [isBillingAddressModalOpen, setIsBillingAddressModalOpen] =
    useState(false);

  useEffect(() => {
    setFormValues(INITIAL_VALUE);
  }, []);

  useEffect(() => {
    getSearchDataOfPatient(debouncedInputValue);
  }, [debouncedInputValue]);

  const dobMaxDate = new Date(
    dayjs().year() + 5,
    dayjs().month(),
    dayjs().date()
  );

  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );

  const getPatientInsuranceDataById = async (insuranceId: string) => {
    await GetInsuranceById(insuranceId)
      .then((res) => {
        setEditInsuranceData(res?.data?.Result);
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

  const getGenderOptions = async (type: string) => {
    getAllMasterLookupByType(type)
      .then((response: any) => {
        if (response?.status === 200) {
          setGenderOptions(response?.data?.Result);
        }
      })
      .catch((error: any) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPatientInformation = async (patientId: string) => {
    if (!patientId || isNaN(parseInt(patientId))) return;
    getPatient(parseInt(patientId))
      .then((response) => {
        const genderValue = response?.data?.Result?.GenderCode;
        setFormValues({
          ...formValues,
          gender: { value: genderValue, error: false, errorMessage: "" },
        });
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getGenderOptions("Gender");
    if (!props.rowDataEditForInsurance) {
      getPatientInformation(props.patientId);
    }
  }, []);

  useEffect(() => {
    props?.rowDataEditForInsurance &&
      getPatientInsuranceDataById(
        props?.rowDataEditForInsurance?.Id.toString()
      );
  }, [props?.rowDataEditForInsurance]);

  useEffect(() => {
    editInsuranceData &&
      setFormValues({
        carrierType: {
          value: editInsuranceData?.Type.toLowerCase(),
          error: false,
          errorMessage: "",
        },
        insuranceCarrierType: {
          value: editInsuranceData?.CarrierId.toString(),
          error: false,
          errorMessage: "",
        },
        insurancePlanType: {
          value: editInsuranceData?.PlanId.toString(),
          error: false,
          errorMessage: "",
        },
        relationshipType: {
          value: `${editInsuranceData?.RelationshipTypeId}_${editInsuranceData?.IsReverseRelationship}_${editInsuranceData?.RelationshipTypeName}`,
          error: false,
          errorMessage: ERROR_MESSAGE.RELATIONSHIP_TYPE,
        },
        expirationDate: {
          value: !props.isCopyInsurance
            ? dayjs(editInsuranceData?.ExpirationDate)
            : null,
          error: false,
          errorMessage: "",
        },
        memberId: {
          value: editInsuranceData?.MemberId,
          error: false,
          errorMessage: "",
        },
        groupId: {
          value: editInsuranceData?.GroupId,
          error: false,
          errorMessage: "",
        },
        materialAuthorization: {
          value: editInsuranceData?.PreAuthorizationNumberMaterial,
          error: false,
          errorMessage: "",
        },
        examAuthorization: {
          value: editInsuranceData?.PreAuthorizationNumberExam,
          error: false,
          errorMessage: "",
        },
        gender: {
          value: editInsuranceData?.Gender,
          error: false,
          errorMessage: "",
        },
        employer: {
          value: editInsuranceData?.EmployerName,
          error: false,
          errorMessage: "",
        },
        firstName: {
          value: editInsuranceData?.PolicyHolderFirstName
            ? editInsuranceData?.PolicyHolderFirstName
            : "",
          error: false,
          errorMessage: "",
        },
        lastName: {
          value: editInsuranceData?.PolicyHolderLastName
            ? editInsuranceData?.PolicyHolderLastName
            : "",
          error: false,
          errorMessage: "",
        },
        dob: {
          value: editInsuranceData?.PolicyHolderDob
            ? dayjs(editInsuranceData?.PolicyHolderDob)
            : null,
          error: false,
          errorMessage: "",
        },
      });
    if (props.isCopyInsurance && editInsuranceData?.PolicyHolderId) {
      setValue({
        FirstName: editInsuranceData?.PolicyHolderFirstName as string,
        LastName: editInsuranceData?.PolicyHolderLastName as string,
        Dob: editInsuranceData?.PolicyHolderDob as string,
        Id: editInsuranceData?.PolicyHolderId as number,
        Email: editInsuranceData?.PolicyHolderEmail as string,
        PhoneNumber: {
          IsdCode: editInsuranceData?.PolicyHolderPhone?.IsdCode as string,
          PhoneNumber: editInsuranceData?.PolicyHolderPhone
            ?.PhoneNumber as string,
        },
      });
      setPrimaryPatientId(
        editInsuranceData?.PolicyHolderId?.toString() as string
      );
    } else {
      setValue(null);
    }
    setPrimaryPatientId(
      editInsuranceData?.PolicyHolderId
        ? (editInsuranceData?.PolicyHolderId.toString() as string)
        : ""
    );
  }, [editInsuranceData]);

  const payload: AddInsurancePayloadType = {
    Id:
      editInsuranceData?.Id && !props.isCopyInsurance
        ? Number(editInsuranceData?.Id)
        : null,
    planId: Number(formValues.insurancePlanType.value),
    RelationshipTypeId:
      formValues.relationshipType.value.toString().split("_")[2] !== "Self"
        ? Number(formValues.relationshipType.value.toString().split("_")[0])
        : null,
    IsReverseRelationship:
      formValues.relationshipType.value.toString().split("_")[2] !== "Self"
        ? JSON.parse(formValues?.relationshipType?.value?.split("_")[1])
        : null,
    expirationDate: formValues.expirationDate.value?.format(
      "YYYY-MM-DD"
    ) as string,
    memberId: formValues.memberId.value ? formValues.memberId.value : "",
    groupId: formValues.groupId.value ? formValues.groupId.value : "",
    preAuthorizationNumberMaterial: formValues.materialAuthorization.value
      ? formValues.materialAuthorization.value
      : "",
    preAuthorizationNumberExam: formValues.examAuthorization.value
      ? formValues.examAuthorization.value
      : "",
    employerName: formValues.employer.value ? formValues.employer.value : "",
    Gender: formValues.gender.value ? formValues.gender.value : "",
    policyHolderFirstName: formValues.firstName.value
      ? formValues.firstName.value
      : "",
    policyHolderLastName: formValues.lastName.value
      ? formValues.lastName.value
      : "",
    policyHolderDob: formValues.dob.value
      ? formValues.dob.value?.format("YYYY-MM-DD")
      : "",
    patientId: Number(props.patientId),
    primaryPatientId: primaryPatientId
      ? Number(primaryPatientId)
      : formValues.relationshipType.value.toString().split("_")[2] === "Self"
      ? Number(props.patientId)
      : null,
    StoreId: storeId as string,
  };

  const addPatientInsurance = async (data: AddInsurancePayloadType) => {
    await AddInsurance(data)
      .then((res) => {
        if (
          insurancePlanSelected?.IsBillingAddressRequired &&
          !res.data.Result.IsBillingAddressExist
        ) {
          setIsBillingAddressModalOpen(true);
        } else {
          if (props.isAddInsuranceFromOrder) {
            props.handleClose && props.handleClose();
            props.setSnackBar &&
              props.setSnackBar(
                res.data?.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
          } else {
            props.setIsAddNewPlanSection && props.setIsAddNewPlanSection(false);
            showSnackBar(
              res.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
        }
      })
      .catch((err) => {
        if (props.isAddInsuranceFromOrder) {
          props.setSnackBar &&
            props.setSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
        } else {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  };

  const updatePatientInsurance = async (data: AddInsurancePayloadType) => {
    await UpdateInsurance(data)
      .then((res) => {
        props.setIsAddNewPlanSection && props.setIsAddNewPlanSection(false);
        showSnackBar(
          res.data?.SuccessMessage,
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
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    let isError = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (currentField === "carrierType" && currentValue === "") {
        newFormValues.carrierType.errorMessage = ERROR_MESSAGE.CARRIER_TYPE;
        newFormValues.carrierType.error = true;
        isError = true;
      } else if (
        newFormValues.carrierType.value &&
        currentField === "insuranceCarrierType" &&
        !currentValue
      ) {
        newFormValues.insuranceCarrierType.errorMessage =
          ERROR_MESSAGE.INSURANCE_CARRIER_TYPE;
        newFormValues.insuranceCarrierType.error = true;
        isError = true;
      } else if (
        newFormValues.insuranceCarrierType.value &&
        currentField === "insurancePlanType" &&
        !currentValue
      ) {
        newFormValues.insurancePlanType.errorMessage =
          ERROR_MESSAGE.INSURANCE_PLAN_TYPE;
        newFormValues.insurancePlanType.error = true;
        isError = true;
      } else if (
        newFormValues.insurancePlanType.value &&
        currentField === "expirationDate" &&
        currentValue === null
      ) {
        newFormValues.expirationDate.errorMessage =
          ERROR_MESSAGE.EXPIRATION_DATE;
        newFormValues.expirationDate.error = true;
        isError = true;
      } else if (
        newFormValues.insurancePlanType.value &&
        currentField === "expirationDate" &&
        currentValue !== ""
      ) {
        if (
          !dayjs(currentValue).isValid() ||
          (currentValue && currentValue < dayjs()) ||
          (currentValue && currentValue > dayjs(dobMaxDate))
        ) {
          newFormValues.expirationDate.errorMessage =
            ERROR_MESSAGE.INVALID_EXPIRATION_DATE;
          newFormValues.expirationDate.error = true;
          isError = true;
        }
      } else if (
        insurancePlanSelected?.IsMemberIdMandatory &&
        currentField === "memberId" &&
        !currentValue
      ) {
        newFormValues.memberId.errorMessage = ERROR_MESSAGE.MEMBER_ID;
        newFormValues.memberId.error = true;
        isError = true;
      } else if (
        insurancePlanSelected?.IsGroupIdMandatory &&
        currentField === "groupId" &&
        !currentValue
      ) {
        newFormValues.groupId.errorMessage = ERROR_MESSAGE.GROUP_ID;
        newFormValues.groupId.error = true;
        isError = true;
      } else if (
        insurancePlanSelected?.IsMaterialAuthorizationRequired &&
        currentField === "materialAuthorization" &&
        !currentValue
      ) {
        newFormValues.materialAuthorization.errorMessage =
          ERROR_MESSAGE.MATERIAL_AUTHORIZATION;
        newFormValues.materialAuthorization.error = true;
        isError = true;
      } else if (
        insurancePlanSelected?.IsExamAuthorizationRequired &&
        currentField === "examAuthorization" &&
        !currentValue
      ) {
        newFormValues.examAuthorization.errorMessage =
          ERROR_MESSAGE.EXAM_AUTHORIZATION;
        newFormValues.examAuthorization.error = true;
        isError = true;
      } else if (currentField === "gender" && !currentValue) {
        newFormValues.gender.errorMessage = ERROR_MESSAGE.GENDER;
        newFormValues.gender.error = true;
        isError = true;
      } else if (
        insurancePlanSelected?.IsEmployerNameMandatory &&
        currentField === "employer" &&
        !currentValue
      ) {
        newFormValues.employer.errorMessage = ERROR_MESSAGE.EMPLOYER;
        newFormValues.employer.error = true;
        isError = true;
      } else if (
        formValues.relationshipType.value.toString().split("_")[2] !== "Self" &&
        currentField === "firstName" &&
        !currentValue
      ) {
        newFormValues.firstName.errorMessage = ERROR_MESSAGE.FIRST_NAME;
        newFormValues.firstName.error = true;
        isError = true;
      } else if (currentField === "firstName" && currentValue !== "") {
        if ((currentValue as string)?.trim().length === 0) {
          newFormValues.firstName.errorMessage =
            ERROR_MESSAGE.INVALID_FIRSTNAME;
          newFormValues.firstName.error = true;
          isError = true;
        }
        if (
          !isNameValidRegex.test(nameFieldValidator(currentValue as string))
        ) {
          newFormValues.firstName.errorMessage =
            ERROR_MESSAGE.INVALID_FIRSTNAME;
          newFormValues.firstName.error = true;
          isError = true;
        }
      } else if (
        formValues.relationshipType.value.toString().split("_")[2] !== "Self" &&
        currentField === "lastName" &&
        !currentValue
      ) {
        newFormValues.lastName.errorMessage = ERROR_MESSAGE.LAST_NAME;
        newFormValues.lastName.error = true;
        isError = true;
      } else if (currentField === "lastName" && currentValue !== "") {
        if ((currentValue as string)?.trim().length === 0) {
          newFormValues.lastName.errorMessage = ERROR_MESSAGE.INVALID_LASTNAME;
          newFormValues.lastName.error = true;
          isError = true;
        }
        if (
          !isNameValidRegex.test(nameFieldValidator(currentValue as string))
        ) {
          newFormValues.lastName.errorMessage = ERROR_MESSAGE.INVALID_LASTNAME;
          newFormValues.lastName.error = true;
          isError = true;
        }
      } else if (
        formValues.relationshipType.value.toString().split("_")[2] !== "Self" &&
        currentField === "dob" &&
        currentValue === null
      ) {
        newFormValues.dob.errorMessage = ERROR_MESSAGE.DOB;
        newFormValues.dob.error = true;
        isError = true;
      } else if (
        formValues.relationshipType.value.toString().split("_")[2] !== "Self" &&
        currentField === "dob" &&
        currentValue !== ""
      ) {
        if (
          !dayjs(currentValue).isValid() ||
          (currentValue && currentValue > dayjs()) ||
          (currentValue && currentValue < dayjs(dobMinDate))
        ) {
          newFormValues.dob.errorMessage = ERROR_MESSAGE.INVALID_DOB;
          newFormValues.dob.error = true;
          isError = true;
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
    setFormValues(newFormValues);
    if (!isError) {
      if (props?.isCopyInsurance) {
        addPatientInsurance(payload);
      } else if (!editInsuranceData) {
        addPatientInsurance(payload);
      } else {
        updatePatientInsurance(payload);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name === "firstName" || name === "lastName") {
      setPrimaryPatientId("");
    }
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  useEffect(() => {
    const option = insurancePlanOptions?.filter(
      (plan) => plan.Id === Number(formValues.insurancePlanType.value)
    );
    if (option) {
      setInsurancePlanSelected(option[0]);
    }
  }, [formValues.insurancePlanType.value, insurancePlanOptions]);

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;

    if (name === "relationshipType") {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
        firstName: { value: "", error: false, errorMessage: "" },
        lastName: { value: "", error: false, errorMessage: "" },
        dob: { value: null, error: false, errorMessage: "" },
      });
      setPrimaryPatientId("");
      setValue(null);
      setInputValue("");
    } else if (name === "insurancePlanType") {
      const option = insurancePlanOptions?.filter(
        (plan) => plan.Id === Number(value)
      );
      let newFormValues = { ...formValues };
      newFormValues = {
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
      };
      if (option && !option[0]?.IsGroupIdMandatory) {
        newFormValues = {
          ...newFormValues,
          [name]: {
            ...newFormValues[name as keyof typeof formValues],
            value,
            error: false,
          },
          groupId: {
            value: "",
            error: false,
            errorMessage: "",
          },
        };
      }
      if (option && !option[0]?.IsExamAuthorizationRequired) {
        newFormValues = {
          ...newFormValues,
          [name]: {
            ...newFormValues[name as keyof typeof formValues],
            value,
            error: false,
          },
          examAuthorization: {
            value: "",
            error: false,
            errorMessage: "",
          },
        };
      }
      if (option && !option[0]?.IsMaterialAuthorizationRequired) {
        newFormValues = {
          ...newFormValues,
          [name]: {
            ...newFormValues[name as keyof typeof formValues],
            value,
            error: false,
          },
          materialAuthorization: {
            value: "",
            error: false,
            errorMessage: "",
          },
        };
      }
      if (option && !option[0]?.IsEmployerNameMandatory) {
        newFormValues = {
          ...newFormValues,
          [name]: {
            ...newFormValues[name as keyof typeof formValues],
            value,
            error: false,
          },
          employer: {
            value: "",
            error: false,
            errorMessage: "",
          },
        };
      }
      setFormValues(newFormValues);
    } else if (name === "insuranceCarrierType") {
      setFetchExpirationDate(true);
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
        insurancePlanType: { value: "", error: false, errorMessage: "" },
      });
    } else {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
      });
    }
  };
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

  const getAllInsuranceCarriers = (storeId: string, type: string) => {
    getInsuranceCarriersByStoreId(storeId, type)
      .then((res) => {
        setInsuranceCarrierOptions(res?.data?.Result);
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

  const getAllInsurancePlans = async (storeId: string, carrierId: string) => {
    await GetInsurancePlansByCarrierId(storeId, carrierId)
      .then((res) => {
        setInsurancePlanOptions(res?.data?.Result);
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

  const getAllRelationshipsForPatient = async () => {
    await GetAllRelationshipsTypes()
      .then((res) => {
        setRelationTypesOptions([
          ...relationTypesOptions,
          ...res?.data?.Result,
        ]);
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

  const getCarrierCrendentialInformation = async (
    carrierId: string,
    storeId: string
  ) => {
    await GetInsuranceCarrierCredentialByInsuranceCarrierAndStore(
      carrierId,
      storeId
    )
      .then((res) => {
        props.setCarrierLoginInfo &&
          props.setCarrierLoginInfo(res?.data?.Result);
      })
      .catch((err) => {
        props.setCarrierLoginInfo && props.setCarrierLoginInfo(null);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getInsuranceExpirationDateByCarrierId = async (
    carrierId: string,
    storeId: string
  ) => {
    await GetInsuranceCarrierExpirationDate(carrierId, storeId)
      .then((res) => {
        setFormValues({
          ...formValues,
          expirationDate: {
            value: dayjs(res.data.Result),
            error: false,
            errorMessage: "",
          },
        });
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

  const getSearchDataOfPatient = async (searchTerm?: string) => {
    setAllPatientsData([]);
    if (isSearchValidRegex.test(searchTerm as string)) {
      await GetPatientSearchData(
        nameFieldValidator(searchTerm as string),
        NUMBER_OF_SEARCH_RECORD
      )
        .then(({ data }) => {
          if (data && data.Result) {
            setAllPatientsData(data.Result);
          }
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const getBenefitSheetDataByInsurancePlan = async (
    insurancePlanId: string
  ) => {
    await GetBenefitSheetByInsurancePlanId(insurancePlanId)
      .then((res) => {
        props.setBenefitSheetData &&
          props.setBenefitSheetData(res?.data?.Result);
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

  const handlePatientSelectForAddRelation = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    patientData: PatientDatatype
  ) => {
    setValue(patientData);
    setPrimaryPatientId(patientData.Id.toString());
    setFormValues({
      ...formValues,
      firstName: {
        value: patientData.FirstName,
        error: false,
        errorMessage: "",
      },
      lastName: { value: patientData.LastName, error: false, errorMessage: "" },
      dob: { value: dayjs(patientData.Dob), error: false, errorMessage: "" },
    });
  };

  const handlePatientSearchCrossIconClick = () => {
    setValue(null);
    setInputValue("");
    setFormValues({
      ...formValues,
      firstName: { value: "", error: false, errorMessage: "" },
      lastName: { value: "", error: false, errorMessage: "" },
      dob: { value: null, error: false, errorMessage: "" },
    });
    setPrimaryPatientId("");
  };

  useEffect(() => {
    if (storeId !== null && formValues.carrierType.value !== "") {
      getAllInsuranceCarriers(storeId as string, formValues.carrierType.value);
    }
  }, [formValues.carrierType.value]);

  useEffect(() => {
    if (storeId !== null && formValues.insuranceCarrierType.value !== "") {
      getAllInsurancePlans(
        storeId as string,
        formValues.insuranceCarrierType.value
      );
      getCarrierCrendentialInformation(
        formValues.insuranceCarrierType.value,
        storeId as string
      );
    }
  }, [formValues.insuranceCarrierType.value]);

  useEffect(() => {
    if (
      storeId !== null &&
      formValues.insuranceCarrierType.value !== "" &&
      (fetchExpirationDate || props.isCopyInsurance)
    ) {
      getInsuranceExpirationDateByCarrierId(
        formValues.insuranceCarrierType.value,
        storeId as string
      );
    }
  }, [formValues.insuranceCarrierType.value, fetchExpirationDate]);

  useEffect(() => {
    if (formValues.insurancePlanType.value !== "") {
      getAllRelationshipsForPatient();
      getBenefitSheetDataByInsurancePlan(formValues.insurancePlanType.value);
    }
  }, [formValues.insurancePlanType.value]);

  return (
    <Box
      component="form"
      onSubmit={(e) => handleSubmit(e)}
      data-testid="form"
      noValidate
      sx={{ flexGrow: 1 }}
      className={style.enterInsPlanInfoFormContainer}
    >
      <Grid container spacing={2} className={style.formFields}>
        <Grid item xs={12} className={style.gridSection}>
          <label>Select Carrier*</label>
          <FormControl
            fullWidth
            className={style.selectSection}
            error={formValues.carrierType.error}
          >
            <Select
              id="carrierType"
              name="carrierType"
              data-testid="carrierType"
              displayEmpty
              defaultValue=""
              value={formValues.carrierType.value}
              onChange={handleSelectChange}
              disabled={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? true
                  : false
              }
              className={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? style.disabledInput
                  : ""
              }
              renderValue={(value) => {
                const option: any = selectCarrierOptions?.find(
                  ({ Id }) => Id === value
                );

                return value ? option?.label : "Select Carrier Type";
              }}
            >
              {selectCarrierOptions?.map((item: any, index) => {
                return (
                  <MenuItem key={index} value={item.value}>
                    {item.label}
                  </MenuItem>
                );
              })}
            </Select>
            <FormHelperText className={style.selectErrorText}>
              {formValues.carrierType.error &&
                formValues.carrierType.errorMessage}
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={6} className={style.gridSection}>
          <label>Carrier *</label>
          <FormControl
            fullWidth
            className={style.selectSection}
            error={formValues.insuranceCarrierType.error}
          >
            <Select
              id="insuranceCarrierType"
              name="insuranceCarrierType"
              data-testid="insuranceCarrierType"
              displayEmpty
              defaultValue=""
              className={
                (editInsuranceData &&
                  !props.rowDataEditForInsurance?.IsActive &&
                  !props.isCopyInsurance) ||
                !formValues.carrierType.value
                  ? style.disabledInput
                  : ""
              }
              disabled={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? true
                  : !formValues.carrierType.value
                  ? true
                  : false
              }
              value={formValues.insuranceCarrierType.value || ""}
              onChange={handleSelectChange}
              renderValue={(value) => {
                const option: any = insuranceCarrierOptions?.find(
                  ({ Id }) => Id === Number(value)
                );
                return value ? option?.Description : "Select";
              }}
            >
              {insuranceCarrierOptions?.map((item: any) => {
                return (
                  <MenuItem key={item.Id} value={item.Id}>
                    {item.Description}
                  </MenuItem>
                );
              })}
            </Select>
            <FormHelperText className={style.selectErrorText}>
              {formValues.insuranceCarrierType.error &&
                formValues.insuranceCarrierType.errorMessage}
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={6} className={style.gridSection}>
          <label>Plan *</label>
          <FormControl
            fullWidth
            className={style.selectSection}
            error={formValues.insurancePlanType.error}
          >
            <Select
              id="insurancePlanType"
              name="insurancePlanType"
              data-testid="insurancePlanType"
              defaultValue=""
              displayEmpty
              className={
                (editInsuranceData &&
                  !props.rowDataEditForInsurance?.IsActive &&
                  !props.isCopyInsurance) ||
                !formValues.insuranceCarrierType.value
                  ? style.disabledInput
                  : ""
              }
              disabled={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? true
                  : !formValues.insuranceCarrierType.value
                  ? true
                  : false
              }
              value={formValues.insurancePlanType.value || ""}
              onChange={handleSelectChange}
              renderValue={(value) => {
                const option: any = insurancePlanOptions?.find(
                  ({ Id }) => Id === Number(value)
                );
                return value ? option?.Description : "Select";
              }}
            >
              {insurancePlanOptions?.map((item: InsurancePlansDTO) => {
                return (
                  <MenuItem key={item.Id} value={item.Id}>
                    {item.Description}
                  </MenuItem>
                );
              })}
            </Select>
            <FormHelperText className={style.selectErrorText}>
              {formValues.insurancePlanType.error &&
                formValues.insurancePlanType.errorMessage}
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={6} className={style.gridSection}>
          <label>Relationship with Policyholder *</label>
          <FormControl
            fullWidth
            className={style.selectSection}
            error={formValues.relationshipType.error}
          >
            <Select
              id="relationshipType"
              name="relationshipType"
              data-testid="relationshipType"
              displayEmpty
              className={
                (editInsuranceData &&
                  !props.rowDataEditForInsurance?.IsActive &&
                  !props.isCopyInsurance) ||
                !formValues.insurancePlanType.value
                  ? style.disabledInput
                  : ""
              }
              disabled={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? true
                  : !formValues.insurancePlanType.value
                  ? true
                  : false
              }
              value={formValues.relationshipType.value}
              onChange={handleSelectChange}
              renderValue={(value) => {
                const option: any = relationTypesOptions?.find(
                  ({ Description }) =>
                    Description === value.toString().split("_")[2]
                );
                return value ? option?.Description : "Enter Relation";
              }}
            >
              {relationTypesOptions?.map((item: any, index) => {
                return (
                  <MenuItem
                    key={index}
                    value={`${item.Id}_${item.IsReverseRelationship}_${item.Description}`}
                  >
                    {item.Description}
                  </MenuItem>
                );
              })}
            </Select>
            <FormHelperText className={style.selectErrorText}>
              {formValues.relationshipType.error &&
                formValues.relationshipType.errorMessage}
            </FormHelperText>
          </FormControl>
        </Grid>
        <Grid item xs={6} className={style.dobPickerSection}>
          <label>Expiration Date *</label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              readOnly={false}
              className={style.textInput}
              disabled={
                editInsuranceData &&
                !props.rowDataEditForInsurance?.IsActive &&
                !props.isCopyInsurance
                  ? true
                  : !formValues.insurancePlanType.value
                  ? true
                  : false
              }
              value={formValues.expirationDate.value}
              minDate={dayjs()}
              maxDate={dayjs(dobMaxDate)}
              onChange={(newValue) =>
                setFormValues({
                  ...formValues,
                  expirationDate: {
                    value: newValue,
                    error: false,
                    errorMessage: formValues.expirationDate.errorMessage,
                  },
                })
              }
              slotProps={{
                textField: {
                  inputProps: {
                    "data-testid": "expiration-date",
                    placeholder: "Expiration Date",
                  },
                  InputProps: {
                    classes: {
                      root: `${
                        (editInsuranceData &&
                          !props.rowDataEditForInsurance?.IsActive &&
                          !props.isCopyInsurance) ||
                        !formValues.insurancePlanType.value
                          ? style.disabledInput
                          : ""
                      }`,
                    },
                  },
                  fullWidth: true,
                  error: formValues.expirationDate.error,
                  helperText:
                    formValues.expirationDate.error &&
                    formValues.expirationDate.errorMessage,
                },
              }}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>
            Member ID {insurancePlanSelected?.IsMemberIdMandatory && "*"}
          </label>
          <TextField
            margin="normal"
            required
            id="memberId"
            placeholder="Member ID"
            name="memberId"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? true
                : !insurancePlanSelected?.IsMemberIdMandatory
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  (editInsuranceData &&
                    !props.rowDataEditForInsurance?.IsActive &&
                    !props.isCopyInsurance) ||
                  !insurancePlanSelected?.IsMemberIdMandatory
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.memberId.value}
            onChange={handleChange}
            data-testid="member-id"
            error={formValues.memberId.error}
            helperText={
              formValues.memberId.error && formValues.memberId.errorMessage
            }
          />
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>
            Group ID {insurancePlanSelected?.IsGroupIdMandatory && "*"}
          </label>
          <TextField
            margin="normal"
            required
            id="groupId"
            placeholder="Group ID"
            name="groupId"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? true
                : !insurancePlanSelected?.IsGroupIdMandatory
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  (editInsuranceData &&
                    !props.rowDataEditForInsurance?.IsActive &&
                    !props.isCopyInsurance) ||
                  !insurancePlanSelected?.IsGroupIdMandatory
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.groupId.value}
            onChange={handleChange}
            data-testid="group-id"
            error={formValues.groupId.error}
            helperText={
              formValues.groupId.error && formValues.groupId.errorMessage
            }
          />
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>
            Material Authorization{" "}
            {insurancePlanSelected?.IsMaterialAuthorizationRequired && "*"}
          </label>
          <TextField
            margin="normal"
            required
            id="materialAuthorization"
            placeholder="Material Authorization"
            name="materialAuthorization"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? true
                : !insurancePlanSelected?.IsMaterialAuthorizationRequired
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  (editInsuranceData &&
                    !props.rowDataEditForInsurance?.IsActive &&
                    !props.isCopyInsurance) ||
                  !insurancePlanSelected?.IsMaterialAuthorizationRequired
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.materialAuthorization.value}
            onChange={handleChange}
            data-testid="material-authorization"
            error={formValues.materialAuthorization.error}
            helperText={
              formValues.materialAuthorization.error &&
              formValues.materialAuthorization.errorMessage
            }
          />
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>
            Exam Authorization{" "}
            {insurancePlanSelected?.IsExamAuthorizationRequired && "*"}
          </label>
          <TextField
            margin="normal"
            required
            id="examAuthorization"
            placeholder="Exam Authorization"
            name="examAuthorization"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? true
                : !insurancePlanSelected?.IsExamAuthorizationRequired
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  (editInsuranceData &&
                    !props.rowDataEditForInsurance?.IsActive &&
                    !props.isCopyInsurance) ||
                  !insurancePlanSelected?.IsExamAuthorizationRequired
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.examAuthorization.value}
            onChange={handleChange}
            data-testid="exam-authorization"
            error={formValues.examAuthorization.error}
            helperText={
              formValues.examAuthorization.error &&
              formValues.examAuthorization.errorMessage
            }
          />
        </Grid>
        <Grid item xs={6} className={style.genderSelect}>
          <label>Gender *</label>
          <FormControl
            fullWidth
            className={style.selectSection}
            error={formValues.gender.error}
          >
            <Select
              id="gender"
              name="gender"
              data-testid="gender"
              displayEmpty
              value={formValues.gender.value}
              onChange={handleSelectChange}
              renderValue={(value) => {
                const option: any = genderOptions?.find(
                  ({ Code }) => Code === value
                );
                return value ? option?.Description : "Select Gender";
              }}
            >
              {genderOptions?.map((item: any, index) => {
                return (
                  <MenuItem key={index} value={item.Code}>
                    {item.Description}
                  </MenuItem>
                );
              })}
            </Select>
            {formValues.gender.error && (
              <FormHelperText className={style.selectErrorText}>
                {formValues.gender.error && formValues.gender.errorMessage}
              </FormHelperText>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>
            Employer {insurancePlanSelected?.IsEmployerNameMandatory && "*"}
          </label>
          <TextField
            margin="normal"
            required
            id="employer"
            placeholder="Employer"
            name="employer"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? true
                : !insurancePlanSelected?.IsEmployerNameMandatory
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  (editInsuranceData &&
                    !props.rowDataEditForInsurance?.IsActive &&
                    !props.isCopyInsurance) ||
                  !insurancePlanSelected?.IsEmployerNameMandatory
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.employer.value}
            onChange={handleChange}
            data-testid="employer"
            error={formValues.employer.error}
            helperText={
              formValues.employer.error && formValues.employer.errorMessage
            }
          />
        </Grid>
        <Grid item xs={12} className={style.searchSection}>
          <Autocomplete
            inputValue={value ? value?.FirstName : inputValue}
            options={allPatientsData}
            open={openAutocomplete}
            onOpen={() => {
              setOpenAutocomplete(true);
            }}
            onClose={() => {
              setOpenAutocomplete(false);
            }}
            noOptionsText={"No Records Found"}
            getOptionLabel={(option) => option.FirstName}
            filterOptions={(options, state) => options}
            disabled={
              editInsuranceData &&
              !props.isCopyInsurance &&
              !props.rowDataEditForInsurance?.IsActive
                ? true
                : formValues.relationshipType.value.toString().split("_")[2] ===
                  "Self"
                ? true
                : value
                ? true
                : false
            }
            onInputChange={(event, newInputValue, reason) => {
              if (reason === "input") {
                setInputValue(newInputValue);
              }
            }}
            renderOption={(props, option) => (
              <div key={option.Id}>
                <Box
                  component="li"
                  className={style.searchOption}
                  key={option.Id}
                  data-testid="search-option-dropdown"
                  onClick={(e) => {
                    setOpenAutocomplete(false);
                    handlePatientSelectForAddRelation(e, option);
                  }}
                >
                  <Grid container spacing={2}>
                    <Grid item xs={9}>
                      <Box className={style.optionText}>
                        <div className={style.nameSection}>
                          <span
                            className={style.namePart}
                          >{`${option.FirstName} ${option.LastName} - #${option.Id}`}</span>
                          <span
                            className={style.emailPart}
                          >{`${option.Email} | ${option.PhoneNumber.PhoneNumber}`}</span>
                        </div>
                      </Box>
                    </Grid>
                    <Grid item xs={3}>
                      <Box className={style.optionText}>
                        <span className={style.emailPart}>
                          DOB: {dayjs(option.Dob).format("MM/DD/YYYY")}
                        </span>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
                <Divider className={style.lineColor} />
              </div>
            )}
            renderTags={() => null}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Search Insured Profile"
                className={style.textInput}
                InputProps={{
                  ...params.InputProps,
                  classes: {
                    root: `${
                      (editInsuranceData?.Id &&
                        !props.isCopyInsurance &&
                        !props.rowDataEditForInsurance?.IsActive) ||
                      value ||
                      formValues.relationshipType.value
                        .toString()
                        .split("_")[2] === "Self"
                        ? style.disabledInput
                        : ""
                    }`,
                  },
                  endAdornment: (
                    <>
                      {value ? (
                        <div
                          className={style.closeIconWrapper}
                          onClick={handlePatientSearchCrossIconClick}
                          data-testid="close-icon"
                        >
                          <IconSVG
                            width="14"
                            height="15"
                            viewBox="0 0 20 20"
                            fill="#4d4d4d"
                            name="modal_cross"
                          />
                        </div>
                      ) : null}
                      <Image
                        src={searchIcon}
                        width={14}
                        height={15}
                        alt="search-icon"
                        style={{ marginRight: "-20px" }}
                      />
                    </>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={6} className={style.textFieldSection}>
          <label>Policyholder First Name *</label>
          <TextField
            margin="normal"
            required
            id="firstName"
            placeholder="Policyholder First Name"
            name="firstName"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              formValues.relationshipType.value.toString().split("_")[2] ===
              "Self"
                ? true
                : value
                ? true
                : false
            }
            InputProps={{
              classes: {
                root: `${
                  value ||
                  formValues.relationshipType.value.toString().split("_")[2] ===
                    "Self"
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
            value={formValues.firstName.value}
            onChange={handleChange}
            data-testid="first-name"
            error={formValues.firstName.error}
            helperText={
              formValues.firstName.error && formValues.firstName.errorMessage
            }
          />
        </Grid>

        <Grid item xs={6} className={style.textFieldSection}>
          {" "}
          <label>Policyholder Last Name *</label>
          <TextField
            margin="normal"
            required
            id="lastName"
            placeholder="Policyholder Last Name"
            name="lastName"
            fullWidth
            inputProps={{
              maxLength: 100,
            }}
            className={style.textInput}
            disabled={
              formValues.relationshipType.value.toString().split("_")[2] ===
              "Self"
                ? true
                : value
                ? true
                : false
            }
            value={formValues.lastName.value}
            onChange={handleChange}
            data-testid="last-name"
            error={formValues.lastName.error}
            helperText={
              formValues.lastName.error && formValues.lastName.errorMessage
            }
            InputProps={{
              classes: {
                root: `${
                  value ||
                  formValues.relationshipType.value.toString().split("_")[2] ===
                    "Self"
                    ? style.disabledInput
                    : ""
                }`,
              },
            }}
          />
        </Grid>
        <Grid item xs={6} className={style.dobPickerSection}>
          <label>Policyholder Date of Birth *</label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              readOnly={false}
              className={`${style.textInput} ${style.dobPicker}`}
              disabled={
                formValues.relationshipType.value.toString().split("_")[2] ===
                "Self"
                  ? true
                  : value
                  ? true
                  : false
              }
              value={formValues.dob.value}
              minDate={dayjs(dobMinDate)}
              maxDate={dayjs()}
              onChange={(newValue) => {
                setFormValues({
                  ...formValues,
                  dob: {
                    value: newValue,
                    error: false,
                    errorMessage: formValues.dob.errorMessage,
                  },
                });
                setPrimaryPatientId("");
              }}
              slotProps={{
                textField: {
                  inputProps: {
                    "data-testid": "policyholde-dob",
                    placeholder: "Policyholder Date of Birth",
                  },
                  InputProps: {
                    classes: {
                      root: `${
                        value ||
                        formValues.relationshipType.value
                          .toString()
                          .split("_")[2] === "Self"
                          ? style.disabledInput
                          : ""
                      }`,
                    },
                  },
                  error: formValues.dob.error,
                  helperText:
                    formValues.dob.error && formValues.dob.errorMessage,
                },
              }}
            />
          </LocalizationProvider>
        </Grid>
      </Grid>
      <Grid item maxWidth="100%">
        {!isCDC && (
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={
              editInsuranceData &&
              !props.rowDataEditForInsurance?.IsActive &&
              !props.isCopyInsurance
                ? `${style.addInsuranceBtnHide} rightAlignedActionBtn`
                : `${style.addInsuranceBtn} rightAlignedActionBtn`
            }
            data-testid="add-insurance-btn"
          >
            {editInsuranceData && !props.isCopyInsurance
              ? "Update Insurance"
              : "Add Insurance"}
          </Button>
        )}
      </Grid>
      {isBillingAddressModalOpen && (
        <PrimaryModal
          modalOpen={isBillingAddressModalOpen}
          setModalOpen={setIsBillingAddressModalOpen}
          modalInner={
            <BillingAddressModal
              setIsBillingAddressModalOpen={setIsBillingAddressModalOpen}
              patientId={props.patientId}
              setSnackBar={
                props.isAddInsuranceFromOrder ? props.setSnackBar : showSnackBar
              }
            />
          }
          cstmStyle={"billingAddressModal"}
        />
      )}
    </Box>
  );
};

export default EnterInsurancePlanInformationForm;
