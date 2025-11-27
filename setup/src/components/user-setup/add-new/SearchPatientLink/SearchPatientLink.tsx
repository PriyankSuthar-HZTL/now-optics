import React from "react";
import style from "./SearchPatientLink.module.scss";
import {
  AlertColor,
} from "@mui/material";
import Image from "next/image";
import crossIcon from "../../../../../../assets/Images/icons/crossIcon.svg";
import { useEffect } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  PatientDetailsDTO,
  SearchPatientBarProps,
} from "@root/host/src/types/addPatientModal.types";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import dynamic from "next/dynamic";
import { UserSetupUserTableDataResultDTO } from "@/types/userSetup.types";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import {
  NUMBER_OF_SEARCH_RECORD,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { LinkPatientSetupApi } from "@/service/userSetup.service";
const SearchPatientBar = dynamic(() => import("Host/SearchPatientBar"), {
  ssr: false,
}) as React.FunctionComponent<SearchPatientBarProps>;

const SearchPatientLink = (props: {
  getLinkPatientSetup: UserSetupUserTableDataResultDTO | null;
  setModalLinkedOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getUserSetupUserTableData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [recentlyCreatedPatientId, setRecentlyCreatedPatientId] =
    React.useState(0);
  const [selectedPatient, setSelectedPatient] =
    React.useState<selectPatientDataTypes | null>(null);

  const performPatientSelectAction = (option: selectPatientDataTypes) => {
    setSelectedPatient(option);
  };
  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  useEffect(() => {
    if (selectedPatient !== null) setPatientLink();
  }, [selectedPatient]);

  useEffect(() => {
    if (recentlyCreatedPatientId) {
      let newOption: PatientDetailsDTO;
      GetPatientSearchData(
        recentlyCreatedPatientId.toString(),
        NUMBER_OF_SEARCH_RECORD
      )
        .then(({ data }) => {
          if (data && data.Result) {
            newOption = {
              Id: data.Result[0].Id,
              FirstName: data.Result[0].FirstName,
              LastName: data.Result[0].LastName,
              Email: data.Result[0].Email,
              PhoneNumber: {
                PhoneNumber: data.Result[0].PhoneNumber.PhoneNumber,
                IsdCode: data.Result[0].PhoneNumber.IsdCode,
              },
              Dob: data.Result[0].Dob,
              CreatedAtStoreNumber: data.Result[0]?.CreatedAtStoreNumber,
            };
            performPatientSelectAction(newOption);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [recentlyCreatedPatientId]);

  const setPatientLink = () => {
    LinkPatientSetupApi({
      patientId: selectedPatient!.Id,
      userId: props!.getLinkPatientSetup!.Id,
    })
      .then((res: any) => {
        showSnackBar(
          "Patient linked successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        props.getUserSetupUserTableData();
        props.setModalLinkedOpen(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  return (
    <div className={style.selectPatientModalContainer}>
      <Image
        src={crossIcon}
        alt="cross-icon"
        height={12}
        width={12}
        className={style.crossIcon}
        onClick={() => props.setModalLinkedOpen(false)}
        data-testid="selectPatientInputView-cross"
      />
      <span
        className={style.heading}
        data-testid="select-patient-modal-heading"
      >
        To continue with the patient,
        <br /> search and select the patient or add new patient
      </span>

      <div className={style.inputContainer}>
        <SearchPatientBar
          performPatientSelectAction={performPatientSelectAction}
          recentlyCreatedPatientId={recentlyCreatedPatientId}
          setRecentlyCreatedPatientId={setRecentlyCreatedPatientId}
          isFromDiffModule={true}
          setSnackBar={setSnackBar}
        />
      </div>
    </div>
  );
};

export default SearchPatientLink;
