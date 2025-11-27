import {
  FC,
  FunctionComponent,
  useState,
} from "react";
import style from "./RxApprovalRejectPopup.module.scss";
import { RxApprovalRejectPopupModalContentDTO } from "@/types/PendingWebOrder.types";
import { AlertColor, Button } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ContactRxPrescriptionDTO } from "@root/patient/src/types/Patient.types";
import { CommonTableSkeletonProps } from "@/types/ProductDetail.types";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import RejectionReasonModal from "./RejectionReasonModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { saveApproveOrRejectRx } from "@/service/pendingWebOrder.service";
import { AddPrescriptionDTO } from "@root/host/src/types/MyAccount.types";
import { ONLINE_RX_STATUS_CODE } from "@/constants/pendingWebOrder.constants";
import { updatePatientPrescription } from "../../../../patient/src/service/rx.servics";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const CommonTableSkeleton = dynamic(
  () => import("host/CommonTableSkeleton"),
  {
  ssr: false,
  }
) as FunctionComponent<CommonTableSkeletonProps>;
const PdfImagePreview = dynamic(() => import("patient/pdfImagePreview"), {
  ssr: false,
}) as React.FunctionComponent<{
  isImage: boolean;
  srcUrl: string;
  isPdf: boolean;
  pdfFile?: File | null;
}>;
const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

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
          dontShowHeader={true}
        />
      </div>
    ),
  }
) as React.FunctionComponent<ContactRxPrescriptionDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const RxApprovalRejectPopup = ({
  setModalOpen,
  selectedOrder,
  contactFormValues,
  contactHelpTexts,
  isPdfFile,
  pdfSrc,
  rxHeadersBasedOnBrand,
  getPendingWebOrdersGridData,
  page,
  setPage,
  pendingWebOrderDataLength,
}: RxApprovalRejectPopupModalContentDTO) => {
  const { showSnackBar } = useSnackBar();
  const [editRx, setEditRx] = useState(false);
  const [openRejectionModal, setOpenRejectionModal] = useState(false);
  const [rejectionReasonDropdown, setRejectionReasonDropdown] = useState([]);
  const [approveRxConfirmationModal, setApproveRxConfirmationModal] =
    useState(false);

  const handleEditRxClick = () => {
    if (editRx) {
      window.dispatchEvent(new Event("discardRxApprovalRejectPopupChanges"));
    }
    setEditRx(!editRx);
  };
  const handleViewFileClick = () => {
    const newWindow = window.open(
      `/patient/${selectedOrder?.PatientId}?tabPanelSelectedIndex=0`,
      "_blank"
    );

    if (newWindow) {
      newWindow.opener = null;
    }
  };

  const handleRejectRxClick = () => {
    getAllMasterLookupByType("ContactRxRejectionReason")
      .then((res) => {
        const result = res.data?.Result;
        setOpenRejectionModal(true);
        setRejectionReasonDropdown(result);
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

  const updatePrescription = (payload: AddPrescriptionDTO) => {
    updatePatientPrescription(payload)
      .then((res) => {
        handleApproveOrRejectRx(true);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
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

  const handleApproveRxClick = () => {
    setApproveRxConfirmationModal(true);
  };

  const handleApproveOrRejectRx = (
    isApprove: boolean,
    OnlineRxRejectionTypeId?: number,
    OnlineRxRemark?: string
  ) => {
    let payload: {
      PrescriptionId: number;
      OnlineRxStatusCode: string;
      IsEditRx: boolean;
      OnlineRxRejectionTypeId?: number;
      OnlineRxRemark?: string;
    } = {
      PrescriptionId: selectedOrder?.PrescriptionId,
      OnlineRxStatusCode: isApprove
        ? ONLINE_RX_STATUS_CODE.APPROVED
        : ONLINE_RX_STATUS_CODE.REJECTED,
      IsEditRx : editRx,
    };
    if (OnlineRxRejectionTypeId)
      payload.OnlineRxRejectionTypeId = OnlineRxRejectionTypeId;
    if (OnlineRxRemark) payload.OnlineRxRemark = OnlineRxRemark;
    saveApproveOrRejectRx(payload)
      .then((res) => {
        if (page > 0 && pendingWebOrderDataLength === 1) {
          setPage(page - 1);
        } else {
          getPendingWebOrdersGridData();
        }
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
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

  const handleApproveConfirmation = () => {
    if (editRx) {
      window.dispatchEvent(new Event("saveAndApproveRx"));
    } else {
      handleApproveOrRejectRx(true);
    }
  };

  return (
    <div className={style.RxApprovalRejectPopupWrapper}>
      <div className={style.crossIcon} onClick={() => setModalOpen(false)}>
        <IconSVG
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="#000000"
          name="modal_cross"
        />
      </div>
      <div className={style.header}>
        <div className={style.headerText}>
          <p>Rx - Pending Verification</p>
        </div>
        <div className={style.buttonContainer}>
          <Button
            onClick={() => handleViewFileClick()}
            className={style.viewFileButton}
          >
            View File
          </Button>
          {selectedOrder.OnlineRxStatusCode ===
            ONLINE_RX_STATUS_CODE.PENDING && (
            <>
              <Button
                onClick={() => handleEditRxClick()}
                className={style.button}
              >
                {editRx ? "Discard Rx" : "Edit Rx"}
              </Button>
              <Button
                onClick={() => handleRejectRxClick()}
                className={style.button}
              >
                Reject Rx
              </Button>
              <Button
                onClick={() => handleApproveRxClick()}
                className={style.button}
              >
                {editRx ? "Save and Approve Rx" : "Approve Rx"}
              </Button>
            </>
          )}
        </div>
      </div>
      <div className={style.rxModal}>
        <ContactRxPrescriptionModal
          helpingTexts={contactHelpTexts}
          selectedId={contactFormValues?.description?.id}
          isOrderFlow={true}
          patientId={selectedOrder?.PatientId?.toString()}
          uploadImage={false}
          userType={USER_TYPE.ASSOCIATE}
          formvalues={contactFormValues}
          disableAllInputs={editRx ? false : true}
          isPdfFile={isPdfFile}
          pdfSrc={pdfSrc}
          patientPaperCaptureId={contactFormValues?.description?.paperCaptureId}
          rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
          addPrescription={updatePrescription}
          showSnackBar={showSnackBar}
          viewWithPdf={true}
          storeId={contactFormValues?.description?.createdAtStoreId}
          noDiagnosisCode={
            contactFormValues?.description?.sourceType === "EHR" ? false : true
          }
          noDoctorName={
            contactFormValues?.description?.sourceType === "EHR" ? false : true
          }
          noEmployeeName={
            contactFormValues?.description?.sourceType === "EHR" ? false : true
          }
          doNotShowButton = {true}
          
        />
      </div>
      <div className={style.paperCaptureSection}>
        <PdfImagePreview
          isImage={!isPdfFile}
          isPdf={isPdfFile}
          srcUrl={pdfSrc}
        />
      </div>
      {openRejectionModal && (
        <PrimaryModal
          modalOpen={openRejectionModal}
          setModalOpen={setOpenRejectionModal}
          modalInner={
            <RejectionReasonModal
              setRejectionModalOpen={setOpenRejectionModal}
              rejectionReasonDropdown={rejectionReasonDropdown}
              handleApproveOrRejectRx={handleApproveOrRejectRx}
            />
          }
          cstmStyle="RxRejectModal"
        />
      )}
      {approveRxConfirmationModal && (
        <ConfirmationModal
          content="Are you sure you want to approve this Rx, once completed the order will be processed?"
          open={approveRxConfirmationModal}
          handleClose={() => setApproveRxConfirmationModal(false)}
          performAction={() => handleApproveConfirmation()}
          Id={0}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </div>
  );
};

export default RxApprovalRejectPopup;
