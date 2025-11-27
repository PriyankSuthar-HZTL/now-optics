import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import {
  DeleteInsurancePlan,
  GetInsurancePlanById,
  GetInsurancePlansByStoreIdAndByCarrierId,
  GetInsurancePlansDataGrid,
  GetInsurancePlansDropdownData,
  SaveInsurancePlan,
  UpdateInsurancePlan,
} from "../insurancePlans.service";

jest.mock("axios");

describe("Insurance Plans Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the insurance plan grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const showDeleted = false;
    const orderBy = "Id";
    const order = "asc";

    const carrierId = 1;

    const expectedUrl = ManagedCareUrlConstants.GET_INSURANCE_PLANS_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetInsurancePlansDataGrid(showDeleted, expectedParams, carrierId);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: {
        showDeleted: showDeleted,
        insuranceCarrierId: carrierId,
        ...expectedParams,
      },
      ...HeaderConfig(),
    });
  });

  test("should make a GET request to the insurance plan dropdown endpoint", async () => {
    const expectedUrl =
      ManagedCareUrlConstants.GET_INSURANCE_PLANS_DROPDOWN_DATA;

    await GetInsurancePlansDropdownData();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a get request to the insurance plan by id endpoint", async () => {
    const id = 0;

    const expectedUrl =
      ManagedCareUrlConstants.GET_INSURANCE_PLAN_BY_ID.replace(
        "{0}",
        id.toString()
      );

    await GetInsurancePlanById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a get request to the insurance plan by insurance carrier id and store id endpoint", async () => {
    const carrierId = 0;
    const storeId = 0;

    const expectedUrl =
      ManagedCareUrlConstants.GET_INSURANCE_PLANS_BY_STORE_ID_AND_BY_CARRIER_ID.replace(
        "{0}",
        carrierId.toString()
      ).replace("{1}", storeId.toString());

    await GetInsurancePlansByStoreIdAndByCarrierId(carrierId, storeId);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a post request to the insurance plan save", async () => {
    const data = {
      id: 0,
      insuranceCarrierId: 65,
      description: "Coast to Coast Vision",
      code: "QJUTTETw",
      webName: "sdfsdfsd",
      isWebExport: false,
      allowMoreThanOnePair: false,
      isDiscounted: false,
      isGroupIdMandatory: false,
      isMemberIdMandatory: false,
      isAuthorizationRequired: false,
      isEmployerNameMandatory: false,
      memberIdMinLength: null,
      memberIdMaxLength: null,
      memberIdMask: null,
      groupIdMinLength: null,
      groupIdMaxLength: null,
      groupIdMask: null,
      preAuthorizationNumberMinLength: null,
      preAuthorizationNumberMaxLength: null,
      preAuthorizationNumberMask: null,
      isReferringPhysicianNameMandatory: false,
      isReferringPhysicianNpiMandatory: false,
      isAdvancedBeneficiaryNoticeMandatory: false,
      isSurgeryDateMandatory: false,
      companyCategoryIds: [],
      storeIds: [],
      taxEntityIds: [],
    };

    const expectedUrl = ManagedCareUrlConstants.SAVE_INSURANCE_PLAN;

    await SaveInsurancePlan(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  it("should make a put request to the insurance plan update", async () => {
    const data = {
      id: 0,
      insuranceCarrierId: 65,
      description: "Coast to Coast Vision",
      code: "QJUTTETw",
      webName: "sdfsdfsd",
      isWebExport: false,
      allowMoreThanOnePair: false,
      isDiscounted: false,
      isGroupIdMandatory: false,
      isMemberIdMandatory: false,
      isAuthorizationRequired: false,
      isEmployerNameMandatory: false,
      memberIdMinLength: null,
      memberIdMaxLength: null,
      memberIdMask: null,
      groupIdMinLength: null,
      groupIdMaxLength: null,
      groupIdMask: null,
      preAuthorizationNumberMinLength: null,
      preAuthorizationNumberMaxLength: null,
      preAuthorizationNumberMask: null,
      isReferringPhysicianNameMandatory: false,
      isReferringPhysicianNpiMandatory: false,
      isAdvancedBeneficiaryNoticeMandatory: false,
      isSurgeryDateMandatory: false,
      companyCategoryIds: [],
      storeIds: [],
      taxEntityIds: [],
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_INSURANCE_PLAN;

    await UpdateInsurancePlan(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = ManagedCareUrlConstants.DELETE_INSURANCE_PLAN.replace(
      "{0}",
      id.toString()
    );

    await DeleteInsurancePlan(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
