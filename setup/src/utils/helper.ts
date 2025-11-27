import { allRequiredFields } from "@/constants/brand.constants";
import { allMarketingDmaRequiredFields } from "@/constants/marketingDma.constants";
import { allStoreDistrictRequiredFields } from "@/constants/storeDistrict.constants";
import {
  AddPayInformationArrayDTO,
  PayInformationFormDTO,
} from "@/types/PayInformation.types";
import { BrandFormProps, BrandFormResponse } from "@/types/common.types";
import { CommonDropdownDTO } from "@/types/userSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import dayjs from "dayjs";
import { brandValidation, districtValidation, marketingDmaValidation } from "./formValidation";
import { AddNewMarketingDmaFormDTO } from "@/types/marketingDma.types";
import { AddNewStoreDistrictFormDTO } from "@/types/storeDistrict.types";

export const getIdByDescription = (
  data: CommonDropdownDTO[],
  description: string
) => {
  const obj = data.find((item) => item.Description === description);
  if (obj) return obj?.Id;
  return -1;
};

export const getDescriptionById = (data: CommonDropdownDTO[], Id: number) => {
  const obj = data.find((item) => item.Id === Id);
  if (obj) return obj?.Description;
  return "";
};

export const getCodeById = (data: CommonDropdownDTO[], Id: number) => {
  const obj = data.find((item) => item.Id === Id);
  if (obj) return obj?.Code;
  return "All";
};

export const getRandomId = () => {
  return Math.floor(Math.random() * 100000) + 1;
};

export const getPayInformationArray = (
  data: AddPayInformationArrayDTO[],
  formFieldsPayInformation: PayInformationFormDTO,
  departmentDropdown: CommonDropdownDTO[],
  prtDropdown: CommonDropdownDTO[],
  dayOfWeekDropdown: CommonDropdownDTO[],
  storeId: number | undefined,
  storeCode: string | undefined
) => {

  const generatedId = getRandomId().toString();
  return [
    ...data,
    {
      Id: generatedId,
      StoreCode: storeCode ? storeCode : generatedId,
      StoreNumber: formFieldsPayInformation.store.value,
      DepartmentName: formFieldsPayInformation.department.value,
      PayRate: formFieldsPayInformation.payRate.value,
      PayRateType: formFieldsPayInformation.prt.value,
      BonusRatePerExam: formFieldsPayInformation.bonusRatePerExam.value,
      BonusExamLimit: formFieldsPayInformation.bonusExamLimit.value,
      MrsexamPayRate: formFieldsPayInformation.mrsexamPayRate.value,
      MrsexamAuditRate: formFieldsPayInformation.mrsexamAuditRate.value,
      MrsexamrateWhenAudited:
        formFieldsPayInformation.mrsexamrateWhenAudited.value,
      ClexamPayrate: formFieldsPayInformation.clexamPayrate.value,
      StartDate: formFieldsPayInformation.startDate.value,
      DayOfWeekName: formFieldsPayInformation.day.value,
      dayOfWeek: getIdByDescription(
        dayOfWeekDropdown,
        formFieldsPayInformation.day.value
      ),
      doctorDeptId: getIdByDescription(
        departmentDropdown,
        formFieldsPayInformation.department.value
      ),
      payRateTypeId: getIdByDescription(
        prtDropdown,
        formFieldsPayInformation.prt.value
      ),
      storeId: storeId ? storeId : 0,
    },
  ];
};

export const getPayInformationArrayForEditSync = (
  data: AddPayInformationArrayDTO[],
  formFieldsPayInformation: PayInformationFormDTO,
  departmentDropdown: CommonDropdownDTO[],
  prtDropdown: CommonDropdownDTO[],
  dayOfWeekDropdown: CommonDropdownDTO[],
  Id: number,
  storeId: number | undefined,
  storeCode: string
) => {
  
  const updatedData = data.map((item) => {
    if (item.Id === Id) {
      return {
        Id: item.Id,
        StoreCode: storeCode !== Id.toString() ? storeCode : Id.toString(),
        StoreNumber: formFieldsPayInformation.store.value,
        DepartmentName: formFieldsPayInformation.department.value,
        PayRate: formFieldsPayInformation.payRate.value,
        PayRateType: formFieldsPayInformation.prt.value,
        BonusRatePerExam: formFieldsPayInformation.bonusRatePerExam.value,
        BonusExamLimit: formFieldsPayInformation.bonusExamLimit.value,
        MrsexamPayRate: formFieldsPayInformation.mrsexamPayRate.value,
        MrsexamAuditRate: formFieldsPayInformation.mrsexamAuditRate.value,
        MrsexamrateWhenAudited:
          formFieldsPayInformation.mrsexamrateWhenAudited.value,
        ClexamPayrate: formFieldsPayInformation.clexamPayrate.value,
        StartDate: formFieldsPayInformation.startDate.value,
        DayOfWeekName: formFieldsPayInformation.day.value,
        dayOfWeek: getIdByDescription(
          dayOfWeekDropdown,
          formFieldsPayInformation.day.value
        ),
        doctorDeptId: getIdByDescription(
          departmentDropdown,
          formFieldsPayInformation.department.value
        ),
        payRateTypeId: getIdByDescription(
          prtDropdown,
          formFieldsPayInformation.prt.value
        ),
        storeId: storeId ? storeId : 0,
      };
    }
    return item;
  });
  return updatedData;
};

export const getPayInformationForEditSync = (
  data: AddPayInformationArrayDTO | undefined
): PayInformationFormDTO | null => {
  if (!data) return null;
  return {
    payRate: {
      value: data?.PayRate.toString() || "",
      error: "",
    },
    bonusRatePerExam: {
      value: data?.BonusRatePerExam.toString() || "",
      error: "",
    },
    bonusExamLimit: {
      value: data?.BonusExamLimit.toString() || "",
      error: "",
    },
    mrsexamPayRate: {
      value: data?.MrsexamPayRate.toString() || "",
      error: "",
    },
    mrsexamAuditRate: {
      value: data?.MrsexamAuditRate.toString() || "",
      error: "",
    },
    mrsexamrateWhenAudited: {
      value: data?.MrsexamrateWhenAudited.toString() || "",
      error: "",
    },
    clexamPayrate: {
      value: data?.ClexamPayrate.toString() || "",
      error: "",
    },
    department: {
      value: data?.DepartmentName.toString() || "",
      error: "",
    },
    prt: {
      value: data?.PayRateType.toString() || "",
      error: "",
    },
    day: {
      value: data?.DayOfWeekName.toString() || "",
      error: "",
    },
    startDate: {
      value: data?.StartDate || null,
      error: "",
    },
    store: {
      value: "",
      error: "",
    },
  };
};

//INFO: this function will be used to create the payload for the post|put api call
export const getPayInformationPayload = (data: AddPayInformationArrayDTO[]) => {
  return data.map((item) => {
    const _dayOfWeek = Number(item.dayOfWeek);
    const _payRateTypeId = Number(item.payRateTypeId);
    const _doctorDeptId = Number(item.doctorDeptId);

    return {
      storeId: Number(item.storeId),
      doctorDeptId: _doctorDeptId === -1 ? 0 : _doctorDeptId,
      payRateTypeId: _payRateTypeId === -1 ? 0 : _payRateTypeId,
      payRate: Number(item.PayRate),
      bonusRatePerExam: Number(item.BonusRatePerExam),
      bonusExamLimit: Number(item.BonusExamLimit),
      mrsexamPayRate: Number(item.MrsexamPayRate),
      mrsexamAuditRate: Number(item.MrsexamAuditRate),
      mrsexamrateWhenAudited: Number(item.MrsexamrateWhenAudited),
      startDate: dayjs(item.StartDate),
      dayOfWeek: _dayOfWeek === -1 ? 0 : _dayOfWeek,
      clexamPayrate: Number(item.ClexamPayrate),
    };
  });
};

export const getErrorMessage = (err: any) => {
  const message = err.response
    ? err.response.data?.Error?.Message
    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
  return message;
};

export const updateStatus = (
  data: any,
  setFormFieldsPayInformation: React.Dispatch<
    React.SetStateAction<PayInformationFormDTO>
  >,
  departmentDropdown: CommonDropdownDTO[],
  dayOfWeekDropdown: CommonDropdownDTO[],
  prtDropdown: CommonDropdownDTO[],
  storeDropdown: CommonDropdownDTO[],
  setStore: React.Dispatch<React.SetStateAction<CommonDropdownDTO | null>>
) => {
  
  const updatedData = {
    payRate: {
      value: data?.PayRate.toString() || "",
      error: "",
    },
    bonusRatePerExam: {
      value: data?.BonusRatePerExam.toString() || "",
      error: "",
    },
    bonusExamLimit: {
      value: data?.BonusExamLimit.toString() || "",
      error: "",
    },
    mrsexamPayRate: {
      value: data?.MrsexamPayRate.toString() || "",
      error: "",
    },
    mrsexamAuditRate: {
      value: data?.MrsexamAuditRate.toString() || "",
      error: "",
    },
    mrsexamrateWhenAudited: {
      value: data?.MrsexamrateWhenAudited.toString() || "",
      error: "",
    },
    clexamPayrate: {
      value: data?.ClexamPayrate.toString() || "",
      error: "",
    },
    department: {
      value: getDescriptionById(departmentDropdown, data?.DoctorDeptId),
      error: "",
    },
    prt: {
      value: getDescriptionById(prtDropdown, data?.PayRateTypeId),
      error: "",
    },
    day: {
      value: data?.DayOfWeek === null ? "All Days" : getDescriptionById(dayOfWeekDropdown, data?.DayOfWeek),
      error: "",
    },
    startDate: {
      value: dayjs(data?.StartDate),
      error: "",
    },
    store: {
      value: getCodeById(storeDropdown, data?.StoreId),
      error: "",
    },
  };

  setFormFieldsPayInformation(updatedData);
  const store = storeDropdown.find((item) => item.Id === data?.StoreId);
  
  setStore(store ? store : null);
};

export const getPayInformationPayloadSingle = (
  item: AddPayInformationArrayDTO
) => {
  return {
    storeId: Number(item.storeId),
    doctorDeptId: Number(item.doctorDeptId),
    payRateTypeId: Number(item.payRateTypeId),
    payRate: Number(item.PayRate),
    bonusRatePerExam: Number(item.BonusRatePerExam),
    bonusExamLimit: Number(item.BonusExamLimit),
    mrsexamPayRate: Number(item.MrsexamPayRate),
    mrsexamAuditRate: Number(item.MrsexamAuditRate),
    mrsexamrateWhenAudited: Number(item.MrsexamrateWhenAudited),
    startDate: dayjs(item.StartDate),
    dayOfWeek: Number(item.dayOfWeek),
    clexamPayrate: Number(item.ClexamPayrate),
  };
};

export const generatePayloadForBrand = (data: BrandFormProps) => {
  return {
    Description: data.description.value,
    Code: data.code.value,
    LogoPath: data.logoPath.value,
    SmallLogoPath: data.smallLogoPath.value,
    EmailId: data.email.value,
    webSiteUrl: data.websiteUrl.value,
    facebookUrl: data.facebookUrl.value,
    instagramUrl: data.instagramUrl.value,
    youtubeUrl: data.youtubeUrl.value,
    receiptHeader: data.receiptHeaderUrl.value,
    receiptFooter: data.receiptFooterUrl.value,
    EmailUsername: data.emailUsername.value,
  };
};

export const updateBrandData = (
  data: BrandFormResponse,
  setBrandForm: React.Dispatch<React.SetStateAction<BrandFormProps>>
) => {
  setBrandForm({
    description: {
      value: data.Description,
      error: "",
    },
    code: {
      value: data.Code,
      error: "",
    },
    logoPath: {
      value: data.LogoPath,
      error: "",
    },
    smallLogoPath: {
      value: data.SmallLogoPath,
      error: "",
    },
    email: {
      value: data.EmailId,
      error: "",
    },
    websiteUrl: {
      value: data.WebSiteUrl,
      error: "",
    },
    facebookUrl: {
      value: data.FacebookUrl,
      error: "",
    },
    instagramUrl: {
      value: data.InstagramUrl,
      error: "",
    },
    youtubeUrl: {
      value: data.YoutubeUrl,
      error: "",
    },
    receiptHeaderUrl: {
      value: data.ReceiptHeader,
      error: "",
    },
    receiptFooterUrl: {
      value: data.ReceiptFooter,
      error: "",
    },
    emailUsername: {
      value: data.EmailUsername,
      error: "",
    },
  });
};

export const checkAllRequiredFieldsForBrandForm = (
  data: BrandFormProps,
  setBrandForm: React.Dispatch<React.SetStateAction<BrandFormProps>>
) => {
  let noError = true;
  const errorObject = {
    description: "",
    code: "",
    logoPath: "",
    smallLogoPath: "",
    email: "",
    emailUsername: "",
  };
  allRequiredFields.forEach((item) => {
    const value = data[item as keyof typeof errorObject].value;
    const error = brandValidation[item as keyof typeof brandValidation](value);
    errorObject[item as keyof typeof errorObject] = error;
    if (error) {
      noError = false;
    }
  });
  if (!noError) {
    setBrandForm((prev) => ({
      ...prev,
      description: {
        ...prev.description,
        error: errorObject.description,
      },
      code: {
        ...prev.code,
        error: errorObject.code,
      },
      logoPath: {
        ...prev.logoPath,
        error: errorObject.logoPath,
      },
      smallLogoPath: {
        ...prev.smallLogoPath,
        error: errorObject.smallLogoPath,
      },
      email: {
        ...prev.email,
        error: errorObject.email,
      },
      emailUsername: {
        ...prev.emailUsername,
        error: errorObject.emailUsername,
      },
    }));
  }
  return noError;
};

export const checkAllRequiredFieldsForMarketingDmaForm = (
  data: AddNewMarketingDmaFormDTO,
  setFormValues: React.Dispatch<React.SetStateAction<AddNewMarketingDmaFormDTO>>
) => {
  let noError = true;
  const errorObject = {
    description: "",
    code: ""
  };
  allMarketingDmaRequiredFields.forEach((item) => {
    const value = data[item as keyof typeof errorObject].value;
    const error = marketingDmaValidation[item as keyof typeof marketingDmaValidation](value);
    errorObject[item as keyof typeof errorObject] = error;
    if (error) {
      noError = false;
    }
  });
  if (!noError) {
    setFormValues((prev) => ({
      ...prev,
      description: {
        ...prev.description,
        error: errorObject.description,
      },
      code: {
        ...prev.code,
        error: errorObject.code,
      }
    }));
  }
  return noError;
};


export const checkAllRequiredFieldsForStoreDistrictForm = (
  data: AddNewStoreDistrictFormDTO,
  setFormValues: React.Dispatch<React.SetStateAction<AddNewStoreDistrictFormDTO>>
) => {
  let noError = true;
  const errorObject = {
    description: "",
    districtNumber: ""
  };
  allStoreDistrictRequiredFields.forEach((item) => {
    const value = data[item as keyof typeof errorObject].value;
    const error = districtValidation[item as keyof typeof districtValidation](value);
    errorObject[item as keyof typeof errorObject] = error;
    if (error) {
      noError = false;
    }
  });
  if (!noError) {
    setFormValues((prev) => ({
      ...prev,
      description: {
        ...prev.description,
        error: errorObject.description,
      },
      districtNumber: {
        ...prev.districtNumber,
        error: errorObject.districtNumber,
      }
    }));
  }
  return noError;
};