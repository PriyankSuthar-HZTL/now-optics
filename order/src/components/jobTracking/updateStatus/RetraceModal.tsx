import { Button } from "@mui/material";
import style from "./RetraceModal.module.scss";
const RetraceModal = ({
  handleRetraceModalAction,
}: {
  handleRetraceModalAction: (action: "yes" | "no") => void;
}) => {
  return (
    <div className={style.retraceModal}>
      <p className={style.question}>Does order require retrace?</p>
      <div className={style.buttonContainer}>
        <Button
          className={style.noButton}
          onClick={() => handleRetraceModalAction("no")}
        >
          No{" "}
        </Button>
        <Button
          className={style.yesButton}
          onClick={() => handleRetraceModalAction("yes")}
        >
          Yes
        </Button>
      </div>
    </div>
  );
};
export default RetraceModal;
