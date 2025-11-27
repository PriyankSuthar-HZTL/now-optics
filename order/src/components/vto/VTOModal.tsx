import { Modal } from "@mui/material";
import { DesktopVTOModalContent } from "./desktop/VTOModalContent";
import { useVTOContext } from "@/hooks/useVTOContext";

export const VTOModal = (): JSX.Element => {
  const { modalOpen, handleModalOnClose } = useVTOContext();
  return (
    <Modal
      open={modalOpen}
      onClose={handleModalOnClose}
      sx={{
        "& > .MuiBackdrop-root": {
          background: "none",
          backgroundColor: "transparent",
        },
        zIndex: 2001,
        top: {
          sm: "130px",
          xl: "150px",
        },
      }}
    >
      <>
        <DesktopVTOModalContent />
      </>
    </Modal>
  );
};
