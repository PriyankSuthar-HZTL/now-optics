import "@testing-library/jest-dom";
import dayjs from "dayjs";

import { fireEvent, render, waitFor } from "@testing-library/react";

import PatientInformation, { onSubmitPatientInformation } from "../index";

const PATIENT_ID = "2";

describe("Information", () => {
  it("renders Information Component", () => {
    const defaultValues = {
      firstName: "",
      lastName: "",
      primaryIsdCode: "",
      primaryPhoneNumber: "",
      gender: "",
      age: 0,
      language: "",
      dob: "",
      email: "",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    };
    const onSubmit = jest.fn();
    const setShowVerificationModal = jest.fn();
    const isVerificationNeeded = {
      email: false,
      mobile: false,
    };
    const getPatientInformation = jest.fn();
    const setPatient = jest.fn();

    render(
      <PatientInformation
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={false}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        patientId={parseInt(PATIENT_ID)}
        setPatient={setPatient}
        getPatientInformation={getPatientInformation}
      />
    );
  });

  it("renders Information Component with secondary number", () => {
    const defaultValues = {
      firstName: "shubham",
      lastName: "saxena",
      primaryIsdCode: "+91",
      primaryPhoneNumber: "1234567890",
      gender: "M",
      age: 18,
      language: "EN-us",
      dob: dayjs(),
      email: "shubham20794@gmail.com",
      secondaryIsdCode: "+91",
      secondaryPhoneNumber: "9876543210",
    };
    const onSubmit = jest.fn();
    const setShowVerificationModal = jest.fn();
    const isVerificationNeeded = {
      email: false,
      mobile: false,
    };
    const getPatientInformation = jest.fn();
    const setPatient = jest.fn();

    render(
      <PatientInformation
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={false}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        patientId={parseInt(PATIENT_ID)}
        setPatient={setPatient}
        getPatientInformation={getPatientInformation}
      />
    );
  });

  it("calls onSubmit on click update button", () => {
    const defaultValues = {
      firstName: "shubham",
      lastName: "saxena",
      primaryIsdCode: "+91",
      primaryPhoneNumber: "1234567890",
      gender: "M",
      age: 18,
      language: "EN-us",
      dob: dayjs(),
      email: "shubham20794@gmail.com",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    };
    const onSubmit = jest.fn();
    const setShowVerificationModal = jest.fn();
    const isVerificationNeeded = {
      email: false,
      mobile: false,
    };
    const getPatientInformation = jest.fn();
    const setPatient = jest.fn();

    const { getByTestId } = render(
      <PatientInformation
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={false}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        patientId={parseInt(PATIENT_ID)}
        setPatient={setPatient}
        getPatientInformation={getPatientInformation}
      />
    );

    waitFor(() => {
      const updateButton = getByTestId("patient-info-update-button");
      fireEvent.click(updateButton);
      expect(onSubmit).toHaveBeenCalled();
    });
  });

  it("does not calls onSubmit on click update button if form has errors", () => {
    const defaultValues = {
      firstName: "shubham",
      lastName: "saxena",
      primaryIsdCode: "+91",
      primaryPhoneNumber: "1234567890",
      gender: "M",
      age: 18,
      language: "EN-us",
      dob: dayjs(),
      email: "",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    };
    const onSubmit = jest.fn();
    const setShowVerificationModal = jest.fn();
    const isVerificationNeeded = {
      email: false,
      mobile: false,
    };
    const getPatientInformation = jest.fn();
    const setPatient = jest.fn();

    const { getByTestId } = render(
      <PatientInformation
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={false}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        patientId={parseInt(PATIENT_ID)}
        setPatient={setPatient}
        getPatientInformation={getPatientInformation}
      />
    );

    waitFor(() => {
      const updateButton = getByTestId("patient-info-update-button");
      fireEvent.click(updateButton);
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it("renders Information Component with errors", () => {
    const defaultValues = {
      firstName: "",
      lastName: "",
      primaryIsdCode: "",
      primaryPhoneNumber: "",
      gender: "",
      age: 0,
      language: "",
      dob: dayjs(),
      email: "",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    };
    const onSubmit = jest.fn();
    const setShowVerificationModal = jest.fn();
    const isVerificationNeeded = {
      email: false,
      mobile: false,
    };
    const getPatientInformation = jest.fn();
    const setPatient = jest.fn();

    const { getByTestId } = render(
      <PatientInformation
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        disableLanguageSelection={false}
        disabledAddPhoneBtn={false}
        showVerificationModal={false}
        setShowVerificationModal={setShowVerificationModal}
        isVerificationNeeded={isVerificationNeeded}
        patientId={parseInt(PATIENT_ID)}
        setPatient={setPatient}
        getPatientInformation={getPatientInformation}
      />
    );

    waitFor(() => {
      const updateButton = getByTestId("patient-info-update-button");
      fireEvent.click(updateButton);
    });

    waitFor(() => {
      const firstNameError = getByTestId("patient-info-error-firstname");
      expect(firstNameError).toBeInTheDocument();
    });
  });

  it("it calls onSubmitPatientInformation", () => {
    const defaultValues = {
      firstName: "shubham",
      lastName: "saxena",
      primaryIsdCode: "+91",
      primaryPhoneNumber: "1234567890",
      gender: "M",
      age: 18,
      language: "EN-us",
      dob: dayjs(),
      email: "shubham20794@gmail.com",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    };
    const onSubmit = jest.fn();
    const setError = jest.fn();
    const setNewPhoneAndEmail = jest.fn();
    const setValue = jest.fn();

    onSubmitPatientInformation(
      defaultValues,
      setError,
      onSubmit,
      setNewPhoneAndEmail,
      setValue
    );

    waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });
});
