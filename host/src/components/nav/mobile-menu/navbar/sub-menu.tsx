import React from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { NavItem } from "@/types/Header.types";
import sharedStyles from "../index.module.scss";
import styles from "./index.module.scss";
import type { Props as NavbarProps } from ".";
import Link from "next/link";
import EyeExamFlow from "@/components/eyeExamFlow/EyeExamFlow";

export interface SubMenuItem extends Pick<NavItem, "name" | "id" | "url"> {}

interface Props extends Pick<NavbarProps, "onClose"> {
  label: string;
  items: SubMenuItem[];
}

export function SubMenu({
  label,
  items,
  onClose,
}: Readonly<Props>): React.JSX.Element {
  const [visible, setVisible] = React.useState<boolean>(false);
  const [showEyeExamFlow, setShowEyeExamFlow] = React.useState<boolean>(false);

  const toggleSubmenu = () => setVisible((prev) => !prev);

  return (
    <div>
      <button
        className={`${styles.toggle} ${visible ? styles.visible : ""}`}
        onClick={toggleSubmenu}
        type="button"
      >
        {label}

        <ChevronRightIcon />
      </button>
      {showEyeExamFlow && (
        <EyeExamFlow
          isVisible={showEyeExamFlow}
          toggle={() => setShowEyeExamFlow(false)}
        />
      )}

      <div className={`${styles.submenu} ${visible ? styles.visible : ""}`}>
        <div className={styles.submenu_content}>
          {items.map((item) =>
            item.name === "Eye Exam" ? (
              <Link
                key={item.id}
                href="#"
                className={sharedStyles.link}
                id={item.name + item.id}
                onClick={(e) => {
                  e.preventDefault();
                  setShowEyeExamFlow(true);
                  onClose();
                }}
              >
                {item.name}
              </Link>
            ) : (
              <Link
                key={item.id}
                href={item.url}
                className={sharedStyles.link}
                onClick={onClose}
              >
                {item.name}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}
