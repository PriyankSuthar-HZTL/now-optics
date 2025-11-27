import * as React from "react";
import { Box, Button } from "@mui/material";
import { useReactToPrint } from "react-to-print";
import style from "./PrescriptionModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import Image from "next/image";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export const ImagePdfModal = (props: any) => {
  let componentRef = React.useRef(null);
  const [displayPrintHeader, setDisplayPrintHeader] = React.useState(true);
  const handlePrint = useReactToPrint({
    onBeforePrint() {
      setDisplayPrintHeader(true);
    },
    onAfterPrint() {
      setDisplayPrintHeader(true);
    },
    content: () => props.compRef.current,
    pageStyle: `
      @page {
        margin: 20px;
      }
      #prescriptionImage{
        width:100%;
        height:auto;
      }
      #printButton{
        display:none;
      }
      #modalHeader{
        display:none;
      }
    `,
  });
  return (
    <Box className={style.pdfModalWrapper}>
      {displayPrintHeader && (
        <div className={style.modalHeader} id="modalHeader">
          <div
            className={style.closeIcon}
            onClick={() => props.setViewPrescriptionModal(false)}
          >
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
          <hr className={style.divider}></hr>
        </div>
      )}
      {displayPrintHeader && (
        <div className={style.btnWrapper} id="printButton">
          <Button onClick={handlePrint} className={style.printButton}>
            Print
          </Button>
        </div>
      )}
      <Image
        src={props.pdfSrc}
        width={0}
        height={0}
        style={{
          padding: "15px",
          width: "100%",
          height: "100%",
        }}
        id="prescriptionImage"
        alt="prescriptionImage"
        className={style.prescriptionImage}
      />
    </Box>
  );
};
