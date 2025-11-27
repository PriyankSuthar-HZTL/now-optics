import axios from "axios";
import {
  AddDemographic,
  AddMyAccount,
  AddOrderService,
  DeletePatientCommunicationRecord,
  GetDemographicData,
  GetDemographicDataForEdit,
  GetMyAccountDataForEdit,
  GetOrderData,
  GetOrderDataForEdit,
  GetSchedulerData,
  GetSchedulerDataForEdit,
  UpdateDemographics,
  UpdateSchedulerService,
  UpdateMyAccount,
} from "../patientCommunication.service";
import { PatientCommunicationUrlConstants } from "@/constants/patientCommunicationUrl.constants";
import { OrderPayload } from "@/types/patientCommunication.types";

jest.mock("axios");

describe("GetDemographicData", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("returns data without sorting when sortField and sortDecending are null", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetDemographicData(flag, {
      pageNumber,
      pageSize,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("returns data with sorting when sortField and sortDecending are provided", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;
    const sortField = "name";
    const sortDescending = true;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetDemographicData(flag, {
      pageNumber,
      pageSize,
      sortField,
      sortDescending,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("returns data with sorting when sortField and sortDecending are null for scheduling", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetSchedulerData(flag, {
      pageNumber,
      pageSize,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("returns data with sorting when sortField and sortDecending are provided for scheduling", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;
    const sortField = "name";
    const sortDescending = true;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetSchedulerData(flag, {
      pageNumber,
      pageSize,
      sortField,
      sortDescending,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("returns data with sorting when sortField and sortDecending are null for order", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetOrderData(flag, {
      pageNumber,
      pageSize,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("returns data with sorting when sortField and sortDecending are provided for order", async () => {
    const flag = true;
    const pageNumber = 1;
    const pageSize = 10;
    const sortField = "name";
    const sortDescending = true;

    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);

    const result = await GetOrderData(flag, {
      pageNumber,
      pageSize,
      sortField,
      sortDescending,
    });

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a POST request with the correct URL, payload, and headers", async () => {
    const data = {
      patientCommunicationSubTypeId: 1,
      companyCategoryIds: [1, 2, 3],
      storeIds: [1, 2, 3],
      marketingDmaIds: [1, 2, 3],
      stateIds: [1, 2, 3],
      isSendSms: true,
      isSendEmail: true,
      delayTime: "0:00:00",
      smsContent: "test sms content",
      smsContentVariables: [],
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
    };
    const expectedUrl = PatientCommunicationUrlConstants.ADD_MYACCOUNT;
    const response = { data: "mocked data" };

    (axios.post as jest.Mock).mockResolvedValueOnce(response);

    const result = await AddMyAccount(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a POST request with the correct URL, payload, and headers", async () => {
    const data = {
      patientCommunicationSubTypeId: 1,
      companyCategoryIds: [1, 2, 3],
      storeIds: [1, 2, 3],
      marketingDmaIds: [1, 2, 3],
      stateIds: [1, 2, 3],
      isSendSms: true,
      isSendEmail: true,
      delayTime: "0:00:00",
      smsContent: "test sms content",
      smsContentVariables: [],
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
    };
    const expectedUrl = PatientCommunicationUrlConstants.ADD_DEMOGRAPHICS;
    const response = { data: "mocked data" };

    (axios.post as jest.Mock).mockResolvedValueOnce(response);

    const result = await AddDemographic(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a POST request with the correct URL, payload, and headers for Add Orders", async () => {
    const data: OrderPayload = {
      orderStatusId: 10,
      orderTypes: [1, 2, 3],
      orderJobType: [1, 2],
      orderSourceTypes: [5],
      orderShippingMode: [8],
      isReminder: true,
      isReminderBasedOnCutOffTime: true,
      dayCutOffTime: `8:30:00`,
      companyCategoryIds: [1, 2, 3],
      storeIds: [5, 6],
      marketingDmaIds: [10],
      stateIds: [1, 8],
      isSendSms: true,
      isSendEmail: true,
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
      smsContent: "Hello <<1>>",
      smsContentVariables: [1],
      partialSmsContent: "Hello <<1>>",
      partialSmsContentVariables: [1],
      delayTime: "0:00:00",
    };
    const response = { data: "mocked data" };
    (axios.post as jest.Mock).mockResolvedValueOnce(response);
    const result = await AddOrderService(data);
    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a PUT request with the correct URL, payload and headers for Update Demographics ", async () => {
    const data = {
      patientCommunicationSubTypeId: 1,
      companyCategoryIds: [1, 2, 3],
      storeIds: [1, 2, 3],
      marketingDmaIds: [1, 2, 3],
      stateIds: [1, 2, 3],
      isSendSms: true,
      isSendEmail: true,
      delayTime: "0:00:00",
      smsContent: "test sms content",
      smsContentVariables: [],
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
    };
    const response = { data: "mocked data" };

    (axios.put as jest.Mock).mockResolvedValueOnce(response);

    const result = await UpdateDemographics(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a DELETE request for Delete Demographics", async () => {
    const Id = 1;
    const response = { data: "mocked data" };
    (axios.delete as jest.Mock).mockResolvedValueOnce(response);
    const result = await DeletePatientCommunicationRecord(Id);
    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a GET request for Get Demographics Data GetDemographicDataForEdit", async () => {
    const Id = 1;
    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);
    const result = await GetDemographicDataForEdit(Id);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("Should make a GET request for  GetSchedulerDataForEdit", async () => {
    const Id = 1;
    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);
    const result = await GetSchedulerDataForEdit(Id);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a GET request for GetMyAccountDataForEdit", async () => {
    const Id = 1;
    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);
    const result = await GetMyAccountDataForEdit(Id);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("Should make a PUT request for  UpdateSchedulerData", async () => {
    const data = {
      appointmentTypeIds: [1, 2, 4],
      appointmentStatusId: 10,
      isReminder: false,
      isReminderBasedOnApptStartTime: false,
      companyCategoryIds: [1],
      storeIds: [3, 4],
      marketingDmaIds: [5, 6],
      stateIds: [7, 8],
      isSendSms: false,
      isSendEmail: true,
      delayTime: "0:00:00",
      smsContent: "test sms content <<1>>",
      smsContentVariables: [1, 2],
      patientCommunicationSubTypeId: 1,
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
    };
    const response = { data: "mocked data" };
    (axios.put as jest.Mock).mockResolvedValueOnce(response);
    const result = await UpdateSchedulerService(data);
    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("should make a PUT request for UpdateMyAccount", async () => {
    const data = {
      patientCommunicationSubTypeId: 1,
      companyCategoryIds: [1, 2, 3],
      storeIds: [1, 2, 3],
      marketingDmaIds: [1, 2, 3],
      stateIds: [1, 2, 3],
      isSendSms: true,
      isSendEmail: true,
      delayTime: "0:00:00",
      smsContent: "test sms content",
      smsContentVariables: [],
      brandMappings: [
        {
          brandId: 1,
          emailTemplateId: "test brand name",
          partialEmailTemplateId: "test partial brand name",
          reminderTime: "0:00:00",
        },
      ],
    };
    const response = { data: "mocked data" };
    (axios.put as jest.Mock).mockResolvedValueOnce(response);
    const result = await UpdateMyAccount(data);
    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });

  it("GetOrderDataForEdit", async () => {
    const Id = 1;
    const response = { data: "mocked data" };
    (axios.get as jest.Mock).mockResolvedValueOnce(response);
    const result = await GetOrderDataForEdit(Id);
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(response);
  });
});
