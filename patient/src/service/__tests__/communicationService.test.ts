import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { UpdateMarketPayload } from "@/types/communication.types";
import { GetQueryParamsType } from "@/types/common.types";

import {
  getPatientPreference,
  updateMarketMessage,
  getMarketMessages,
} from "../communication.service";

jest.mock("axios");

describe("Patient Communication Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  test("should make a GET request to the patient getPatientPreference", async () => {
    const patientId = "1";
    const expectedUrl = PatientUrlConstants.GET_PREFERENCE.replace(
      "{0}",
      patientId
    );
    await getPatientPreference(Number(patientId));
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
  });

  test("should make a PUT request to the patient updateMarketMessage", async () => {
    const patientId = "1";
    const payload: UpdateMarketPayload = {
      PatientId: undefined,
      IsAllowedToGetEmail: undefined,
      IsAllowedToGetSmsNotifications: undefined,
      IsAllowedToCall: undefined,
    };
    await updateMarketMessage(Number(patientId), payload);
    expect(axios.put).toHaveBeenCalledTimes(1);
  });

  test("should make a GET request to the patient getMarketMessages", async () => {
    const patientId = "1";
    const communicationPreferenceId = "1";

    const params: GetQueryParamsType = {
      pageNumber: 1,
      pageSize: 10,
      sortField: "name",
      sortDescending: true,
    };

    await getMarketMessages(
      parseInt(patientId),
      parseInt(communicationPreferenceId),
      params
    );
    expect(axios.get).toHaveBeenCalledTimes(1);
  });
});
