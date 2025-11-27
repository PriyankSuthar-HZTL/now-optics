import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import { Box, Button } from "@mui/material";

import style from "./StoreDetailSetupModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  StoreDetailsPageDTO,
  StoreContentDTO,
} from "@root/home/src/types/store.type";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const StoreDetails = dynamic(() => import("Host/StoreDetails"), {
  ssr: false,
  loading: () => <BackdropLoader openLoader={true} />,
}) as FunctionComponent<StoreDetailsPageDTO>;

const StoreDetailSetupModal = (props: {
  storeName: string;
  storeData: StoreContentDTO;
  handleCloseModal: (value: boolean) => void;
}) => {
  return (
    <Box className={style.addUserRoleModalWrapper}>
      <Box className={style.modalHeader}>
        <Button
          className={style.crossBtn}
          onClick={() => props.handleCloseModal(false)}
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
      <StoreDetails pid={props.storeName} storeData={props.storeData} />
    </Box>
  );
};

export default StoreDetailSetupModal;
