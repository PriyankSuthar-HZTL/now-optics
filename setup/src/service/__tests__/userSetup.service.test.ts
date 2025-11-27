import axios from "axios";
import { UserSetupUrlConstants } from "../../constants/userSetup.url.constants";
import { HeaderConfig } from "../../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { GetDoctorLicenseApi, DeleteDoctorLicenseApi, GetUserTypesDropdownApi, GetUserSetupDetailByIDApi, GetUserSetupDoctorLicenseInfoApi, PutUserSetupDoctorLicenseApi } from '../../service/userSetup.service';

jest.mock("axios");

describe("Rule Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the doctor information grid endpoint", async () => {
    const page = 1;
    const rowsPerPage = 10;
    const orderBy = "Id";
    const order = "asc";

    const expectedUrl = UserSetupUrlConstants.GET_DOCTOR_LICENSE;

    const expectedParams: TableQueryParamsDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );

    await GetDoctorLicenseApi(expectedParams, 40);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, {
      params: { ...expectedParams, doctorId: 40 },
      ...HeaderConfig(),
    });
  });

  test("should make a delete request", async () => {
    const id = 0;

    const expectedUrl = UserSetupUrlConstants.DELETE_DOCTOR_LICENSE.replace(
      "{0}",
      id.toString()
    );

    await DeleteDoctorLicenseApi(id);

    expect(axios.delete).toHaveBeenCalledTimes(1);
    expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the GetUserTypesDropdown", async () => {


    const expectedUrl = UserSetupUrlConstants.GET_USER_TYPE;



    await GetUserTypesDropdownApi();

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the GetUserSetupDetailByIDApi", async () => {


    const expectedUrl = UserSetupUrlConstants.GET_USER_SETUP_DETAILS.replace("{0}", "103");



    await GetUserSetupDetailByIDApi(103);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the GetUserSetupDoctorLicenseInfoApi ", async () => {


    const expectedUrl = UserSetupUrlConstants.GET_USER_SETUP_DOCTOR_LICENSE_INFO.replace("{0}", "48");



    await GetUserSetupDoctorLicenseInfoApi(48);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a GET request to the PutUserSetupDoctorLicenseApi  ", async () => {
    const data = {};

    const expectedUrl = UserSetupUrlConstants.PUT_USER_SETUP_DOCTOR_LICENSE_INFO;



    await PutUserSetupDoctorLicenseApi(data);

    expect(axios.put).toHaveBeenCalledTimes(1);
    expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
  });

  

});
