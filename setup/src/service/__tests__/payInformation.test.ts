import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import {
  DeletePayInfoApi,
  GetAllPayInformationWithGrid,
  GetMasterLoopupByType,
  GetStoreDropdown,
  PutPayInfoApi,
} from "../payInformation.service";
import { UserSetupUrlConstants } from "@/constants/userSetup.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { FormDataDoctorStorePayInfosDTO } from "@/types/userSetup.types";
import dayjs from "dayjs";

jest.mock("axios");
describe("Pay Information", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetMasterLoopupByType", () => {
    test("should make a GET request to the GetMasterLoopupByType endpoint", async () => {
      const expectedUrl = SetupUrlConstants.GET_MASTER_LOOPUP_BY_TYPE.replace(
        "{0}",
        "DayOfWeek"
      );
      await GetMasterLoopupByType("test");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });

  describe("GetAllPayInformationWithGrid", () => {
    test("Should make a get request to GetAllPayInformationWithGrid", async () => {
      const params = {
        pageNumber: 1,
        pageSize: 10,
      };
      await GetAllPayInformationWithGrid(params, 107);
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
    test("should make a PUT request to the PutPayInfoApi  ", async () => {
      const data:FormDataDoctorStorePayInfosDTO = {
        "doctorId": 107,
        "id": 13,
        "storeId": 1,
        "doctorDeptId": 422,
        "payRateTypeId": 419,
        "payRate": 345000,
        "bonusRatePerExam": 209698,
        "bonusExamLimit": 1100,
        "mrsexamPayRate": 300,
        "mrsexamAuditRate": 198,
        "mrsexamrateWhenAudited": 2300,
        "startDate": dayjs("2021-09-01T00:00:00.000Z"),
        "dayOfWeek": 429,
        "clexamPayrate": 3400
      };

      const expectedUrl = UserSetupUrlConstants.PUT_USER_SETUP_PAY_INFO;



      await PutPayInfoApi(data);

      expect(axios.put).toHaveBeenCalledTimes(1);
      expect(axios.put).toHaveBeenCalledWith(expectedUrl, data, HeaderConfig());
    });
    test("should make a delete request DeletePayInfoApi", async () => {
      const id = 0;
  
      const expectedUrl = UserSetupUrlConstants.DELETE_USER_SETUP_PAY_INFO.replace(
        "{0}",
        id.toString()
      );
  
      await DeletePayInfoApi(id);
  
      expect(axios.delete).toHaveBeenCalledTimes(1);
      expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });
  });

  describe("GetStoreDropdown", () => {
    test("should make a get request to GetStoreDropdown", async () => {
      await GetStoreDropdown("test");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });
});
