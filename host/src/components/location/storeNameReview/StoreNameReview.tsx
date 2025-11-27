import { AlertColor, Button } from "@mui/material";
import style from "./StoreNameReview.module.scss";
import { useRouter } from "next/router";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppSelector } from "@/store/useStore";
import {
  bookEyeExamHandler,
  handleBookAppointment,
} from "@root/host/src/utils/common.utils";
import { SNACKBAR_COLOR_TYPE, USER_TYPE } from "@/constants/common.constants";
import IconSVG from "@/components/iconsvg/IconSVG";
import Link from "next/link";
import { StoreDetailsDTO } from "@/types/store.type";

const StoreNameReviewSection = (props: {
  webDescription: string;
  stateCode: string;
  statusMessage: string;
  timing: string;
  storeCloseAt: string | null;
  selectedStore: StoreDetailsDTO;
  role: string | null;
}) => {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const {
    webDescription,
    stateCode,
    statusMessage,
    storeCloseAt,
    timing,
    selectedStore,
    role,
  } = props;
  return (
    <div className={style.storeNameReviewWrapper}>
      <p className={style.storeName}>{`${webDescription}, ${stateCode}`}</p>
      <p className={style.openCloseDetail}>
        <span className={style.statusMessage}>
          {statusMessage}
          {storeCloseAt ? " |" : null}
        </span>{" "}
        {storeCloseAt ? timing : null}
      </p>
      <div className={style.beeBtnWrapper}>
        {role === USER_TYPE.ASSOCIATE ? (
          <Button
            onClick={() => {
              if (!isCDC) {
                handleBookAppointment(
                  router,
                  selectedStore?.Id.toString() || ""
                );
              } else {
                showSnackBar(
                  "Please set this store first for appointment",
                  SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                );
              }
            }}
            className={"seoBookExamBtn"}
            sx={{width: "100% !important"}}
            endIcon={
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            }
          >
            Appointment
          </Button>
        ) : (
          <Button
            component={Link}
            href="/book-eye-exam"
            onClick={() => {
              bookEyeExamHandler(null, selectedStore);
            }}
            className={"seoBookExamBtn"}
            sx={{width: "100% !important"}}
          >
            Book Eye Exam
          </Button>
        )}
      </div>
    </div>
  );
};

export default StoreNameReviewSection;
