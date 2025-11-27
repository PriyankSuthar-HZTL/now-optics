import { AlertColor, Box } from "@mui/material";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import React, { FunctionComponent, useCallback, useEffect, useState } from "react";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import {
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  NUMBER_OF_SEARCH_RECORD,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { GetPatientSearchData } from "../../../../host/src/service/search.service";
import { SearchProductsDataDTO } from "../../../../host/src/types/Header.types";
import { useSnackBar } from "../../context/SnackbarContext";
import style from "./SearchPatient.module.scss";

import dynamic from "next/dynamic";
import {
  PatientDetailsDTO,
  SearchPatientBarProps,
} from "../../../../host/src/types/addPatientModal.types";

import { GetPatientAppointments } from "@/service/appointments.service";
import { GetPatientAppointmentsResponseDTO } from "@/types/appointmentsService.types";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import { AppointmentsOfPatientPrompt } from "../appointementsOfPatientPrompt/AppointmentsOfPatientPrompt";

const SearchPatientBar = dynamic(() => import("host/SearchPatientBar"), {
  ssr: false,
}) as FunctionComponent<SearchPatientBarProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

export interface SearchPatientPropsDTO {
  handleSelectPatient: (data: PatientDetailsDTO) => void;
  date: Date;
}

const SearchPatient = (props: SearchPatientPropsDTO) => {
  const apiLoading = useAxiosLoader();
  const { handleSelectPatient, date } = props;
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [phoneNumbForSearch, setPhoneNumbForSearch] = useState<string>("");
  const [recentlyCreatedPatientId, setRecentlyCreatedPatientId] =
    React.useState(0);

  const [
    hasAppointmentsForSelectedPatient,
    setHasAppointmentsForSelectedPatient,
  ] = useState<boolean>(false);

  const [patientAppointmentsData, setPatientAppointmentsData] =
    useState<GetPatientAppointmentsResponseDTO | null>(null);

  const [selectedPatientData, setSelectedPatientData] =
    useState<PatientDetailsDTO | null>(null);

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
          }
          selectPatientHandler(newOption as PatientDetailsDTO);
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

  useEffect(() => {
    //get query parmans and get the customer phone number and set it to search input. (?store_number=0027&cust_ph=9911489970&call_id=300000006182363)
    if (!!router?.query && !!router?.query?.cust_ph) {
      const customerPhonerNumber = router?.query?.cust_ph;
      setPhoneNumbForSearch(customerPhonerNumber as string);
    }
  }, [router.query]);

  // For confirmtion with patient appointments list prompt.
  const continueButtonHandler = useCallback(() => {
    if (selectedPatientData && handleSelectPatient) {
      handleSelectPatient(selectedPatientData);
    }
  }, [handleSelectPatient, selectedPatientData]);

  const backButtonHandler = () => {
    setHasAppointmentsForSelectedPatient(false);
    setSelectedPatientData(null);
    setPatientAppointmentsData(null);
  };

  //getPatient appointments;
  const selectPatientHandler = async (
    selectedPatientData: PatientDetailsDTO
  ) => {
    await GetPatientAppointments(
      String(selectedPatientData?.Id),
      dayjs(date).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
    )
      .then((response) => {
        // if hasAppointments:true/false;
        if (response?.data?.Result?.HasAppointments) {
          setHasAppointmentsForSelectedPatient(true);
          setPatientAppointmentsData(response.data);
          setSelectedPatientData(selectedPatientData);
        } else {
          handleSelectPatient(selectedPatientData);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const performPatientSelectAction = (option: SearchProductsDataDTO) => {
    let newOption = {
      Id: option.Id,
      FirstName: option.FirstName,
      LastName: option.LastName,
      Email: option.Email,
      PhoneNumber: {
        PhoneNumber: option.PhoneNumber.PhoneNumber,
        IsdCode: option.PhoneNumber.IsdCode,
      },
      Dob: option.Dob,
      CreatedAtStoreNumber: option?.CreatedAtStoreNumber,
    };
    selectPatientHandler(newOption);
  };

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  return (
    <Box className={style.serachPatientWrapper}>
      <SearchPatientBar
        performPatientSelectAction={performPatientSelectAction}
        recentlyCreatedPatientId={recentlyCreatedPatientId}
        setRecentlyCreatedPatientId={setRecentlyCreatedPatientId}
        isFromDiffModule={true}
        setSnackBar={setSnackBar}
        phoneNumbForSearch={phoneNumbForSearch}
      />
      {hasAppointmentsForSelectedPatient && (
        <AppointmentsOfPatientPrompt
          data={patientAppointmentsData}
          noClickHandler={backButtonHandler}
          yesClickHandler={continueButtonHandler}
          open={hasAppointmentsForSelectedPatient}
          onClose={backButtonHandler}
        />
      )}
    </Box>
  );
};

export default SearchPatient;
