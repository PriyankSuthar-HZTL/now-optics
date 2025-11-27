import { PrescriptionPdfModal } from "@/components/account/myAccountPrescription/PrescriptionPdfModal";
import React, { memo } from "react";
import style from "./PdfImagePreview.module.scss";
import Image from "next/image";
const PdfImagePreview: React.FC<{
  isImage: boolean;
  srcUrl: string;
  isPdf: boolean;
  pdfFile?: File | null;
}> = ({ isImage, srcUrl, isPdf, pdfFile }) => {
  return (
    <div className={style.pdfImagePreviewWrapper}>
      {isImage && (
        <div style={{ height: "100%", width: "100%" }}>
          <Image
            src={srcUrl}
            alt="pdf"
            width={300}
            height={300}
            style={{ height: "100%", width: "100%", objectFit: "contain" }}
            layout="responsive"
          />
        </div>
      )}
      {isPdf && (
        <div
          style={{
            height: "300px",
            overflow: "auto",
          }}
          className={style.pdfborder}
        >
          <PrescriptionPdfModal
            pdfSrc={srcUrl}
            noHeader={true}
            pdfFile={pdfFile}
          />
        </div>
      )}
    </div>
  );
};

export default memo(PdfImagePreview);
