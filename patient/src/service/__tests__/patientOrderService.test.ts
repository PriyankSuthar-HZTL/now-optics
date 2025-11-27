import axios from "axios";
import { getOrderGroup } from "../patientOrder.service";

jest.mock("axios");

describe("Patient Order Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetOrderGroup", () => {
    test("should make a GET request to the patient order group end point", async () => {
      const patientId = "1";
      const params = {
        pageNumber: 1,
        pageSize: 10,
        sortColumn: "name",
        sortOrder: "asc",
      };
      await getOrderGroup(patientId, params, "");
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });
});
