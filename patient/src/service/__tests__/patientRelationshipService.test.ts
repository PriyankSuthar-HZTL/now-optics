import axios from "axios";
import {
  getPatientRelationships,
  unlinkPatientRelationship,
  validateUnlinkRelationship,
} from "../relationships.service";
import { PatientUrlConstants } from "../../constants/patient.url.constants";
import { unlinkPatientRelationshipPayloadType } from "@/types/Patient.types";

jest.mock("axios");

describe("Patient Relationship Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetPatientRelationshipGrid", () => {
    test("should make a GET request to the patient relationship grid end point", async () => {
      const patientId = "1";
      const expectedUrl = PatientUrlConstants.GET_PATIENT_RELATIONSHIPS.replace(
        "{0}",
        patientId
      );

      const params = {
        pageNumber: 1,
        pageSize: 10,
        sortColumn: "name",
        sortOrder: "asc",
      };
      await getPatientRelationships(patientId, params);

      expect(axios.get).toHaveBeenCalledTimes(1);
    });

    test("should make a PUT request to unlinkPatientRelationship", async () => {
      const expectedUrl = PatientUrlConstants.UNLINK_PATIENT_RELATIONSHIP;

      const data: unlinkPatientRelationshipPayloadType = {
        patientId: 1,
        phone: {
          isdCode: "91",
          phoneNumber: "1234567890",
        },
      };
      await unlinkPatientRelationship(data);
      expect(axios.put).toHaveBeenCalledTimes(1);
    });

    test("should make a GET request to validateUnlinkRelationship", async () => {
      const expectedUrl =
        PatientUrlConstants.VALIDATE_UNLINK_PATIENT_RELATIONSHIP;

      const data: unlinkPatientRelationshipPayloadType = {
        patientId: 1,
        phone: {
          isdCode: "91",
          phoneNumber: "1234567890",
        },
      };
      await validateUnlinkRelationship(data);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });
});
