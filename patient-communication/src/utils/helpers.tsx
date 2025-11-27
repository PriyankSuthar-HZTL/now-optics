import { errorMessage } from "@/constants/messages.constants";
import { initialStateForSmsReminder } from "@/constants/scheduler.constants";
import { EasyReorderDataDTO } from "@/types/easyReorder.types";
import {
  AddOrderReminderArrayProps,
  AddOrderReminderProps,
  BrandListProps,
  CommonDropDownDTO,
  EmailTemplatesDTO,
  ListDataProps,
  MyAccountDataDTO,
  OrderDataDTO,
  OrderPayload,
  RxRenewalDataDTO,
  SchedulingModalDataDTO,
  SendSmsDTO,
  SendSmsMyAccountDataDTO,
  SingleReminder,
  SmsReminderProps,
  StantonAccessDataDTO,
  TableColumn,
  TotalReminder,
  smsMapping,
} from "@/types/patientCommunication.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AxiosResponse } from "axios";
import DOMPurify from "dompurify";

const MAX_LENGTH_FOR_CONTENT = 1600;

export const filterChange = (
  title: string,
  brands: ListDataProps[],
  value: string,
  error: string
) => {
  const updateBrands = brands.map((brand) => {
    if (brand.Description === title) return { ...brand, value, error };
    return brand;
  });
  return updateBrands;
};

export const filterChangePartial = (
  title: string,
  brands: ListDataProps[],
  value: string,
  error: string
) => {
  const updateBrands = brands.map((brand) => {
    if (brand.Description === title)
      return { ...brand, templateValue: value, templateError: error };
    return brand;
  });
  return updateBrands;
};

export const getEmailTemplate = (
  value: EmailTemplatesDTO[],
  keyName: string
) => {
  if (keyName === "EmailTemplates") {
    return value.map((item) => item.EmailTemplateId).join(", ");
  }
};

export const getRowValue = (
  value: number | boolean | string | number[] | CommonDropDownDTO[],
  keyName: string
) => {
  if (keyName === "Stores" || keyName === "Store") {
    if (Array.isArray(value) && value.length > 0) {
      let tempArray: string[] = [];
      value.forEach((item) => {
        if (typeof item === "object" && "Description" in item) {
          tempArray.push(item.Description);
        }
      });
      return tempArray.join(", ");
    }
  } else if (keyName === "Brands") {
    if (Array.isArray(value) && value.length > 0) {
      let tempArray: string[] = [];
      value.forEach((item) => {
        if (typeof item === "object" && "BrandName" in item) {
          tempArray.push(item.BrandName as string);
        }
      });
      return tempArray.join(", ");
    }
  } else if (keyName === "StoreMarketingDma") {
    if (Array.isArray(value) && value.length > 0) {
      let tempArray: string[] = [];
      value.forEach((item) => {
        if (typeof item === "object" && "MarketingDmaName" in item) {
          tempArray.push(item.MarketingDmaName as string);
        }
      });
      return tempArray.join(", ");
    }
  } else {
    if (typeof value === "boolean") return value ? "True" : "False";
    if (Array.isArray(value)) return value.join(", ");
    return value;
  }
};

export const getIdByLabelName = (name: string, data: ListDataProps[]) => {
  const found = data.find((item) => item.Description === name);
  return found ? found.Id : -1;
};

export const onlyReminderForSms = (
  sendRemindar: boolean,
  sendSms: boolean,
  sendEmail: boolean
) => sendRemindar && sendSms && sendEmail == false;

export const createBrandPayloadForSendSms = (
  brands: any,
  sendRemindarForSms: TotalReminder[]
) => {
  const temp: {
    brandId: number | null;
    emailTemplateId: string;
    partialEmailTemplateId: string;
    reminderTime: string;
  }[] = [];

  if (brands.length == 0) {
    sendRemindarForSms?.map((timeObj) => {
      temp.push({
        brandId: null,
        emailTemplateId: "",
        partialEmailTemplateId: "",
        reminderTime:
          timeObj.sign === "+"
            ? timeObj.mins
            : `${timeObj.sign}${timeObj.mins}`,
      });
    });
  } else {
    for (let i = 0; i < brands.length; i++) {
      let brand = brands[i];
      sendRemindarForSms?.map((timeObj) => {
        temp.push({
          brandId: brand.Id,
          emailTemplateId: "",
          partialEmailTemplateId: "",
          reminderTime:
            timeObj.sign === "+"
              ? timeObj.mins
              : `${timeObj.sign}${timeObj.mins}`,
        });
      });
    }
  }
  return temp;
};

export const getBrandMappings = (
  brands: ListDataProps[],
  includeEmail = true
) => {
  const brandMappingsPayload = brands.map((brand) => ({
    brandId: brand.Id,
    emailTemplateId: includeEmail ? brand.value ?? "" : "",
    partialEmailTemplateId: "",
    reminderTime: "",
  }));
  return brandMappingsPayload;
};

export const getBrandMappingsOrders = (
  brands: ListDataProps[],
  isSendEmail: boolean,
  isSendReminder: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  isSendSms: boolean = false
) => {
  if (isSendSms == false && isSendEmail == false && isSendReminder == false) {
    return getBrandMappings(brands);
  }
  if (isSendSms == true && isSendEmail == false && isSendReminder == false) {
    return getBrandMappings(brands, false);
  }
  if (isSendReminder == true && (isSendEmail == true || isSendEmail == false)) {
    const brands: {
      brandId: number;
      emailTemplateId: string;
      partialEmailTemplateId: string;
      reminderTime: string;
    }[] = [];
    schedulingReminderArray.forEach((item) => {
      item.data.forEach((obj) => {
        let sign = obj?.totalReminder?.sign;
        brands.push({
          brandId: obj.Id,
          emailTemplateId: obj.value.value ?? "",
          partialEmailTemplateId: obj.templateValue.value ?? "",
          reminderTime:
            sign === "+"
              ? obj.totalReminder.mins
              : `${obj.totalReminder.sign}${obj.totalReminder.mins}`,
        });
      });
    });
    return brands;
  }
  if (isSendEmail) {
    const brandMappingsPayload = brands.map((brand) => ({
      brandId: brand.Id,
      emailTemplateId: brand.value ?? "",
      partialEmailTemplateId: brand.templateValue ?? "",
      reminderTime: "",
    }));
    return brandMappingsPayload;
  }
  return [];
};

export const createBrandMappings = (Id: number, key: string) => {
  return {
    value: { value: "", error: "" },
    templateValue: { value: "", error: "" },
    Id,
    totalReminder: { sign: "+", mins: "10" },
    brand: key,
  };
};

export const addBrandForReminder = (
  lastObject: ListDataProps,
  data: AddOrderReminderArrayProps[]
) => {
  let tempArray = [...data];
  const Id = lastObject.Id;
  const key = lastObject.Code;

  if (data.length === 0) {
    tempArray.push({
      data: [createBrandMappings(Id, key)],
    });
    return tempArray;
  }
  const newBrandMapping  = createBrandMappings(Id, key);
  for(let i = 0; i < tempArray.length; i++) {
    if (!tempArray[i].data.some(mapping => mapping.brand === newBrandMapping.brand)) {
      tempArray[i].data.push(newBrandMapping);  // Add the mapping only if it's not already there
    }
  }
  return tempArray;
};

const getReminderTime = (time: string | null) => {
  if (!time) return ["0", "0"];
  const hours = time.split(":")[0];
  const mins = time.split(":")[1];
  return [hours, mins];
};

export const getReminderTimeForEdit = (stringifyReminderTime: string) => {
  let sign = null;
  let mins = null;

  sign = stringifyReminderTime.startsWith("-") ? "-" : "+";
  mins = sign === "-" ? stringifyReminderTime.slice(1) : stringifyReminderTime;
  return { sign, mins };
};

export const updateBrandForReminder = (
  data: {
    BrandId: number;
    EmailTemplateId: string;
    PartialEmailTemplateId: string;
    ReminderTime: string;
  }[],
  brands: ListDataProps[]
) => {
  const temp: AddOrderReminderArrayProps[] = [];
  const hash: { [key: string]: AddOrderReminderProps[] } = {};
  data.forEach((item) => {
    const found = brands.find((obj) => obj.Id === item.BrandId);
    const { sign, mins } = getReminderTimeForEdit(item.ReminderTime.toString());
    let formKey = `${sign}${mins}`;

    if (found) {
      if (hash[formKey]) {
        hash[formKey].push({
          value: { value: item.EmailTemplateId, error: "" },
          templateValue: { value: item.PartialEmailTemplateId, error: "" },
          totalReminder: {
            sign,
            mins: mins,
          },
          Id: item.BrandId,
          brand: found.Code,
        });
      } else {
        hash[formKey] = [
          {
            value: { value: item.EmailTemplateId, error: "" },
            templateValue: { value: item.PartialEmailTemplateId, error: "" },
            totalReminder: {
              sign,
              mins: mins,
            },
            Id: item.BrandId,
            brand: found.Code,
          },
        ];
      }
    }
  });

  for (let key in hash) {
    temp.push({
      data: hash[key],
    });
  }
  return temp;
};

export const removeBrandForReminder = (
  lastObject: ListDataProps | undefined,
  data: AddOrderReminderArrayProps[]
) => {
  if (!lastObject) return [];
  const Id = lastObject.Id;
  const temp = data.map((item) => {
    return { data: item.data.filter((obj) => obj.Id !== Id) };
  });
  return temp;
};

export const updateEmailValue = (
  value: string,
  index: number,
  subIndex: number,
  keyName: string,
  error: string,
  data: AddOrderReminderArrayProps[]
) => {
  const oldData = JSON.parse(JSON.stringify(data));
  const temp = data[index];
  const dataToBeUpdate = temp.data.map((item, idx) => {
    if (idx === subIndex) {
      return {
        ...item,
        value: {
          value,
          error,
        },
      };
    }
    return item;
  });

  oldData.splice(index, 1, { data: dataToBeUpdate });
  return oldData;
};

export const updateTemplateValue = (
  value: string,
  index: number,
  subIndex: number,
  keyName: string,
  error: string,
  data: AddOrderReminderArrayProps[]
) => {
  const oldData = JSON.parse(JSON.stringify(data));
  const temp = data[index];
  const dataToBeUpdate = temp.data.map((item, idx) => {
    if (idx === subIndex) {
      return {
        ...item,
        templateValue: {
          value,
          error,
        },
      };
    }
    return item;
  });

  oldData.splice(index, 1, { data: dataToBeUpdate });
  return oldData;
};

export const updateReminderTime = (
  time: string,
  key: "sign" | "mins",
  index: number,
  data: AddOrderReminderArrayProps[]
) => {
  const oldData = JSON.parse(JSON.stringify(data));
  let temp = data[index];
  temp.data.forEach((item) => {
    item.totalReminder[key] = time;
  });
  oldData.splice(index, 1, temp);
  return oldData;
};

export const getDayCuttoff = (
  time: SingleReminder,
  isReminder: boolean,
  dayCutOffTime: boolean
) => {
  if (isReminder && dayCutOffTime) {
    const hours = time.hours.length === 0 ? "00" : time.hours;
    const mins = time.mins.length === 0 ? "00" : time.mins;
    return `${hours}:${mins}:00`;
  }
  return null;
};

export const getDelayTime = (time: SingleReminder, delayTimeFlag: boolean) => {
  if (delayTimeFlag) {
    const hours = time.hours.length === 0 ? "00" : time.hours;
    const mins = time.mins.length === 0 ? "00" : time.mins;
    return `${hours}:${mins}:00`;
  }
  return null;
};

type getEmail = {
  [key: string]: any;
  IsEmail: boolean;
};

type getSms = {
  [key: string]: any;
  IsSms: boolean;
};

type getDemographicFields = {
  [key: string]: any;
};

export const sendEmailData = (data: getEmail | null) => {
  if (data && data["IsSms"]) return data["IsEmail"];
  return false;
};

export const sendSmsData = (data: getSms | null) => {
  if (data && data["IsSms"]) return data["IsSms"];
  return false;
};

export const getDemographicFieldsData = (
  data: ListDataProps[],
  keys: number[]
) => {
  if (keys === null) return [];
  const temp = data.filter((item) => keys.includes(item.Id));
  return temp;
};

export const maintainOrderForSmsVariables = (
  data: ListDataProps[],
  keys: number[]
) => {
  const temp: { [key: number]: ListDataProps } = {};
  data.forEach((item) => {
    temp[item.Id] = item;
  });
  const smsVariables: ListDataProps[] = [];
  keys?.forEach((item) => {
    smsVariables.push(temp[item]);
  });
  return smsVariables;
};

export const getSchedulerData = (data: ListDataProps[], keys: string[]) => {
  if (keys === null) return [];
  const temp = data.filter((item) => keys.includes(item.Description));
  return temp;
};

export const getFieldsDescription = (
  data: ListDataProps[],
  keys: number[] | number
) => {
  if (Array.isArray(keys)) {
    const temp = data.find((item) => keys.includes(item.Id));
    return temp ? temp.Description : "";
  } else {
    const temp = data.find((item) => item.Id === keys);
    return temp ? temp.Description : "";
  }
};

export const getDemographicBrandsField = (
  data: ListDataProps[],
  keys: BrandListProps[],
  hasTemplateValue: boolean = false
) => {
  if (keys === null) return [];
  if (keys.length === 0) return [];
  const tempHash: { [key: number]: any } = keys.reduce((acc, item) => {
    return { ...acc, [item.BrandId]: item };
  }, {});
  let temp = data.filter((item) => tempHash[item.Id]);
  temp = temp.map((item) => {
    return { ...item, value: tempHash[item.Id].EmailTemplateId };
  });
  if (hasTemplateValue)
    temp = temp.map((item) => {
      return {
        ...item,
        templateValue: hasTemplateValue
          ? tempHash[item.Id].PartialEmailTemplateId
          : "",
      };
    });
  return temp;
};

export const getAppointmentStatus = (data: ListDataProps[], Id: number) => {
  let val = data.find((item) => item.Id === Id)?.Description;
  return {
    value: val ?? "",
    error: "",
  };
};

export const getModalTitle = (action: string, title: string = "") => {
  if (action === "edit") return "Edit " + title;
  return "Add New";
};

export const setReminderTimeFromSmsBrandMapping = (smsReminderArray: any[]) => {
  return smsReminderArray?.map((item: { ReminderTime: number }) => {
    const { sign, mins } = getReminderTimeForEdit(item.ReminderTime.toString());

    return {
      sign,
      mins,
    };
  });
};

export const stateUpdateForEditOrder = (
  res: AxiosResponse<any, any>,
  setOrderData: React.Dispatch<React.SetStateAction<OrderDataDTO>>,
  setSendSmsData: React.Dispatch<React.SetStateAction<SendSmsDTO>>,
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  setSendEmail: React.Dispatch<React.SetStateAction<boolean>>,
  setSendRemindar: React.Dispatch<React.SetStateAction<boolean>>,
  setSendSms: React.Dispatch<React.SetStateAction<boolean>>,
  setDelayTime: React.Dispatch<React.SetStateAction<SingleReminder>>,
  setDoNotCheckStatus: React.Dispatch<React.SetStateAction<boolean>>,
  setDayCutOffTimeValue: React.Dispatch<React.SetStateAction<SingleReminder>>,
  setDelayFlag: React.Dispatch<React.SetStateAction<boolean>>,
  setDayCutOffTime: React.Dispatch<React.SetStateAction<boolean>>,
  setSmsReminders: React.Dispatch<React.SetStateAction<TotalReminder[]>>,
  listOfSmsVariables: AxiosResponse<any, any>,
  orderSourceList: AxiosResponse<any, any>,
  shippingModeList: AxiosResponse<any, any>,
  companyList: AxiosResponse<any, any>,
  brandList: AxiosResponse<any, any>,
  dmaList: AxiosResponse<any, any>,
  stateList: AxiosResponse<any, any>,
  orderJobTypeList: AxiosResponse<any, any>,
  orderTypeList: AxiosResponse<any, any>,
  orderStatusList: AxiosResponse<any, any>,
  RejectionReasonMapping: AxiosResponse<any, any>,
  setSmsAndEmailReminderData: React.Dispatch<
    React.SetStateAction<SmsReminderProps[]>
  >,
  setSmsData: React.Dispatch<React.SetStateAction<SmsReminderProps[]>>
) => {
  const { data } = res;
  const { Result } = data;
  setSendEmail(Result.IsEmail);
  setSendSms(Result.IsSms);
  setSendRemindar(Result.IsReminder);
  setDoNotCheckStatus(Result.IsDoNotCheckCurrentStatus);
  setSendSmsData({
    smsContent: {
      value: Result.SmsContent,
      error: "",
    },
    smsContentTwo: {
      value: Result.PartialSmsContent,
      error: "",
    },
    smsVariable: maintainOrderForSmsVariables(
      listOfSmsVariables.data.Result,
      Result.SmsKeywordMapping
    ),
    smsVariableTwo: maintainOrderForSmsVariables(
      listOfSmsVariables.data.Result,
      Result.PartialSmsKeywordMapping
    ),
  });

  setOrderData({
    orderSource: getDemographicFieldsData(
      orderSourceList.data.Result,
      Result.OrderSource
    ),
    shippingMode: getDemographicFieldsData(
      shippingModeList.data.Result,
      Result.ShippingMode
    ),
    company: getDemographicFieldsData(
      companyList.data.Result,
      Result.CompanyCategory
    ),
    orderJobType: getDemographicFieldsData(
      orderJobTypeList.data.Result,
      Result.OrderJobType
    ),
    dma: getDemographicFieldsData(dmaList.data.Result, Result.Dma),
    state: getDemographicFieldsData(stateList.data.Result, Result.State),
    brand: getDemographicBrandsField(
      brandList.data.Result,
      Result.BrandList,
      true
    ),
    store: Result.Store,
    orderType: {
      value: getFieldsDescription(orderTypeList.data.Result, Result.OrderType),
      error: "",
    },
    orderStatus: {
      value: getFieldsDescription(
        orderStatusList.data.Result,
        Result.OrderStatusId
      ),
      error: "",
    },
    contactRxRejectionReason: getDemographicFieldsData(
      RejectionReasonMapping.data.Result,
      Result?.RejectionReasonMapping ?? null
    ),
  });
  if (Result.DayCutOffTime != null) {
    if (typeof Result.DayCutOffTime === "string") {
      const [hours, mins] = Result.DayCutOffTime.split(":");
      setDayCutOffTimeValue({
        hours,
        mins,
      });
      setDayCutOffTime(true);
    }
  }
  if (Result.DelayTime != null) {
    if (typeof Result.DelayTime === "string") {
      const [hours, mins] = Result.DelayTime.split(":");
      setDelayTime({
        hours,
        mins,
      });
      setDelayFlag(true);
    }
  }
  if (Result.IsReminder && Result.IsSms) {
    const smsBrandMappingData = Result?.SmsBrandMapping;
    const updateSmsData: SmsReminderProps[] = [];
    smsBrandMappingData.forEach((item: any) => {
      const temp: SmsReminderProps = {
        SmsContentVariables: maintainOrderForSmsVariables(
          listOfSmsVariables.data.Result,
          item.SmsContentVariables
        ),
        PartialSmsContentVariables: maintainOrderForSmsVariables(
          listOfSmsVariables.data.Result,
          item.PartialSmsContentVariables
        ),
        SmsContent: {
          value: item.SmsContent ?? "",
          error: "",
        },
        SmsPartialContent: {
          value: item.PartialSmsContent ?? "",
          error: "",
        },
      };
      if (temp.SmsContent.value !== "") updateSmsData.push(temp);
    });
    if (Result.IsEmail) {
      setSmsAndEmailReminderData(
        updateSmsData.length > 0 ? updateSmsData : initialStateForSmsReminder
      );
    } else {
      setSmsData(
        updateSmsData.length > 0 ? updateSmsData : initialStateForSmsReminder
      );
    }
  }
  let isBrandIdNull = Result.BrandList.some(
    (item: { BrandId: number | null }) => item?.BrandId === null
  );
  if (isBrandIdNull) {
    //Info: this is for sms reminder only
    const createReminderArrayOnlyForSms = Result.BrandList.map(
      (item: { ReminderTime: number }) => {
        const { sign, mins } = getReminderTimeForEdit(
          item.ReminderTime.toString()
        );

        return {
          sign,
          mins,
        };
      }
    );
    setSmsReminders(createReminderArrayOnlyForSms);
  } else {
    if (Result?.BrandList?.length == 0) {
      const reminderTimeForSms = setReminderTimeFromSmsBrandMapping(
        Result.SmsBrandMapping
      );
      setSmsReminders(reminderTimeForSms);
      return;
    }
    const mapToBrandList = mapBrandListToReminderScheduling(
      brandList.data.Result,
      Result.BrandList
    );
    mapToBrandList.length === 0
      ? setSchedulinReminderArray([])
      : setSchedulinReminderArray([{ data: mapToBrandList }]);
    if (Result.IsReminder && Result.BrandList != null) {
      if (Result.BrandList.length > 0) {
        const temp = updateBrandForReminder(
          Result.BrandList,
          brandList.data.Result
        );
        setSchedulinReminderArray(temp);
      }
    }
  }
};

export const encodeStringToHTML = (inputString: string) => {
  const sanitizedString = DOMPurify.sanitize(inputString);
  return sanitizedString;
};

export const getErrorMessage = (err: any) => {
  const message = err.response
    ? err.response.data?.Error?.Message
    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
  return message;
};

export const createAddorderPayload = (
  orderData: OrderDataDTO,
  sendRemindar: boolean,
  dayCutOffTime: boolean,
  dayCutOffTimeValue: SingleReminder,
  sendSms: boolean,
  sendEmail: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  sendSmsData: SendSmsDTO,
  delayTime: SingleReminder,
  orderType: ListDataProps[],
  orderStatus: ListDataProps[],
  delayTimeFlag: boolean,
  onlyReminderArray: TotalReminder[] = [],
  smsBrandMappingPayload: smsMapping[],
  dontCheckCurrentStatus: boolean
) => {
  const isOnlySmsReminder = onlyReminderForSms(
    sendRemindar,
    sendSms,
    sendEmail
  );

  const data: OrderPayload = {
    orderStatusId: getIdByLabelName(
      orderData["orderStatus"].value,
      orderStatus
    ),
    orderTypes: [getIdByLabelName(orderData["orderType"].value, orderType)],
    orderJobType: orderData["orderJobType"].map((item) => item.Id),
    orderSourceTypes: orderData["orderSource"].map((item) => item.Id),
    orderShippingMode: orderData["shippingMode"].map((item) => item.Id),
    isReminder: sendRemindar,
    isReminderBasedOnCutOffTime: dayCutOffTime,
    dayCutOffTime: getDayCuttoff(
      dayCutOffTimeValue,
      sendRemindar,
      dayCutOffTime
    ),
    companyCategoryIds: orderData["company"].map((item) => item.Id),
    storeIds: orderData["store"].map((item) => item.Id),
    marketingDmaIds: orderData["dma"].map((item) => item.Id),
    stateIds: orderData["state"].map((item) => item.Id),
    isSendSms: sendSms,
    isSendEmail: sendEmail,
    IsDoNotCheckCurrentStatus: dontCheckCurrentStatus, // get the correct key to send in api
    brandMappings: isOnlySmsReminder
      ? []
      : getBrandMappingsOrders(
          orderData["brand"],
          sendEmail,
          sendRemindar,
          schedulingReminderArray,
          sendSms
        ),
    SmsBrandMapping: smsBrandMappingPayload,
    smsContent: sendSms
      ? encodeStringToHTML(sendSmsData["smsContent"].value)
      : "",
    smsContentVariables: sendSms
      ? sendSmsData["smsVariable"].map((item) => item.Id)
      : [],
    partialSmsContent: sendSms
      ? encodeStringToHTML(sendSmsData["smsContentTwo"].value)
      : "",
    partialSmsContentVariables: sendSms
      ? sendSmsData["smsVariableTwo"].map((item) => item.Id)
      : [],
    delayTime: getDelayTime(delayTime, delayTimeFlag),
  };
  return data;
};

export const createAddorderPayloadForEdit = (
  orderData: OrderDataDTO,
  sendRemindar: boolean,
  dayCutOffTime: boolean,
  dayCutOffTimeValue: SingleReminder,
  sendSms: boolean,
  sendEmail: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  sendSmsData: SendSmsDTO,
  delayTime: SingleReminder,
  orderType: ListDataProps[],
  orderStatus: ListDataProps[],
  Id: number,
  delayTimeFlag: boolean,
  onlyReminderArray: TotalReminder[] = [],
  smsBrandMappingPayload: smsMapping[],
  checkCurrentStatus: boolean
) => {
  const data = createAddorderPayload(
    orderData,
    sendRemindar,
    dayCutOffTime,
    dayCutOffTimeValue,
    sendSms,
    sendEmail,
    schedulingReminderArray,
    sendSmsData,
    delayTime,
    orderType,
    orderStatus,
    delayTimeFlag,
    onlyReminderArray,
    smsBrandMappingPayload,
    checkCurrentStatus
  );
  return { ...data, id: Id };
};

export const checkCommunicationTypeValue = (
  myAccount: MyAccountDataDTO,
  setMyAccount: React.Dispatch<React.SetStateAction<MyAccountDataDTO>>,
  sendSms: boolean,
  myAccountSendSms: SendSmsMyAccountDataDTO,
  setMyAccountSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >,
  sendEmail: boolean
) => {
  let noError = true;
  if (!myAccount["communicationType"].value) {
    setMyAccount((prev) => ({
      ...prev,
      communicationType: {
        value: "",
        error: errorMessage.REQUIRED_COMMUNICATION_TYPE,
      },
    }));
    noError = false;
  }
  if (sendSms && myAccountSendSms["smsContent"].value === "") {
    setMyAccountSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
    noError = false;
  }
  if (
    sendSms &&
    myAccountSendSms["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    setMyAccountSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: myAccountSendSms["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
    noError = false;
  }
  if (sendEmail && myAccount["brand"].length > 0) {
    let temp = myAccount["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          noError = false;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        noError = false;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setMyAccount((prev) => ({
      ...prev,
      brand: temp,
    }));
  }
  return noError;
};

export const checkAppointmentStatus = (
  scheduling: SchedulingModalDataDTO,
  setScheduling: React.Dispatch<React.SetStateAction<SchedulingModalDataDTO>>,
  setAppointmentTypeError: React.Dispatch<React.SetStateAction<string>>,
  sendSms: boolean,
  schedulingSendSms: SendSmsMyAccountDataDTO,
  setSchedulingSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >,
  sendEmail: boolean,
  sendReminder: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  showErrorMessage: (message: string) => void
) => {
  let hasErrorAppointmentStatus = false;
  let hasErrorAppointmentType = false;
  let hasSendSmsError = false;
  let hasSendEmailError = false;
  let hasReminderError = false;

  if (!scheduling["appointmentStatus"].value) {
    setScheduling((prev) => ({
      ...prev,
      appointmentStatus: {
        value: "",
        error: errorMessage.REQUIRED_APPOINTMENT_STATUS,
      },
    }));
    hasErrorAppointmentStatus = true;
  }
  if (sendSms && schedulingSendSms["smsContent"].value === "") {
    setSchedulingSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
    hasSendSmsError = true;
  }
  if (
    sendSms &&
    schedulingSendSms["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    setSchedulingSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: schedulingSendSms["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
    hasSendSmsError = true;
  }
  if (scheduling["appointmentType"].length === 0) {
    setAppointmentTypeError(errorMessage.REQUIRED_APPOINTMENT_TYPE);
    hasErrorAppointmentType = true;
  }
  if (sendEmail && sendReminder === false && scheduling["brand"].length > 0) {
    let temp = scheduling["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          hasSendEmailError = true;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        hasSendEmailError = true;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setScheduling((prev) => ({
      ...prev,
      brand: temp,
    }));
  }
  if (sendReminder && schedulingReminderArray.length > 0) {
    let temp = [...schedulingReminderArray];
    const reminderTimes = temp.map((item) => {
      if (
        item.data[0].totalReminder.sign === "" ||
        item.data[0].totalReminder.mins === ""
      ) {
        showErrorMessage("Reminder time should not be empty.");
        hasReminderError = true;
        
      }
      return `${item.data[0].totalReminder.sign}${item.data[0].totalReminder.mins}`;
    });
    if(hasReminderError) return false;
    const reminderTimeSet = new Set(reminderTimes);
    if (reminderTimeSet.size !== reminderTimes.length) {
      hasReminderError = true;
      showErrorMessage("Duplicate reminder time.");
      return false;
    }
    temp = temp.map((item) => {
      item.data = item.data.map((obj) => {
        if (obj.value.value === "" && sendEmail) {
          hasReminderError = true;
          return {
            ...obj,
            value: {
              value: "",
              error: errorMessage.REQUIRED_EMAIL_TEMPLATE,
            },
          };
        } else return obj;
      });
      return item;
    });
    setSchedulinReminderArray(temp);
  }
  return hasErrorAppointmentStatus ||
    hasErrorAppointmentType ||
    hasSendSmsError ||
    hasSendEmailError ||
    hasReminderError
    ? false
    : true;
};

export const checkRxRenwal = (
  rxRenewal: RxRenewalDataDTO,
  setRxRenewal: React.Dispatch<React.SetStateAction<RxRenewalDataDTO>>,
  sendSms: boolean,
  rxRenewalSendSms: SendSmsMyAccountDataDTO,
  setRxRenewalSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >,
  sendEmail: boolean,
  sendReminder: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  showErrorMessage: (message: string) => void
) => {
  let hasRxCategoriesError = false;
  let hasRxStatusError = false;
  let hasSendSmsError = false;
  let hasSendEmailError = false;
  let hasReminderError = false;

  if (!rxRenewal["rxCategory"].value) {
    setRxRenewal((prev) => ({
      ...prev,
      rxCategory: {
        value: "",
        error: errorMessage.REQUIRED_RX_CATEGORY,
      },
    }));
    hasRxCategoriesError = true;
  }

  if (!rxRenewal["rxStatus"].value) {
    setRxRenewal((prev) => ({
      ...prev,
      rxStatus: {
        value: "",
        error: errorMessage.REQUIRED_RX_STATUS,
      },
    }));
    hasRxStatusError = true;
  }

  if (sendSms && rxRenewalSendSms["smsContent"].value === "") {
    setRxRenewalSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
    hasSendSmsError = true;
  }

  if (
    sendSms &&
    rxRenewalSendSms["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    setRxRenewalSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: rxRenewalSendSms["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
    hasSendSmsError = true;
  }

  if (sendEmail && sendReminder === false && rxRenewal["brand"].length > 0) {
    let temp = rxRenewal["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          hasSendEmailError = true;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        hasSendEmailError = true;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setRxRenewal((prev) => ({
      ...prev,
      brand: temp,
    }));
  }

  if (sendReminder && schedulingReminderArray.length > 0) {
    let temp = [...schedulingReminderArray];
    const reminderTimes = temp.map((item) => {
      if (
        item.data[0].totalReminder.sign === "" ||
        item.data[0].totalReminder.mins === ""
      ) {
        showErrorMessage("Reminder time should not be empty.");
        hasReminderError = true;
        
      }
      return `${item.data[0].totalReminder.sign}${item.data[0].totalReminder.mins}`;
    });
    if(hasReminderError) return false;
    const reminderTimeSet = new Set(reminderTimes);
    if (reminderTimeSet.size !== reminderTimes.length) {
      hasReminderError = true;
      showErrorMessage("Duplicate reminder time.");
      return false;
    }
    temp = temp.map((item) => {
      item.data = item.data.map((obj) => {
        if (obj.value.value === "" && sendEmail) {
          hasReminderError = true;
          return {
            ...obj,
            value: {
              value: "",
              error: errorMessage.REQUIRED_EMAIL_TEMPLATE,
            },
          };
        } else return obj;
      });
      return item;
    });
    setSchedulinReminderArray(temp);
  }

  return hasRxCategoriesError ||
    hasRxStatusError ||
    hasSendSmsError ||
    hasSendEmailError ||
    hasReminderError
    ? false
    : true;
};

export const checkStantonAccess = (
  stantonAccess: StantonAccessDataDTO,
  setStantonAccess: React.Dispatch<React.SetStateAction<StantonAccessDataDTO>>,
  sendSms: boolean,
  stantonAccessSendSms: SendSmsMyAccountDataDTO,
  setStantonAccessSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >,
  sendEmail: boolean,
  sendReminder: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  showErrorMessage: (message: string) => void
) => {
  let hasErrorStantonAccess = false;
  let hasSendSmsError = false;
  let hasSendEmailError = false;
  let hasReminderError = false;

  if (!stantonAccess["type"].value) {
    setStantonAccess((prev) => ({
      ...prev,
      type: {
        value: "",
        error: errorMessage.REQUIRED_STANTON_ACCESS_TYPE,
      },
    }));
    hasErrorStantonAccess = true;
  }

  if (sendSms && stantonAccessSendSms["smsContent"].value === "") {
    setStantonAccessSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
    hasSendSmsError = true;
  }

  if (
    sendSms &&
    stantonAccessSendSms["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    setStantonAccessSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: stantonAccessSendSms["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
    hasSendSmsError = true;
  }

  if (
    sendEmail &&
    sendReminder === false &&
    stantonAccess["brand"].length > 0
  ) {
    let temp = stantonAccess["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          hasSendEmailError = true;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        hasSendEmailError = true;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setStantonAccess((prev) => ({
      ...prev,
      brand: temp,
    }));
  }

  // this is the case when all three sendSms, sendEmail and sendReminder are true
  if (sendReminder && schedulingReminderArray.length > 0) {
    let temp = [...schedulingReminderArray];
    const reminderTimes = temp.map((item) => {
      if (
        item.data[0].totalReminder.sign === "" ||
        item.data[0].totalReminder.mins === ""
      ) {
        showErrorMessage("Reminder time should not be empty.");
        hasReminderError = true;
        
      }
      return `${item.data[0].totalReminder.sign}${item.data[0].totalReminder.mins}`;
    });
    if(hasReminderError) return false;
    const reminderTimeSet = new Set(reminderTimes);
    if (reminderTimeSet.size !== reminderTimes.length) {
      hasReminderError = true;
      showErrorMessage("Reminder time should be unique.");
      return false;
    }

    temp = temp.map((item) => {
      item.data = item.data.map((obj) => {
        if (obj.value.value === "" && sendEmail) {
          hasReminderError = true;
          return {
            ...obj,
            value: {
              value: "",
              error: errorMessage.REQUIRED_EMAIL_TEMPLATE,
            },
          };
        } else return obj;
      });
      return item;
    });

    setSchedulinReminderArray(temp);
  }
  return hasErrorStantonAccess ||
    hasSendSmsError ||
    hasSendEmailError ||
    hasReminderError
    ? false
    : true;
};

export const checkEasyReorder = (
  easyReorder: EasyReorderDataDTO,
  setEasyReorder: React.Dispatch<React.SetStateAction<EasyReorderDataDTO>>,
  sendSms: boolean,
  easyReorderSendSms: SendSmsMyAccountDataDTO,
  setEasyReorderSendSms: React.Dispatch<
    React.SetStateAction<SendSmsMyAccountDataDTO>
  >,
  sendEmail: boolean,
  sendReminder: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  showErrorMessage: (message: string) => void
) => {
  let hasErrorStantonAccess = false;
  let hasSendSmsError = false;
  let hasSendEmailError = false;
  let hasReminderError = false;

  if (!easyReorder["subscriptionStatus"].value) {
    setEasyReorder((prev) => ({
      ...prev,
      subscriptionStatus: {
        value: "",
        error: errorMessage.REQUIRED_SUBSCRIPTION_STATUS,
      },
    }));
    hasErrorStantonAccess = true;
  }

  if (sendSms && easyReorderSendSms["smsContent"].value === "") {
    setEasyReorderSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
    hasSendSmsError = true;
  }

  if (
    sendSms &&
    easyReorderSendSms["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    setEasyReorderSendSms((prev) => ({
      ...prev,
      smsContent: {
        value: easyReorderSendSms["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
    hasSendSmsError = true;
  }

  if (
    sendEmail &&
    sendReminder === false &&
    easyReorder["brand"].length > 0
  ) {
    let temp = easyReorder["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          hasSendEmailError = true;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        hasSendEmailError = true;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setEasyReorder((prev) => ({
      ...prev,
      brand: temp,
    }));
  }

  // this is the case when all three sendSms, sendEmail and sendReminder are true
  if (sendReminder && schedulingReminderArray.length > 0) {
    let temp = [...schedulingReminderArray];
    const reminderTimes = temp.map((item) => {
      if (
        item.data[0].totalReminder.sign === "" ||
        item.data[0].totalReminder.mins === ""
      ) {
        showErrorMessage("Reminder time should not be empty.");
        hasReminderError = true;
        
      }
      return `${item.data[0].totalReminder.sign}${item.data[0].totalReminder.mins}`;
    });
    if(hasReminderError) return false;
    const reminderTimeSet = new Set(reminderTimes);
    if (reminderTimeSet.size !== reminderTimes.length) {
      hasReminderError = true;
      showErrorMessage("Reminder time should be unique.");
      return false;
    }

    temp = temp.map((item) => {
      item.data = item.data.map((obj) => {
        if (obj.value.value === "" && sendEmail) {
          hasReminderError = true;
          return {
            ...obj,
            value: {
              value: "",
              error: errorMessage.REQUIRED_EMAIL_TEMPLATE,
            },
          };
        } else return obj;
      });
      return item;
    });

    setSchedulinReminderArray(temp);
  }
  return hasErrorStantonAccess ||
    hasSendSmsError ||
    hasSendEmailError ||
    hasReminderError
    ? false
    : true;
};

//INFO: sendSms -> onlySms and smsReminder for new cases
export const checkOrderRequiredFields = (
  orderData: OrderDataDTO,
  setOrderData: React.Dispatch<React.SetStateAction<OrderDataDTO>>,
  sendSms: boolean,
  sendSmsData: SendSmsDTO,
  setSendSmsData: React.Dispatch<React.SetStateAction<SendSmsDTO>>,
  sendEmail: boolean,
  sendRemindar: boolean,
  schedulingReminderArray: AddOrderReminderArrayProps[],
  setSchedulinReminderArray: React.Dispatch<
    React.SetStateAction<AddOrderReminderArrayProps[]>
  >,
  setOrderJobTypeError: React.Dispatch<React.SetStateAction<string>>,
  setOrderSourceError: React.Dispatch<React.SetStateAction<string>>,
  isRequiredOrderJobType: boolean,
  setShippingModeError: React.Dispatch<React.SetStateAction<string>>,
  setContactRxRejectionReasonError: React.Dispatch<
    React.SetStateAction<string>
  >,
  rejectionOrderFlag: boolean,
  showErrorMessage: (message: string) => void
) => {
  let hasErrorOrderStatus = false;
  let hasErrorOrderType = false;
  let hasSendSmsError = false;
  let hasSendEmailError = false;
  let hasReminderError = false;
  let hasErrorOrderSource = false;
  let hasErrorOrderJobType = false;
  let hasErrorShippingMode = false;
  let hasErrorContactRxRejection = false;

  if (rejectionOrderFlag) {
    if (orderData["contactRxRejectionReason"]?.length === 0) {
      setContactRxRejectionReasonError(
        errorMessage.REQUIRED_CONTACT_RX_REJECTION_REASON
      );
      hasErrorContactRxRejection = true;
    }
  }
  if (isRequiredOrderJobType && orderData["orderJobType"].length === 0) {
    setOrderJobTypeError(errorMessage.REQUIRED_ORDER_JOB_TYPE);
    hasErrorOrderJobType = true;
  }
  if (orderData["orderSource"].length === 0) {
    setOrderSourceError(errorMessage.REQUIRED_ORDER_SOURCE);
    hasErrorOrderSource = true;
  }
  if (orderData["shippingMode"].length === 0) {
    setShippingModeError(errorMessage.REQUIRED_SHIPPING_MODE);
    hasErrorShippingMode = true;
  }
  if (!orderData["orderStatus"].value) {
    setOrderData((prev) => ({
      ...prev,
      orderStatus: {
        value: "",
        error: errorMessage.REQUIRED_ORDER_STATUS,
      },
    }));
    hasErrorOrderStatus = true;
  }
  if (!orderData["orderType"].value) {
    setOrderData((prev) => ({
      ...prev,
      orderType: {
        value: "",
        error: errorMessage.REQUIRED_ORDER_TYPE,
      },
    }));
    hasErrorOrderType = true;
  }
  if (sendSms && sendSmsData["smsContent"].value === "") {
    hasSendSmsError = true;
    setSendSmsData((prev) => ({
      ...prev,
      smsContent: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
  }
  if (sendSms && sendSmsData["smsContentTwo"].value === "") {
    hasSendSmsError = true;
    setSendSmsData((prev) => ({
      ...prev,
      smsContentTwo: {
        value: "",
        error: errorMessage.REQUIRED_SMS_CONTENT,
      },
    }));
  }
  if (
    sendSms &&
    sendSmsData["smsContent"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    hasSendSmsError = true;
    setSendSmsData((prev) => ({
      ...prev,
      smsContent: {
        value: sendSmsData["smsContent"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
  }
  if (
    sendSms &&
    sendSmsData["smsContentTwo"].value.length > MAX_LENGTH_FOR_CONTENT
  ) {
    hasSendSmsError = true;
    setSendSmsData((prev) => ({
      ...prev,
      smsContentTwo: {
        value: sendSmsData["smsContentTwo"].value,
        error: errorMessage.SMS_CONTENT_MAX_LENGTH,
      },
    }));
  }
  if (sendEmail && !sendRemindar && orderData["brand"].length > 0) {
    let temp = orderData["brand"];
    temp = temp.map((item) => {
      if ("value" in item) {
        if (!Boolean(item.value)) {
          hasSendEmailError = true;
          return {
            ...item,
            value: "",
            error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
          };
        } else return item;
      } else {
        hasSendEmailError = true;
        return {
          ...item,
          value: "",
          error: errorMessage.REQUIRED_TEMPLATE_MYAACOUNT,
        };
      }
    });
    setOrderData((prev) => ({
      ...prev,
      brand: temp,
    }));
  }
  //INFO: if send sms is there then template section is hidden
  if (sendRemindar && schedulingReminderArray.length > 0) {
    let temp = [...schedulingReminderArray];
    const reminderTimes = temp.map((item) => {
      if (
        item.data[0].totalReminder.sign === "" ||
        item.data[0].totalReminder.mins === ""
      ) {
        showErrorMessage("Reminder time should not be empty.");
        hasReminderError = true;
        
      }
      return `${item.data[0].totalReminder.sign}${item.data[0].totalReminder.mins}`;
    });
    if(hasReminderError) return false;
    const reminderTimeSet = new Set(reminderTimes);
    if (reminderTimeSet.size !== reminderTimes.length) {
      hasReminderError = true;
      showErrorMessage("Duplicate reminder time.");
      return false;
    }
    temp = temp.map((item) => {
      item.data = item.data.map((obj) => {
        if (obj.value.value === "" && sendEmail) {
          hasReminderError = true;
          return {
            ...obj,
            value: {
              value: "",
              error: errorMessage.REQUIRED_EMAIL_TEMPLATE,
            },
          };
        } else return obj;
      });
      return item;
    });
    setSchedulinReminderArray(temp);
  }

  return hasErrorOrderStatus ||
    hasErrorOrderType ||
    hasSendEmailError ||
    hasSendSmsError ||
    hasErrorOrderSource ||
    hasErrorOrderJobType ||
    hasErrorShippingMode ||
    hasReminderError ||
    hasErrorContactRxRejection
    ? false
    : true;
};

export const getAppropiateError = (
  keyName: string,
  orderJobTypeError: string,
  orderSourceError: string,
  shippingModeError: string
) => {
  if (keyName === "orderJobType") return orderJobTypeError;
  if (keyName === "orderSource") return orderSourceError;
  if (keyName === "shippingMode") return shippingModeError;
  return "";
};

export const refreshData = (fetchData?: () => Promise<void>) => {
  if (fetchData) fetchData();
};

export const getLastItem = (
  data: ListDataProps[],
  newValues: ListDataProps[]
) => {
  const tempHash: { [key: number]: boolean } = {};
  newValues.forEach((item) => {
    tempHash[item.Id] = true;
  });
  return data.find((item) => !tempHash[item.Id]);
};

export const convertHeaderAsPerFilter = (header: TableColumn) => {
  const temp = {
    id: header.id,
    name: header.label,
    isSort: header.sorting,
    isFilter: header.isFilter,
    type: header.type,
  };
  return temp;
};

export const sendSmsVariableAsPayload = (
  data: SendSmsMyAccountDataDTO,
  flag: boolean
) => {
  if (flag) {
    return data["smsVariables"].map((item) => item.Id);
  }
  return [];
};

interface BrandListDTO {
  BrandId: number;
  EmailTemplateId: string;
  PartialEmailTemplateId: string | null;
  ReminderTime: string | null;
}

export const mapBrandListToReminderScheduling = (
  dropdown: ListDataProps[],
  brandList: BrandListDTO[]
) => {
  const temp: AddOrderReminderProps[] = [];
  brandList.forEach((item) => {
    let uSign = "+";
    let uMin = "10";
    const current = dropdown.find((obj) => obj.Id === item.BrandId);
    if (item.ReminderTime) {
      const { sign, mins } = getReminderTimeForEdit(
        item.ReminderTime.toString()
      );
      uSign = sign;
      uMin = mins;
    }
    temp.push({
      value: { value: item.EmailTemplateId, error: "" },
      templateValue: { value: "", error: "" },
      totalReminder: { sign: uSign, mins: uMin },
      Id: item.BrandId,
      brand: current?.Code ?? "",
    });
  });
  return temp;
};

export const isDelayFlagCondition = (value: string | null) => {
  if (value) {
    if (value.length > 0) return true;
  }
  return false;
};

export const isSmsReminder = (
  sendSms: boolean,
  sendEmail: boolean,
  sendRemindar: boolean
) => {
  return (
    (sendSms == true && sendEmail == false && sendRemindar == true) ||
    (sendSms == true && sendEmail == true && sendRemindar == true)
  );
};

export const allCheckboxTrue = (
  sendSms: boolean,
  sendEmail: boolean,
  sendRemindar: boolean
) => {
  return sendSms == true && sendEmail == true && sendRemindar == true;
};

export const payloadForOnlySmsReminder = (
  data: SmsReminderProps[],
  smsReminders: TotalReminder[]
) => {
  const payload: smsMapping[] = [];
  for (let i = 0; i < data.length; i++) {
    payload.push({
      PartialSmsContent: data[i].SmsPartialContent.value
        ? encodeStringToHTML(data[i].SmsPartialContent.value)
        : "",
      SmsContentVariables: data[i].SmsContentVariables.map((item) => item.Id),
      PartialSmsContentVariables: data[i].PartialSmsContentVariables.map(
        (item) => item.Id
      ),
      SmsContent: data[i].SmsContent.value
        ? encodeStringToHTML(data[i].SmsContent.value)
        : "",
      ReminderTime:
        smsReminders[i].sign === "+"
          ? smsReminders[i].mins
          : `-${smsReminders[i].mins}`,
    });
  }
  return payload;
};

export const validationForIsOnlySmsReminder = (
  smsData: SmsReminderProps[],
  setSmsData: (value: React.SetStateAction<SmsReminderProps[]>) => void,
  hasPartialSmsContent: boolean = false
) => {
  let noError = true;
  const copyOfSmsData = JSON.parse(JSON.stringify(smsData));
  copyOfSmsData.forEach((item: SmsReminderProps) => {
    if (item.SmsContent.error.length > 0) noError = false;
    if (hasPartialSmsContent && item.SmsPartialContent.error.length > 0) {
      noError = false;
    }
    if (item.SmsContent.value === "") {
      noError = false;
      item.SmsContent.error = "SMS Content is required";
    }
    if (hasPartialSmsContent && item.SmsPartialContent.value === "") {
      noError = false;
      item.SmsPartialContent.error = "SMS Content is required";
    }
  });
  setSmsData(copyOfSmsData);
  return noError;
};

export const getSmsBrandMappingForPayload = (
  isOnlySmsReminder: boolean,
  allCheckboxTrue: boolean,
  smsData: SmsReminderProps[],
  smsAndEmailReminderData: SmsReminderProps[],
  smsReminders: TotalReminder[],
  schedulingReminderArray: AddOrderReminderArrayProps[]
) => {
  if (isOnlySmsReminder) {
    return payloadForOnlySmsReminder(smsData, smsReminders);
  }
  if (allCheckboxTrue) {
    const createSmsRemindersFromScheduling: TotalReminder[] =
      schedulingReminderArray.map((item) => {
        return {
          sign: item.data[0].totalReminder.sign,
          mins: item.data[0].totalReminder.mins,
        };
      });
    return payloadForOnlySmsReminder(
      smsAndEmailReminderData,
      createSmsRemindersFromScheduling
    );
  }
  return [];
};

export function generateQueryString(obj: any) {
  return (
    "?" +
    Object.entries(obj)
      .map(([key, val]) => `${key}=${encodeURIComponent(val as string)}`)
      .join("&")
  );
}

//INFO: IRIS-2402
export const mapSmsReminder = (
  setSmsData: (value: React.SetStateAction<SmsReminderProps[]>) => void,
  insertBy: number
) => {
  const temp: SmsReminderProps[] = [];
  for (let i = 0; i < insertBy; i++) {
    temp.push({
      SmsContent: {
        value: "",
        error: "",
      },
      SmsPartialContent: {
        value: "",
        error: "",
      },
      SmsContentVariables: [],
      PartialSmsContentVariables: [],
    });
  }
  setSmsData((prev) => [...prev, ...temp]);
};
