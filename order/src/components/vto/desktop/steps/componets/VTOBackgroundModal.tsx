import styles from "./VTOComponents.module.scss";
import { Box } from "@mui/material";
import Image from "next/image";
import { WOMAN_BACKGROUND_STEP_1 } from "@/constants/vto.constants";
import { VTOCloseIcon } from "./VTOCloseIcon";

interface IVTOBackgroundModal {
  hasWomenBg?: boolean;
  hasCloseButton?: boolean;
}

export const VTOBackgroundModal = ({
  hasWomenBg = false,
  hasCloseButton = false,
}: IVTOBackgroundModal) => {
  return (
    <Box className={styles.bg}>
      {hasWomenBg && (
        <Image
          width={WOMAN_BACKGROUND_STEP_1.dimensions.width}
          height={WOMAN_BACKGROUND_STEP_1.dimensions.height}
          src={WOMAN_BACKGROUND_STEP_1.src}
          alt="modal_background"
          className={styles["bg_woman"]}
        />
      )}
      <Box className={styles["bg_filter"]}></Box>

      {hasCloseButton && <VTOCloseIcon inversed={true} />}
    </Box>
  );
};
