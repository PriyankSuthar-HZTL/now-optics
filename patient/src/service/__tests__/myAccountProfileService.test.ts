import axios from "axios";
import { PatientUrlConstants } from "../../constants/patient.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import {
  cancelMyAccountAppointment,
  deleteMyAccountProfilePicture,
  getMyAccountAppointments,
  getMyAccountCommunicationPreferences,
  getMyAccountProfileData,
  getMyAccountProfilePicture,
  getMyAccountRealtionship,
  updateMyAccountProfilePicture,
} from "../myAccountProfile.service";

jest.mock("axios");

describe("Patient Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("Patient Account Service", () => {
    afterEach(() => {
      jest.resetAllMocks();
    });

    describe("getMyAccountProfileData", () => {
      test("should make a GET request to the patient account", async () => {
        const patientId = "1";
        const expectedUrl = PatientUrlConstants.GET_MY_ACCOUNT_PROFILE.replace(
          "{0}",
          patientId
        );
        await getMyAccountProfileData(patientId);
        expect(axios.get).toHaveBeenCalledTimes(1);
        expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
      });

      test("should make a GET request to the getMyAccountRealtionship", async () => {
        const patientId = "1";
        const expectedUrl =
          PatientUrlConstants.GET_MY_ACCOUNT_PATIENT_RELATIONSHIPS.replace(
            "{0}",
            patientId
          );
        await getMyAccountRealtionship(patientId);
        expect(axios.get).toHaveBeenCalledTimes(1);
        expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
      });

      test("should make a GET request to the getMyAccountProfilePicture", async () => {
        const patientId = "1";
        const expectedUrl = PatientUrlConstants.GET_PROFILE_PICTURE.replace(
          "{0}",
          patientId
        );
        await getMyAccountProfilePicture(patientId);
        expect(axios.get).toHaveBeenCalledTimes(1);
        expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
      });

      test("should make a GET request to the getMyAccountCommunicationPreferences", async () => {
        const patientId = "1";
        const expectedUrl =
          PatientUrlConstants.GET_MY_ACOOUNT_COMMUNICATION_PREFERENCES.replace(
            "{0}",
            patientId
          );
        await getMyAccountCommunicationPreferences(patientId);
        expect(axios.get).toHaveBeenCalledTimes(1);
        expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
      });

      test("should make a GET request to the deleteMyAccountProfilePicture", async () => {
        const patientId = "1";
        const expectedUrl = PatientUrlConstants.DELETE_PROFILE_PICTURE.replace(
          "{0}",
          patientId
        );
        await deleteMyAccountProfilePicture(patientId);
        expect(axios.delete).toHaveBeenCalledTimes(1);
        expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
      });

      test("should make a GET request to the getMyAccountAppointments", async () => {
        const patientId = "1";
        const expectedUrl =
          PatientUrlConstants.GET_MY_ACCOUNT_APPOINTMENTS.replace(
            "{0}",
            patientId
          );
        const params = {
          pageNumber: 1,
          pageSize: 10,
          sortColumn: "name",
          sortOrder: "asc",
        };
        await getMyAccountAppointments(patientId, params);
        expect(axios.get).toHaveBeenCalledTimes(1);
      });

      test("should make a GET request to the cancelMyAccountAppointment", async () => {
        const appointmentId = "1";
        const expectedUrl =
          PatientUrlConstants.CANCEL_MY_ACCOUNT_APPOINTMENT.replace(
            "{0}",
            appointmentId
          );
        await cancelMyAccountAppointment(appointmentId);
        expect(axios.put).toHaveBeenCalledTimes(1);
      });

      test("should make a GET request to the updateMyAccountProfilePicture", async () => {
        const appointmentId = "1";
        const expectedUrl = PatientUrlConstants.UPDATE_PROFILE_PICTURE.replace(
          "{0}",
          appointmentId
        );
        const data = new FormData();
        await updateMyAccountProfilePicture(appointmentId, data);
        expect(axios.post).toHaveBeenCalledTimes(1);
      });
    });
  });
});
