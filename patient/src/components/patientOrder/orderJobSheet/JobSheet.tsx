import React from "react";
import { getProductOrderSheet } from "@/service/patientOrder.service";
import ContactLensModal from "./contactLens/ContactLensModal";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import SpectacleModal from "./spectacle/SpectacleModal";
import OtcModal from "./otc/OtcModal";
import { OrderJobSheetProps } from "@/types/orderTab.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import FrameOnlyModal from "./frameOnly/frameOnlyModal";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

function JobSheet(props: OrderJobSheetProps) {
  const [data, setData] = React.useState<any>(null);
  const { showSnackBar } = useSnackBar();

  React.useEffect(() => {
    getProductOrderSheet(props.id)
      .then((res) => {
        setData(res.data.Result);
      })
      .catch((err) => {
        props.handleCloseJobSheet();
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, [props.id]);

  const displayModalGrid = () => {
    switch (props.orderType) {
      case "Contact Lens":
        return (
          <ContactLensModal
            handleCloseJobSheet={props.handleCloseJobSheet}
            data={data}
            storeNumber={props.storeNumber}
            orderNumber={props.orderNumber}
            processedDate={props.processedDate}
            orderType={props.orderType}
          />
        );
      case "Spectacle":
        return (
          <SpectacleModal
            handleCloseJobSheet={props.handleCloseJobSheet}
            data={data}
            storeNumber={props.storeNumber}
            orderNumber={props.orderNumber}
            processedDate={props.processedDate}
            orderType={props.orderType}
          />
        );
      case "OTC":
        if (data?.IsFrameOnlyOrder) {
          return (
            <FrameOnlyModal
              handleCloseJobSheet={props.handleCloseJobSheet}
              data={data}
              storeNumber={props.storeNumber}
              orderNumber={props.orderNumber}
              processedDate={props.processedDate}
              orderType={props.orderType}
            />
          );
        } else {
          return (
            <OtcModal
              handleCloseJobSheet={props.handleCloseJobSheet}
              data={data}
              storeNumber={props.storeNumber}
              orderNumber={props.orderNumber}
              processedDate={props.processedDate}
              orderType={props.orderType}
            />
          );
        }
      default:
        return null;
    }
  };

  if (!data) return null;
  return (
    <PrimaryModal
      modalOpen={Boolean(props.id)}
      modalInner={displayModalGrid()}
      cstmStyle={"jobSheetModal"}
    />
  );
}

export default JobSheet;
