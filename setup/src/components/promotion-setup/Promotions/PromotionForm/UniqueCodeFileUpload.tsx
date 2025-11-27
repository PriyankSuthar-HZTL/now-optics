import dynamic from "next/dynamic";
import { UploadFileDTO } from "@root/host/src/types/UploadFile.types";
import { Box, Button, Typography } from "@mui/material";
import style from "./PromotionForm.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useState } from "react";
import { ACCEPTED_UNIQUE_CODE_FILE_FORMATS } from "@/constants/PromotionSetup.constants";

const UploadFile = dynamic(() => import("Host/UploadFile"), {
  ssr: false,
}) as React.FunctionComponent<UploadFileDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const UniqueCodeFileUpload = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setUniqueCodeFile: React.Dispatch<React.SetStateAction<File | null>>;
}) => {
  const { setModalOpen, setUniqueCodeFile } = props;
  const [uploadFileError, setUploadFileError] = useState("");
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);

  function handleFile(file: File) {
    if (file) {
      const maxSizeBytes = 2 * 1024 * 1024;
      if (
        !ACCEPTED_UNIQUE_CODE_FILE_FORMATS.includes(
          "." + file.name.split(".").pop()?.toLowerCase()
        )
      ) {
        setIsFileUploaded(false);
        setUploadFileError("Please upload a valid  .xlsx/.xls file");
        return;
      } else if (file.size > maxSizeBytes) {
        setUploadFileError("Please upload a file of size less than 5MB");
        setIsFileUploaded(false);
      } else {
        setUniqueCodeFile(file as File);
        setUploadFileError("");
        setIsFileUploaded(true);
      }
    }
  }

  const handleClose = () => {
    setModalOpen(false);
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          Upload Unique Code File
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-carrier-modal-close-button"
          aria-label="close"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.uploadSection}>
        <UploadFile
          maxFileSize="2Mb"
          acceptFiles=".xlsx,.xls"
          dragNDropText={"File"}
          handleFile={handleFile}
          isFileUploaded={isFileUploaded}
        />
        {uploadFileError && (
          <span className={style.errorText}>{uploadFileError}</span>
        )}
      </Box>
    </Box>
  );
};

export default UniqueCodeFileUpload;
