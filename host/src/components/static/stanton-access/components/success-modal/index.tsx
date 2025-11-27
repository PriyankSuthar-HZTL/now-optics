import { Modal } from "@mui/material";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import styles from "./index.module.scss";
import IconSVG from "@/components/iconsvg/IconSVG";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SuccessModal({
  open,
  onClose,
}: Readonly<Props>): React.JSX.Element {
  const { t } = useTranslation();

  return (
    <Modal {...{ open, onClose }}>
      <div className={styles.modal_content}>
        <p>{t("STANTON_ACCESS.FORM.SUCCESS_MODAL.MESSAGE")}</p>

        <div className={styles.group}>
          <Link className={styles.cta} href="/schedule-exam">
            {t("STANTON_ACCESS.FORM.SUCCESS_MODAL.FIND_STORE")}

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
          </Link>

          <Link className={styles.cta} href="/book-eye-exam">
            {t("STANTON_ACCESS.FORM.SUCCESS_MODAL.BOOK_EYE_EXAM")}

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
          </Link>
        </div>
      </div>
    </Modal>
  );
}
