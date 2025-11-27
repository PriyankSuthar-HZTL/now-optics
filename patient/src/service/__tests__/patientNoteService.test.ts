import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";
import { PatientUrlConstants } from "../../constants/patient.url.constants";
import {
  addNewNote,
  addNoteComments,
  archiveNote,
  deleteNote,
  getAllNotes,
  getNoteComments,
} from "../notes.service";
import { AddNewCommentType, AddNewNoteType } from "@/types/notes.types";

jest.mock("axios");

describe("Patient Service", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("Patient Notes Service", () => {
    test("should make a GET request to the patient getAllNotes", async () => {
      const filterViewId = "1";
      const expectedUrl = PatientUrlConstants.GET_NOTES.replace(
        "{0}",
        filterViewId
      );
      const params = {
        pageNumber: 1,
        pageSize: 10,
        sortField: "name",
        sortDescending: true,
      };
      await getAllNotes(Number(filterViewId), params);
      expect(axios.get).toHaveBeenCalledTimes(1);
    });

    test("should make a GET request to the patient getNoteComments", async () => {
      const patientNoteId = "1";
      const expectedUrl = PatientUrlConstants.GET_COMMENTS.replace(
        "{0}",
        patientNoteId
      );
      await getNoteComments(Number(patientNoteId));
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });

    test("should make a GET request to the patient deleteNote", async () => {
      const patientNoteId = "1";
      const expectedUrl = PatientUrlConstants.DELETE_NOTE.replace(
        "{0}",
        patientNoteId
      );
      await deleteNote(Number(patientNoteId));
      expect(axios.delete).toHaveBeenCalledTimes(1);
      expect(axios.delete).toHaveBeenCalledWith(expectedUrl, HeaderConfig());
    });

    test("should make a GET request to the patient addNewNote", async () => {
      const patientNoteId = "1";
      const expectedUrl = PatientUrlConstants.ADD_NEW_NOTE;
      const payload: AddNewNoteType = {
        patientNoteCategoryId: 1,
        note: "test",
        datetime: "",
        isManualAction: true,
        patientId: 1,
        orderId: 1,
        createdAtStoreId: 1,
      };
      await addNewNote(payload);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });

    test("should make a GET request to the patient archiveNote", async () => {
      const patientNoteId = "1";
      const isManualAction = true;
      const expectedUrl = PatientUrlConstants.ARCHIVE_NOTE.replace(
        "{0}",
        patientNoteId
      ).replace("{1}", isManualAction.toString());
      await archiveNote(Number(patientNoteId), isManualAction);
      expect(axios.put).toHaveBeenCalledTimes(1);
    });

    test("should make a GET request to the patient addNoteComments", async () => {
      const patientNoteId = "1";
      const isManualAction = true;
      const expectedUrl = PatientUrlConstants.ADD_NOTES_COMMENTS;
      const payload: AddNewCommentType = {
        comment: "test",
        createdAtStoreId: 1,
        patientNoteId: 1,
      };
      await addNoteComments(payload);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });
});
