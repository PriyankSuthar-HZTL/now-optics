import axios from "axios";
import { ManagedCareUrlConstants } from "../../constants/managedCare.url.constants";
import {
  DeleteInsuranceCarrier,
  GetInsuranceCarrierById,
  GetInsuranceCarriersDropdownData,
  GetInsuranceCarriersGridData,
  SaveInsuranceCarrier,
  UpdateInsuranceCarrier,
} from "../insuranceCarrier.service";
import { HeaderConfig } from "./../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";

jest.mock("axios");

describe("Insurance Carrier Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the insurance carrier grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const showDeleted = false;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = ManagedCareUrlConstants.INSURENCE_CARRIERS_GRID_DATA;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetInsuranceCarriersGridData(showDeleted, expectedParams);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { showDeleted: showDeleted, ...expectedParams },
      ...HeaderConfig(),
    });
  });

  test("should make a GET request to the insurance carrier dropdown endpoint", async () => {
    const expectedUrl =
      ManagedCareUrlConstants.GET_INSURANCE_CARRIERS_DROPDOWN_DATA;

    await GetInsuranceCarriersDropdownData();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  it("should make a get request to the insurance carrier by id endpoint", async () => {
    const id = 0;

    const expectedUrl =
      ManagedCareUrlConstants.GET_INSURANCE_CARRIER_BY_ID.replace(
        "{0}",
        id.toString()
      );

    await GetInsuranceCarrierById(id);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a post request to the insurance carrier save", async () => {
    const data = {
      id: 0,
      code: "dsadsad",
      description: "test desc",
      payerId: "test pid",
      isGroupIdMandatory: false,
      isMemberIdMandatory: true,
      isEmployerNameMandatory: true,
      isAuthorizationRequired: false,
      isVisionCarrier: false,
      address: {
        id: 0,
        addressLine1: "dfdf",
        addressLine2: "sdsad",
        zipCode: "122",
      },
      website: "fdfdfd",
      storeIds: [34, 36],
      companyCategoryIds: [3],
      taxEntityAvailabilityIds: [7],
      carrierType: "",
      processModeId: 124,
      billingCptCodeIdForNewPatient: 1,
      billingCptCodeIdForExistingPatient: 5,
      phones: [
        { id: 0, isdCode: "12", phoneNumber: "8889999999", isPreferred: true },
      ],
      expirationTypeId: 157,
      taxEntityId: 5,
    };

    const expectedUrl = ManagedCareUrlConstants.SAVE_INSURANCE_CARRIER;

    await SaveInsuranceCarrier(data);

    expect(axios.post).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a put request to the insurance carrier update", async () => {
    const data = {
      id: 0,
      code: "dsadsad",
      description: "test desc",
      payerId: "test pid",
      isGroupIdMandatory: false,
      isMemberIdMandatory: true,
      isEmployerNameMandatory: true,
      isAuthorizationRequired: false,
      isVisionCarrier: false,
      address: {
        id: 0,
        addressLine1: "dfdf",
        addressLine2: "sdsad",
        zipCode: "122",
      },
      website: "fdfdfd",
      storeIds: [34, 36],
      companyCategoryIds: [3],
      taxEntityAvailabilityIds: [7],
      carrierType: "",
      processModeId: 124,
      billingCptCodeIdForNewPatient: 1,
      billingCptCodeIdForExistingPatient: 5,
      phones: [
        { id: 0, isdCode: "12", phoneNumber: "8889999999", isPreferred: true },
      ],
      expirationTypeId: 157,
      taxEntityId: 5,
    };

    const expectedUrl = ManagedCareUrlConstants.UPDATE_INSURANCE_CARRIER;

    await UpdateInsuranceCarrier(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl =
      ManagedCareUrlConstants.DELETE_INSURANCE_CARRIER.replace(
        "{0}",
        id.toString()
      );

    await DeleteInsuranceCarrier(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });
});
