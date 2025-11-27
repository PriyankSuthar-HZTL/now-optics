import React from "react";
import {
  CommonTableSkeletonProps,
  ModalSectionProps,
} from "@/types/ProductDetail.types";
import { FunctionComponent } from "react";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  otcProductType,
  productTypeCode,
} from "@/constants/productDetail.constants";
import {
  AddNewRxPrescriptionModalPropsDTO,
  ContactRxPrescriptionDTO,
} from "@root/patient/src/types/Patient.types";
import { useRouter } from "next/router";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { convertRxForLocalStorageInGuest } from "@/utils/rx.utils";
import SelectLensesModal from "@/components/common/selectLensesModal/SelectLensesModal";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import FindPrescriptionModal from "@/components/pdp/productDetails/common/findPrescriptionModal/FindPrescriptionModal";
import Prescription from "@/components/prescription/Prescription";
import SelectPatientModal from "@/components/common/selectPatientModal/SelectPatientModal";
import StockQuantityModal from "@/components/pdp/productDetails/common/stockQuantityModal/StockQuantityModal";
import PrescriptionLoadingView from "@/components/common/selectPatientModal/prescriptionLoadingView/PrescriptionLoadingView";
import ChangeBrandConfirmationModal from "@/components/common/selectPatientModal/prescriptionFoundView/ChangeBrandConfirmationModel/ChangeBrandConfirmationModel";
import PrescriptionFoundView from "@/components/common/selectPatientModal/prescriptionFoundView/PrescriptionFoundView";
import PrescriptionNotFoundView from "@/components/common/selectPatientModal/prescriptionNotFoundView/PrescriptionNotFoundView";
import SingleLensWarningModel from "@/components/pdp/productDetails/common/SingleLensWarningModel/SingleLensWarningModel";
import i18n from "@root/host/src/language/i18n";
import CartPrescriptionGrid from "@/components/cart/productSection/cartPrescriptionGrid";
import { SignInPropsDTO } from "@root/host/src/types/auth.type";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoginForm = dynamic(() => import("host/LoginForm"), {
  ssr: false,
}) as React.FunctionComponent<SignInPropsDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as FunctionComponent<ConfirmationModalProps>;

const CommonTableSkeleton = dynamic(() => import("host/CommonTableSkeleton"), {
  ssr: false,
}) as FunctionComponent<CommonTableSkeletonProps>;

const ContactRxPrescriptionModal = dynamic(
  () => import("patient/ContactRxPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "500px" : "600px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 8 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<ContactRxPrescriptionDTO>;

const AddNewRxPrescriptionModal = dynamic(
  () => import("patient/AddNewPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "380px" : "500px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 5 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<AddNewRxPrescriptionModalPropsDTO>;

function ModalSection(props: ModalSectionProps) {
  const {
    toggleSelectLensesModal,
    showSelectLensesModal,
    handleAddPrescription,
    handleFindPrescription,
    handleContinueWithoutPrescription,
    showAddPrescriptionModal,
    setShowAddPrescriptionModal,
    showContactAddPrescriptionModal,
    setShowContactAddPrescriptionModal,
    showFindPrescriptionModal,
    togglefindPrescriptionModal,
    addPrescriptionHeaders,
    handleAddPrescriptionSave,
    handleAddToCart,
    handlefindPrescriptionBackClick,
    lensTypeSelectionData,
    prescriptionPatientId,
    productData,
    rxHeadersBasedOnBrand,
    rxHelpingTexts,
    selectedStore,
    setUserLensMaterialSelection,
    showPrescriptionPage,
    togglePrescriptionPage,
    userId,
    userType,
    setSelectedPrescriptionId,
    contactBoxSelection,
    currentStoreStockQuantity,
    eyeglassValues,
    getVariantIdForContactRx,
    handleAddNewPrescriptionClick,
    handleOpenSelectPatient,
    handleShowPrescription,
    isBrandSame,
    isFrameOnly,
    onNext,
    selectedLens,
    selectedOtcProductQty,
    selectedPatient,
    setSelectedPatient,
    selectedPrescriptionId,
    setEyeglassValues,
    setFaViewSelectedUser,
    setSelectedPrescriptionData,
    setShowBrandChangeModel,
    setShowPrescriptionLoadingView,
    setShowSearchScreen,
    setShowSingleLensWarningModel,
    showPrescriptionLoadingView,
    showSearchScreen,
    showSelectPatientModal,
    showStockQuantityModal,
    toggleStockQuantityModal,
    easyReorderData,
    handleAddContactRx,
    handleLoadingScreenContinue,
    handleOpenCloseSelectPatient,
    selectedContactColor,
    selectedEasyReorderFrequency,
    selectedPrescriptionData,
    setShowLoginPopUp,
    setShowPrescriptionFound,
    setShowPrescriptionNotFound,
    setShowSamePrescriptionModalCnf,
    setShowSelectPatientModal,
    setSnackBar,
    showBrandChangeModel,
    showLoginPopUp,
    showPrescriptionFound,
    showPrescriptionNotFound,
    showSamePrescriptionModalCnf,
    showSingleLensWarningModel,
    openRxListForGuest,
    page,
    prescriptionCount,
    rowsPerPage,
    rowsPerPageChange,
    savePrescriptionAddToCart,
    setOpenRxListForGuest,
    setPage,
    usedRxxListForSamePrescription,
  } = props;

  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const router = useRouter();
  return (
    <div>
      <SelectLensesModal
        toggle={() => toggleSelectLensesModal(false)}
        isVisible={showSelectLensesModal}
        handleAddPrescription={handleAddPrescription}
        handleFindPrescription={handleFindPrescription}
        handleContinueWithoutPrescription={handleContinueWithoutPrescription}
      />
      <PrimaryModal
        modalOpen={showAddPrescriptionModal as boolean}
        setModalOpen={setShowAddPrescriptionModal}
        modalInner={
          <AddNewRxPrescriptionModal
            showDescription={true}
            showDropdown={false}
            uploadImage={true}
            viewMode={false}
            headingTitle="Add Spectacle Prescription"
            prescriptionType="eyeglass"
            setModalOpen={setShowAddPrescriptionModal}
            prescriptionHeaders={addPrescriptionHeaders}
            type="patientEyeglass"
            addPrescription={handleAddPrescriptionSave}
            storeId={selectedStore as string}
            patientId={
              userType === USER_TYPE.PATIENT && userId
                ? (userId as string)
                : (prescriptionPatientId as string)
            }
            userType={userType as string}
            buttonText={
              productData?.ProductType === productTypeCode.CONTACT
                ? "Save and add to cart"
                : "Save and continue"
            }
            showOnlyExpiryDate={userType !== USER_TYPE.ASSOCIATE ? true : false}
            showSnackBar={showSnackBar}
            fetchRecaptchaToken={fetchRecaptchaToken}
            noDiagnosisCode={true}
            noDoctorName={true}
          />
        }
        cstmStyle={"patientAddNewPrescriptionModal"}
      />
      <PrimaryModal
        modalOpen={showContactAddPrescriptionModal}
        setModalOpen={setShowContactAddPrescriptionModal}
        modalInner={
          <ContactRxPrescriptionModal
            addPrescription={handleAddPrescriptionSave}
            headingTitle="Add Contact Prescription"
            helpingTexts={rxHelpingTexts}
            showSnackBar={showSnackBar}
            isOrderFlow={true}
            patientId={
              userType === USER_TYPE.PATIENT && userId
                ? userId
                : prescriptionPatientId
            }
            storeId={selectedStore}
            setModalOpen={setShowContactAddPrescriptionModal}
            uploadImage={true}
            userType={userType as string}
            rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
            disableAllInputs={false}
            noDiagnosisCode={true}
            noDoctorName={true}
            fetchRecaptchaToken={fetchRecaptchaToken}
          />
        }
        cstmStyle={"patientMarketingTableModal"}
      />
      <FindPrescriptionModal
        toggle={togglefindPrescriptionModal}
        isVisible={showFindPrescriptionModal}
        handleBackClick={handlefindPrescriptionBackClick}
      />
      <Prescription
        toggle={togglePrescriptionPage}
        isVisible={showPrescriptionPage}
        handleSubmit={handleAddToCart}
        data={lensTypeSelectionData}
        productData={productData}
        setUserLensMaterialSelection={setUserLensMaterialSelection}
      />
      <SelectPatientModal
        isVisible={showSelectPatientModal}
        toggle={handleOpenSelectPatient}
        handleShowPrescription={handleShowPrescription}
        setFaViewSelectedUser={setFaViewSelectedUser}
        handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
        handleAddToCart={handleAddToCart}
        isFrameOnly={isFrameOnly}
        setSelectedPrescriptionId={setSelectedPrescriptionId}
        selectedPrescriptionId={selectedPrescriptionId}
        selectedOtcProductQty={selectedOtcProductQty}
        isOtc={productData?.ProductType === otcProductType}
        contactBoxSelection={contactBoxSelection}
        brandName={productData?.ContactLensDetail?.Brand || ""}
        brandId={productData?.ContactLensDetail?.SubBrandId || 0}
        setShowBrandChangeModel={setShowBrandChangeModel}
        patientId={userId}
        selectedPatient={props.selectedPatient}
        setSelectedPatient={props.setSelectedPatient}
        setShowSingleLensWarningModel={setShowSingleLensWarningModel}
        showSearchScreen={showSearchScreen}
        setShowSearchScreen={setShowSearchScreen}
        selectedLens={selectedLens}
        productType={productData?.ProductType}
        userType={userType}
        eyeglassValues={eyeglassValues}
        setEyeglassValues={setEyeglassValues}
        getVariantIdForContactRx={getVariantIdForContactRx}
        isBrandSame={isBrandSame}
        selectedStore={selectedStore}
        onNext={onNext}
        setSelectedPrescriptionInfo={setSelectedPrescriptionData}
      />
      {showStockQuantityModal && (
        <StockQuantityModal
          isVisible={showStockQuantityModal}
          toggle={() => toggleStockQuantityModal(false)}
          productVariantId={
            (productData?.FrameDetail?.VariantId?.toString() as string) ||
            (productData?.ContactLensDetail?.VariantId?.toString() as string)
          }
          productVariantNumber={
            (productData?.FrameDetail?.VariantNumber.toString() as string) ||
            (productData?.ContactLensDetail?.VariantNumber.toString() as string)
          }
          productCode={
            productData?.FrameDetail?.Model ||
            productData?.ContactLensDetail?.Model
          }
          currentStockQuantity={currentStoreStockQuantity}
        />
      )}
      {showPrescriptionLoadingView && (
        <PrimaryModal
          modalOpen={showPrescriptionLoadingView}
          setModalOpen={setShowPrescriptionLoadingView}
          cstmStyle={"prescriptionLoadingModal"}
          modalInner={
            <PrescriptionLoadingView
              toggle={() => setShowPrescriptionLoadingView(false)}
              selectedPatient={{
                Id: parseInt(userId || ""),
                ...props.selectedPatient,
              }}
              handleLoadingScreenContinue={handleLoadingScreenContinue}
              userType={userType}
              productType={productData?.ProductType}
              setShowPrescriptionNotFound={setShowPrescriptionNotFound}
              setShowPrescriptionLoading={setShowPrescriptionLoadingView}
              handleShowPrescription={handleShowPrescription}
              handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
              patientId={
                userType === USER_TYPE.PATIENT && userId
                  ? userId
                  : prescriptionPatientId
              }
              setSelectedPrescriptionData={setSelectedPrescriptionData}
              storeId={selectedStore}
              setSelectedPrescriptionId={setSelectedPrescriptionId}
              isOrderFlow={true}
            />
          }
        />
      )}
      {showBrandChangeModel && (
        <PrimaryModal
          modalOpen={showBrandChangeModel}
          setModalOpen={setShowBrandChangeModel}
          cstmStyle={"changeBrandModal"}
          modalInner={
            <ChangeBrandConfirmationModal
              handleAddContactRx={handleAddContactRx}
              setModalOpen={setShowBrandChangeModel}
              toggle={handleOpenCloseSelectPatient}
              userType={userType}
              productBrand={productData?.ContactLensDetail?.SubBrand}
              leftPrescriptionBrand={
                router?.query?.Ordercategory === "E" &&
                router?.query?.PrescriptionId
                  ? eyeglassValues?.LeftEyeEntity?.BrandName
                  : selectedPrescriptionData?.LeftSubBrandName
              }
              rightPrescriptionBrand={
                router?.query?.Ordercategory === "E" &&
                router?.query?.PrescriptionId
                  ? eyeglassValues?.RightEyeEntity?.BrandName
                  : selectedPrescriptionData?.RightSubBrandName
              }
            />
          }
        />
      )}
      {showPrescriptionFound && (
        <PrimaryModal
          modalOpen={showPrescriptionFound}
          setModalOpen={setShowPrescriptionFound}
          cstmStyle={"prescriptionFoundModal"}
          modalInner={
            <PrescriptionFoundView
              productType={productData?.ProductType}
              toggle={() => setShowPrescriptionFound(false)}
              handlePrescriptionfoundBack={() => {
                setShowPrescriptionLoadingView(true);
                setShowPrescriptionFound(false);
              }}
              showPrescription={handleShowPrescription}
              selectedPrescriptionId={selectedPrescriptionId}
              userType={userType}
              contactBoxSelection={contactBoxSelection}
              brandName={productData?.ContactLensDetail?.Brand}
              setShowBrandChangeModel={setShowBrandChangeModel}
              eyeglassValues={eyeglassValues}
              setEyeglassValues={setEyeglassValues}
              brandId={productData?.ContactLensDetail?.SubBrandId}
            />
          }
        />
      )}
      {showPrescriptionNotFound && (
        <PrimaryModal
          modalOpen={showPrescriptionNotFound}
          setModalOpen={setShowPrescriptionNotFound}
          cstmStyle={"prescriptionNotFoundModal"}
          modalInner={
            <PrescriptionNotFoundView
              toggle={() => setShowPrescriptionNotFound(false)}
              type="expired"
              handleShowPrescription={handleShowPrescription}
              handleAddNewPrescriptionClick={handleAddNewPrescriptionClick}
              userType={userType}
            />
          }
        />
      )}
      {showSingleLensWarningModel && (
        <PrimaryModal
          modalOpen={showSingleLensWarningModel}
          setModalOpen={setShowSingleLensWarningModel}
          cstmStyle={"singleLensWarningModel"}
          modalInner={
            <SingleLensWarningModel
              contactBoxSelection={contactBoxSelection}
              productName={productData?.ContactLensDetail?.ProductName}
              productBrand={productData?.ContactLensDetail?.Brand}
              brandId={productData?.ContactLensDetail?.SubBrandId}
              colorId={selectedContactColor?.ColorId}
              masterProductId={productData?.ContactLensDetail?.MasterProductId}
              model={productData?.ContactLensDetail?.Model}
              variantId={productData?.ContactLensDetail?.VariantId}
              patientId={props.selectedPatient?.Id?.toString()}
              userId={userId}
              userType={userType}
              setModelOpen={setShowSingleLensWarningModel}
              setShowSelectPatientModal={setShowSelectPatientModal}
              toggleSelectLensesModal={toggleSelectLensesModal}
              setShowSearchScreen={setShowSearchScreen}
              productEligibleForEasyReorder={easyReorderData ? true : false}
              selectedEasyReorderFrequency={selectedEasyReorderFrequency}
            />
          }
        />
      )}
      {showLoginPopUp && !userType && (
        <PrimaryModal
          modalOpen={showLoginPopUp}
          setModalOpen={setShowLoginPopUp}
          cstmStyle={"loginPopUpModal"}
          modalInner={
            <LoginForm
              setSnackBar={setSnackBar}
              formHead={"Sign Into Your Account"}
              formMessage={""}
              cstmStyles="sideBar"
              t={i18n.t}
            />
          }
        />
      )}
      {showSamePrescriptionModalCnf && (
        <ConfirmationModal
          btnOneText="No"
          btnTwoText="yes"
          content="Do you want to use the same prescription?"
          handleClose={() => setShowSamePrescriptionModalCnf(false)}
          performAction={() => {
            if (usedRxxListForSamePrescription.length === 1) {
              const data = convertRxForLocalStorageInGuest(
                usedRxxListForSamePrescription[0]
              );
              setShowSamePrescriptionModalCnf(false);
              savePrescriptionAddToCart(data);
            } else {
              setShowSamePrescriptionModalCnf(false);
              setOpenRxListForGuest(true);
            }
          }}
          Id={0}
          open={showSamePrescriptionModalCnf}
          isRxGuestGridCartFlow={true}
          performActionForRxGuestGridCart={handleContinueWithoutPrescription}
        />
      )}
      {openRxListForGuest && (
        <PrimaryModal
          modalOpen={openRxListForGuest}
          modalInner={
            <CartPrescriptionGrid
              setModalOpen={setOpenRxListForGuest}
              rxList={usedRxxListForSamePrescription}
              handleAddNewRx={handleAddNewPrescriptionClick}
              savePrescriptionAddToCart={savePrescriptionAddToCart}
              handleContinueWithoutPrescription={
                handleContinueWithoutPrescription
              }
              rxCount={prescriptionCount}
              rowsPerPage={rowsPerPage}
              rowsPerPageChange={rowsPerPageChange}
              page={page}
              setPage={setPage}
            />
          }
          cstmStyle="prescriptionLoadingModal"
        />
      )}
    </div>
  );
}

export default ModalSection;
