import React from "react";
import { PayInformationHeaderDTO } from "@/types/PayInformation.types";
import style from "../PayInformation.module.scss";

function PayInformationHeader(props: PayInformationHeaderDTO) {
  return (
    <div data-testid="pay-information-header">
      <div className={style.headerWrapper}>
        {props.header.map((item, index) => {
          return (
            <div data-testid="header-grid" key={index}>
              <span className={style.labelHeader}>{item.label}</span>
              <span className={style.descriptionHeader}>
                {item.description}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PayInformationHeader;
