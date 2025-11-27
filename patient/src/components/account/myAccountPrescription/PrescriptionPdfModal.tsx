import { Box, Button } from "@mui/material";
import * as React from "react";
import style from "./PrescriptionModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useReactToPrint } from "react-to-print";
import { throttle } from "@root/host/src/utils/performance.utils";
import { PDFViewer } from "@progress/kendo-react-pdf-viewer";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
export const PrescriptionPdfModal = (props: {
  pdfSrc: string;
  noHeader?: boolean;
  pdfFile?: File | null;
  compRef?: React.RefObject<HTMLDivElement>;
  setViewPrescriptionModal?: (value: boolean) => void;
}) => {
  const [pdfSRC, setPdfSRC] = React.useState(props.pdfSrc);
  const [numPages, setNumPages] = React.useState<number | null>(null);
  const [pagewidth, setPageWidth] = React.useState<number>(800);
  let componentRef = React.useRef<HTMLDivElement>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };
  const handlePrint = useReactToPrint({
    content: () =>
      props.compRef ? props.compRef.current : componentRef?.current,
  });

  React.useEffect(() => {
    const setPdfSize = () => {
      if (componentRef.current?.clientWidth) {
        setPageWidth(componentRef.current?.clientWidth);
      }
    };
    const handleResize = throttle(setPdfSize);

    window.addEventListener("resize", handleResize);
    setPdfSize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });

  // React.useEffect(() => {
  //   if (componentRef.current?.clientWidth) {
  //     setPageWidth(componentRef.current?.clientWidth);
  //   }
  // });

  const createFileURL = () => {
    const fileData = props.pdfFile as any;
    const blob = new Blob([Buffer.from(fileData, "base64")], {
      type: "application/pdf",
    });
    const url = URL.createObjectURL(blob);
    setPdfSRC(url);
  };

  React.useEffect(() => {
    if (props.pdfFile) {
      createFileURL();
    }
  }, [props.pdfFile]);

  return (
    <Box className={style.pdfModalWrapper}>
      {!props.noHeader && (
        <div className={style.modalHeader} id="modalHeader">
          <div
            className={style.closeIcon}
            onClick={() =>
              props.setViewPrescriptionModal &&
              props.setViewPrescriptionModal(false)
            }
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
      {!props.noHeader && (
        <div className={style.btnWrapper} id="printButton">
          <Button onClick={handlePrint} className={style.printButton}>
            Print
          </Button>
        </div>
      )}

      <div ref={componentRef}>
        {/* <Document
          file={props.pdfFile ? props.pdfFile : { url: props.pdfSrc }}
          onLoadSuccess={onDocumentLoadSuccess}
        >
          {numPages &&
            Array.from(new Array(numPages), (el, index) => (
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                width={pagewidth}
              />
            ))}
        </Document> */}
        <PDFViewer url={pdfSRC} tools={[]} />
      </div>
    </Box>
  );
};
