import { useVTOContext } from "@/hooks/useVTOContext";
import styles from "./VTOComponents.module.scss";
import CloseIcon from "@mui/icons-material/Close";

interface IVTOCloseIcon {
  inversed?: boolean;
}
export const VTOCloseIcon = ({ inversed = false }: IVTOCloseIcon) => {
  const { handleModalOnClose } = useVTOContext();
  return (
    <button className={styles["close"]} onClick={handleModalOnClose}>
      <CloseIcon style={inversed ? { fill: "white" } : {}} />
    </button>
  );
};
