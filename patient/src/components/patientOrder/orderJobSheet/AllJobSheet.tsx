import { AllJobSheetProps } from "@/types/orderTab.types";
import style from "./AllJobSheet.module.scss";
import { Button } from "@mui/material";
import ContactLensModal from "./contactLens/ContactLensModal";
import SpectacleModal from "./spectacle/SpectacleModal";
import OtcModal from "./otc/OtcModal";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import FrameOnlyModal from "./frameOnly/frameOnlyModal";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AllJobSheet = (props: AllJobSheetProps) => {
  const componentRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div className={style.allJobSheetWrapper}>
      <div
        onClick={() => props.setModalOpenClose(false)}
        className={style.closeIcon}
      >
        <IconSVG
          width="12"
          height="12"
          viewBox="0 0 15 15"
          fill="#4d4d4d"
          name="modal_cross"
          className={style.crossIcon}
        />
      </div>
      <div className={style.jobSheetHeader}>
        <Button className={style.printButton} onClick={() => handlePrint()}>
          Print
        </Button>
      </div>
      <div className={style.jobSheetBody} ref={componentRef}>
        {props.data.map((jobSheetItem: any, index: number) => (
          <div key={index}>
            {jobSheetItem.OrderType === "Contact Lens" && (
              <ContactLensModal
                handleCloseJobSheet={() => {}}
                data={jobSheetItem}
                storeNumber={jobSheetItem.storeNumber}
                orderNumber={jobSheetItem.OrderNumber}
                processedDate={jobSheetItem.processedDate}
                orderType={jobSheetItem.OrderType}
                showCrossPrint={true}
              />
            )}
            {jobSheetItem.OrderType === "Spectacle" && (
              <SpectacleModal
                handleCloseJobSheet={() => {}}
                data={jobSheetItem}
                storeNumber={jobSheetItem.Store}
                orderNumber={jobSheetItem.OrderNumber}
                processedDate={jobSheetItem.processedDate}
                orderType={jobSheetItem.OrderType}
                showCrossPrint={true}
                IsAllJobSheetView={true}
              />
            )}
            {jobSheetItem.OrderType === "OTC" &&
            jobSheetItem?.IsFrameOnlyOrder === false ? (
              <OtcModal
                handleCloseJobSheet={() => {}}
                data={jobSheetItem}
                storeNumber={jobSheetItem.Store}
                orderNumber={jobSheetItem.OrderNumber}
                processedDate={jobSheetItem.processedDate}
                orderType={jobSheetItem.OrderType}
                showCrossPrint={true}
              />
            ) : null}
            {jobSheetItem.OrderType === "OTC" &&
            jobSheetItem?.IsFrameOnlyOrder === true ? (
              <FrameOnlyModal
                handleCloseJobSheet={() => {}}
                data={jobSheetItem}
                storeNumber={jobSheetItem.storeNumber}
                orderNumber={jobSheetItem.OrderNumber}
                processedDate={jobSheetItem.processedDate}
                orderType={jobSheetItem.orderType}
                showCrossPrint={true}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllJobSheet;
