import { Box } from "@mui/material";
import style from "./PaperCapture.module.scss";
import uploadIcon from "../../../../../../assets/Images/icons/uploadIcon.svg";
import Image from "next/image";
import { FunctionComponent, useState } from "react";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import PaperCaptureUploadModal from "@/components/common/paperCaptureUploadModal/PaperCaptureUploadModal";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const PaperCapture = (props: {
  patientId: string;
  insuranceFlow?: boolean;
}) => {
  const [openPaperCaptureUploadModal, setOpenPaperCaptureUploadModal] =
    useState(false);
  const handleUploadClick = () => {
    setOpenPaperCaptureUploadModal(true);
  };
  const { showSnackBar } = useSnackBar();
  return (
    <div className={style.paperCaptureContainer}>
      <h2 className={style.formHeading}>Paper Capture</h2>
      <Box className={style.uploadContainer}>
        <Image src={uploadIcon} alt="upload-icon" width={24} height={24} />
        <button className={style.uploadBtn} onClick={handleUploadClick}>
          Upload
        </button>
      </Box>
      {openPaperCaptureUploadModal && (
        <PrimaryModal
          modalOpen={openPaperCaptureUploadModal}
          setModalOpen={setOpenPaperCaptureUploadModal}
          modalInner={
            <PaperCaptureUploadModal
              setOpenPaperCaptureUploadModal={setOpenPaperCaptureUploadModal}
              headingText={"Add Insurance Documents"}
              descriptionText={
                "Please Upload Insurance documents to avail the Insurance benefits."
              }
              sectionHeading={"Paper Capture"}
              patientId={props.patientId}
              dragNDropText={"Insurance documents"}
              setSnackbar={showSnackBar}
              insuranceFlow={props.insuranceFlow}
            />
          }
          cstmStyle={"patientPaperCaptureUploadModal"}
        />
      )}
    </div>
  );
};

export default PaperCapture;
