import dynamic from "next/dynamic";
import style from "./AddNewRelationModal.module.scss";
import { FunctionComponent, useEffect } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { AlertColor, Divider } from "@mui/material";
import React from "react";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import AddRelationForm from "./addRelationForm/AddRelationForm";
import { getPatient } from "@/service/demographics.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AddNewRelationProps, PatientDatatype } from "@/types/Patient.types";
import {
  SearchPatientBarProps,
} from "@root/host/src/types/addPatientModal.types";
import {
  GetAllRelationshipsTypes,
  getAllMasterSetupByType,
} from "@root/host/src/service/common.service";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { UPDATE_ADD_PATIENT_DATA } from "@root/host/src/store/reducer/addPatientReducer";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SearchPatientBar = dynamic(() => import("host/SearchPatientBar"), {
  ssr: false,
}) as FunctionComponent<SearchPatientBarProps>;

const AddNewRelationModal = (props: AddNewRelationProps) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setAddNewRelationModal(false);
  const [isPatientSelectedFromSearch, setIsPatientSelectedFromSearch] =
    React.useState(false);
  const [isEditPatient, setIsEditPatient] = React.useState(
    props?.rowDataForEdit ? true : false
  );
  const [countryCodeOptions, setCountryCodeOptions] = React.useState([]);
  const [relationTypesOptions, setRelationTypesOptions] = React.useState([]);
  const [recentlyCreatedPatientId, setRecentlyCreatedPatientId] =
    React.useState(0);

  const getaddPatientdata: any = useAppSelector(
    (state: any) => state.addPatient.data
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (recentlyCreatedPatientId) {
      setIsEditPatient(false);
      setIsPatientSelectedFromSearch(true);
      if (props.setRelatedPatientDataBySearch) {
        props.setRelatedPatientDataBySearch((prevData: any) => ({
          ...prevData,
          Id: recentlyCreatedPatientId,
          FirstName: getaddPatientdata.FirstName || prevData.FirstName,
          LastName: getaddPatientdata.LastName || prevData.LastName,
          Email: getaddPatientdata.Email || prevData.Email,
          PrimaryPhoneNo: {
            PhoneNumber:
              getaddPatientdata.PhoneNumber ||
              prevData.PrimaryPhoneNo?.PhoneNumber,
            IsdCode:
              getaddPatientdata.CountryCode || prevData.PrimaryPhoneNo?.IsdCode,
          },
          Dob: getaddPatientdata.Dob || prevData.Dob,
          GenderCode: null,
          ZipCode: getaddPatientdata.Zipcode || prevData.ZipCode,
        }));
      }
      dispatch(
        UPDATE_ADD_PATIENT_DATA({
          FirstName: "",
          LastName: "",
          Email: "",
          PhoneNumber: "",
          CountryCode: "",
          Dob: "",
        })
      );
    }
  }, [recentlyCreatedPatientId]);

  const getCountryCodeOptions = async (type: string) => {
    getAllMasterSetupByType(type)
      .then((response) => {
        if (response?.status === 200) {
          setCountryCodeOptions(response?.data?.Result);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getAllRelationshipsForPatient = async () => {
    await GetAllRelationshipsTypes()
      .then((res) => {
        setRelationTypesOptions(res?.data?.Result);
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

  React.useEffect(() => {
    getAllRelationshipsForPatient();
  }, []);

  React.useEffect(() => {
    getCountryCodeOptions("country/countrycode");
  }, []);

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  const getPatientInformationById = async (patientId: number) => {
    await getPatient(patientId)
      .then((response) => {
        setIsEditPatient(false);
        setIsPatientSelectedFromSearch(true);
        props.setRelatedPatientDataBySearch &&
          props.setRelatedPatientDataBySearch(response?.data?.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const performPatientSelectAction = (option: PatientDatatype) => {
    getPatientInformationById(option.Id);
  };

  return (
    <div
      className={`${style.addNewRelationModalContainer} ${
        isPatientSelectedFromSearch &&
        style.addNewRelationModalContainerWithForm
      } ${isEditPatient && style.addNewRelationModalContainerWithForm}`}
      data-testid="add-new-relation-modal"
    >
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>
          {!isEditPatient ? `Add New Relationship` : `Relationship Information`}
        </h1>
        <div
          className={style.closeIconWrapper}
          onClick={handleClose}
          data-testid="close-icon"
        >
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      <div
        className={`${style.modalContent} ${
          isPatientSelectedFromSearch
            ? style.modalContentWithForm
            : isEditPatient
            ? style.modalContentWithForm
            : null
        }`}
      >
        {!isEditPatient && (
          <SearchPatientBar
            performPatientSelectAction={performPatientSelectAction}
            recentlyCreatedPatientId={recentlyCreatedPatientId}
            setRecentlyCreatedPatientId={setRecentlyCreatedPatientId}
            isFromDiffModule={true}
            setSnackBar={setSnackBar}
            isCreateFromPatientModule={true}
          />
        )}
        {isPatientSelectedFromSearch && (
          <AddRelationForm
            relatedPatientDataBySearch={props.relatedPatientDataBySearch}
            patientId={props.patientId}
            setPatientId={props.setPatientId}
            setAddNewRelationModal={props.setAddNewRelationModal}
            setConsentNotChange={props.setConsentNotChange}
            consentNotChange={props.consentNotChange}
            patientData={props.patientData}
            relationTypesOptions={relationTypesOptions}
            countryCodeOptions={countryCodeOptions}
            isAddEditRelationship={props.isAddEditRelationship}
            setIsAddEditRelationship={props.setIsAddEditRelationship}
          />
        )}
        {isEditPatient && (
          <AddRelationForm
            patientId={props.patientId}
            setPatientId={props.setPatientId}
            setAddNewRelationModal={props.setAddNewRelationModal}
            rowDataForEdit={props.rowDataForEdit}
            patientData={props.patientData}
            setIsAddEditRelationship={props.setIsAddEditRelationship}
            relationTypesOptions={relationTypesOptions}
            countryCodeOptions={countryCodeOptions}
            isAddEditRelationship={props.isAddEditRelationship}
          />
        )}
      </div>
    </div>
  );
};

export default AddNewRelationModal;
