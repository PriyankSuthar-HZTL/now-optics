import axios from "axios";
import {
  getLoyaltyClubOrder,
  getLoyaltyClubs,
} from "../patientOverview.service";
import { PatientUrlConstants } from "../../constants/patient.url.constants";

jest.mock("axios");

describe("Patient Overview Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to get the list of loyalty clubs", async () => {
    const storeId = "1";
    const expectedUrl = PatientUrlConstants.GET_LOYALTY_CLUBS.replace(
      "{0}",
      storeId
    );
    await getLoyaltyClubs(storeId);

    expect(axios.get).toHaveBeenCalledTimes(1);
  });

  test("should make a GET request to get the order list of loyalty club", async () => {
    const patientId = "1";
    const expectedUrl = PatientUrlConstants.GET_LOYALTY_CLUB_ORDER.replace(
      "{0}",
      patientId
    );
    await getLoyaltyClubOrder(patientId, {});

    expect(axios.get).toHaveBeenCalledTimes(1);
  });
});
