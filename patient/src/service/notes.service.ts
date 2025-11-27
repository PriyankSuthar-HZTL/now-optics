import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { AddNewNoteType, AddNewCommentType } from "@/types/notes.types";

export const getAllNotes = async (
  patientId: number,
  filterViewId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_NOTES.replace("{0}", patientId.toString()).replace(
      "{1}",
      filterViewId.toString()
    ),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const getNoteComments = async (patientNoteId: number) =>
  await axios.get(
    PatientUrlConstants.GET_COMMENTS.replace("{0}", patientNoteId.toString()),
    HeaderConfig()
  );

export const getNotesCategory = async () =>
  await axios.get(PatientUrlConstants.GET_NOTES_CATEGORY, HeaderConfig());

export const deleteNote = async (patientNoteId: number) =>
  await axios.delete(
    PatientUrlConstants.DELETE_NOTE.replace("{0}", patientNoteId.toString()),
    HeaderConfig()
  );

export const addNewNote = async (payload: AddNewNoteType) =>
  await axios.post(PatientUrlConstants.ADD_NEW_NOTE, payload, HeaderConfig());

export const archiveNote = async (
  patientNoteId: number,
  isManualAction: boolean
) =>
  await axios.put(
    PatientUrlConstants.ARCHIVE_NOTE.replace(
      "{0}",
      patientNoteId.toString()
    ).replace("{1}", isManualAction.toString()),
    {},
    HeaderConfig()
  );

export const addNoteComments = async (payload: AddNewCommentType) =>
  await axios.post(
    PatientUrlConstants.ADD_NOTES_COMMENTS,
    payload,
    HeaderConfig()
  );
