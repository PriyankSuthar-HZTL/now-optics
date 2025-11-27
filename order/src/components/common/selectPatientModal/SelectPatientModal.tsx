import { useRouter } from "next/router";
import { selectPatientModalPropsType } from "@/types/ProductDetail.types";
import { Modal, AlertColor } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";
import PrescriptionFoundView from "./prescriptionFoundView/PrescriptionFoundView";
import PrescriptionNotFoundView from "./prescriptionNotFoundView/PrescriptionNotFoundView";
import PrescriptionLoadingView from "./prescriptionLoadingView/PrescriptionLoadingView";
import SelectPatientAssociateModal from "@root/host/src/components/selectPatientAssociateModal/SelectPatientAssociateModal";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  productTypeCode,
} from "@/constants/productDetail.constants";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";

const SelectPatientModal = ({
  isVisible,
  toggle,
  handleShowPrescription,
  setFaViewSelectedUser,
  handleAddNewPrescriptionClick,
  handleAddToCart,
  isFrameOnly,
  setSelectedPrescriptionId,
  selectedPrescriptionId,
  isOtc,
  selectedOtcProductQty,
  contactBoxSelection,
  brandName,
  setShowBrandChangeModel,
  patientId,
  selectedPatient,
  setSelectedPatient,
  setShowSingleLensWarningModel,
  showSearchScreen,
  setShowSearchScreen,
  selectedLens,
  productType,
  userType,
  eyeglassValues,
  setEyeglassValues,
  getVariantIdForContactRx,
  brandId,
  isBrandSame,
  selectedStore,
  onNext,
  setSelectedPrescriptionInfo,
}: selectPatientModalPropsType) => {
  const [userInput, setuserInput] = useState<string>("");

  const [showPrescriptionScreen, setShowPrescriptionScreen] =
    useState<boolean>(false);
  const [showNotFoundScreen, setShowNotFoundScreen] = useState<boolean>(false);
  const [selectPatientData, setSelectPatientData] = useState<
    selectPatientDataTypes[] | null
  >(null);
  const [isPatientSearching, setIsPatientSearching] = useState<boolean>(false);
  const [selectedPrescriptionData, setSelectedPrescriptionData] =
    useState<any>(null);
  const { showSnackBar } = useSnackBar();

  //TODO: update the type of prescription according to data from API
  const timeoutRef = useRef<NodeJS.Timeout | string | number | undefined>();

  useEffect(() => {
    setFaViewSelectedUser(selectedPatient);
  }, [selectedPatient]);

  const router = useRouter();

  useEffect(() => {
    setSelectedPatient(
      JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
    );
  }, [
    userType === USER_TYPE.ASSOCIATE &&
      typeof window !== "undefined" &&
      JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)?.Id,
  ]);
  useEffect(() => {
    if (
      (productType === productTypeCode.CONTACT ||
        productType === productTypeCode.FRAME) &&
      router?.query?.PatientId &&
      !selectedPatient?.Id
    ) {
      const patient = {
        Id: parseInt(router?.query?.PatientId as string),
        FirstName: "",
        LastName: "",
        Email: "",
        Dob: "",
        PhoneNumber: {
          IsdCode: "",
          PhoneNumber: "",
        },
      };
      setSelectedPatient(patient);
      setShowSearchScreen(true);
    }
  }, [router?.query, selectedPatient, router?.isReady]);

  useEffect(() => {
    if (userInput.length > 0) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(debounceApiCall, 800);
    }
  }, [userInput]);

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setuserInput(value);
  };

  const handleContinueClick = () => {
    if (isFrameOnly && selectedPatient) handleAddToCart(true);
    else if (isOtc && selectedPatient)
      handleAddToCart(false, "OC", selectedOtcProductQty, "N");
    else if (selectedPatient) {
      setShowSearchScreen(true);
    } else toggle();
  };

  const debounceApiCall = () => {
    setIsPatientSearching(true);
    if (userInput.length > 0) {
      GetPatientSearchData(userInput, "10")
        .then((res) => {
          setIsPatientSearching(false);
          setSelectPatientData(res.data.Result);
        })
        .catch((err) => {
          setIsPatientSearching(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const saveAndAddToCart = (selectedPrescriptionId: number) => {
    setShowSearchScreen(false);

    if (selectedPrescriptionId) {
      // TODO : WILL REMOVE AFTER TESTING
      // setShowPrescriptionScreen(true);
      if (
        router?.query?.Ordercategory === "E" &&
        router?.query?.PrescriptionId
      ) {
        setShowPrescriptionScreen(true);
      } else {
        if (onNext) onNext(selectedPrescriptionData);
      }
    } else {
      setShowNotFoundScreen(true);
    }
  };
  const handleLoadingScreenContinue = (selectedPrescriptionId: number) => {
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({
        rxId: selectedPrescriptionId,
      })
    );
    // setSelectedPrescriptionId(selectedPrescriptionId);
    let brandSame = false;
    if (isBrandSame) {
      brandSame = isBrandSame(
        selectedPrescriptionData?.LeftSubBrandId,
        selectedPrescriptionData?.RightSubBrandId
      );
    }
    if (productType === productTypeCode.CONTACT && brandSame) {
      getVariantIdForContactRx(selectedPrescriptionId, null, saveAndAddToCart);
    } else {
      setShowSearchScreen(false);
      if (selectedPrescriptionId) {
        // TODO : WILL REMOVE AFTER TESTING
        // setShowPrescriptionScreen(true);
        if (
          router?.query?.Ordercategory === "E" &&
          router?.query?.PrescriptionId
        ) {
          setShowPrescriptionScreen(true);
        } else {
          if (onNext) onNext(selectedPrescriptionData);
        }
      } else {
        setShowNotFoundScreen(true);
      }
    }
  };

  const handleClose = () => {
    setuserInput("");
    setSelectedPatient(null);
    setShowSearchScreen(false);
    setShowPrescriptionScreen(false);
    setShowNotFoundScreen(false);
    toggle();
  };

  const handlePrescriptionfoundBack = () => {
    setShowPrescriptionScreen(false);
    setShowSearchScreen(true);
  };

  return (
    <Modal
      open={isVisible}
      onClose={handleClose}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-testid="select-patient-modal"
    >
      <>
        {showSearchScreen && !showPrescriptionScreen ? (
          <PrescriptionLoadingView
            toggle={handleClose}
            selectedPatient={selectedPatient}
            handleLoadingScreenContinue={handleLoadingScreenContinue}
            userType={userType}
            setShowPrescriptionLoading={setShowSearchScreen}
            productType={productType}
            setShowPrescriptionNotFound={setShowNotFoundScreen}
            handleShowPrescription={handleShowPrescription}
            handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
            patientId={selectedPatient?.Id.toString() || patientId}
            setSelectedPrescriptionData={setSelectedPrescriptionData}
            storeId={selectedStore}
            setSelectedPrescriptionId={setSelectedPrescriptionId}
            setSelectedPrescriptionInfo={setSelectedPrescriptionInfo}
          />
        ) : showPrescriptionScreen && !showNotFoundScreen ? (
          <PrescriptionFoundView
            toggle={handleClose}
            handlePrescriptionfoundBack={handlePrescriptionfoundBack}
            showPrescription={handleShowPrescription}
            selectedPrescriptionId={selectedPrescriptionId}
            contactBoxSelection={contactBoxSelection}
            brandName={brandName}
            setShowBrandChangeModel={setShowBrandChangeModel}
            productType={productType}
            eyeglassValues={eyeglassValues}
            setEyeglassValues={setEyeglassValues}
            brandId={brandId || 0}
          />
        ) : showNotFoundScreen ? (
          <PrescriptionNotFoundView
            toggle={handleClose}
            type="expired"
            handleShowPrescription={handleShowPrescription}
            handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
          />
        ) : (
          <SelectPatientAssociateModal
            toggle={handleClose}
            userInput={userInput}
            handleUserInput={handleUserInput}
            selectPatientData={selectPatientData}
            selectedPatient={selectedPatient}
            setSelectedPatient={setSelectedPatient}
            handleContinueClick={handleContinueClick}
            isLoading={isPatientSearching}
          />
        )}
      </>
    </Modal>
  );
};

export default SelectPatientModal;
