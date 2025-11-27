import styles from "./VTOModalContent.module.scss";
import { VTOModalStep } from "./steps/VTOModalStep";

export const DesktopVTOModalContent = () => {

  const renderStep = (): JSX.Element => {
    return <VTOModalStep />;
  };

  return <div className={styles.wrapper}>{renderStep()}</div>;
};
