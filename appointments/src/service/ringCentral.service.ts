import { RingCentralConstants } from "@/constants/ringCentral.url.constants";
import {
  AddNewNoteType,
  RingCentralCallReportDTO,
} from "@/types/ringCentral.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const postRingCentralReportEvent = (
  payload: RingCentralCallReportDTO
) => {
  return axios.post(
    RingCentralConstants.ADD_RING_CENTRAL_CALL_DATA_REPORT,
    payload,
    {
      headers: {
        ...HeaderConfig().headers,
      },
    }
  );
};

export const getNotesCategory = async () =>
  await axios.get(RingCentralConstants.GET_NOTES_CATEGORY, HeaderConfig());

export const addNewNote = async (payload: AddNewNoteType) =>
  await axios.post(RingCentralConstants.ADD_NEW_NOTE, payload, HeaderConfig());
