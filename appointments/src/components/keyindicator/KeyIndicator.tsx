import React from "react";
import style from "./KeyIndicator.module.scss";
import { KeyIndiactorDTO } from "../../types/appointments.types";

export default function KeyIndiactor({ label, icon }: KeyIndiactorDTO) {
  return (
    <div className={style.chip}>
      <div className={style.chipContentWrapper}>
        {icon}
        <span className={style.chipLabel}>{label}</span>
      </div>
    </div>
  );
}
