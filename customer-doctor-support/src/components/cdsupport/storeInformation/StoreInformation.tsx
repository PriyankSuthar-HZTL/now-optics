import React from "react";
import styles from "./StoreInformation.module.scss";
import style from "../Five9.module.scss";
import { Box, Chip } from "@mui/material";
import StoreIcon from "@mui/icons-material/Store";
import ScienceIcon from "@mui/icons-material/Science";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneEnabledIcon from "@mui/icons-material/PhoneEnabled";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import { getShortDay } from "@/utils/date.utils";
import { getWeekday } from "../../../../../host/src/utils/storeHourFormatter";
import { storeInformationDTO } from "@/types/five9.type";

const StoreInformation = ({ getSelectedData }: storeInformationDTO) => {
  return (
    getSelectedData && (
      <Box
        className={`${style.main} cardSection ${style.boxContainer}`}
        sx={{ marginTop: "20px" }}
      >
        <div className={styles.contentHeading}>Store Information</div>
        <div>
          <div className={styles.storeAddress}>
            <StoreIcon className={styles.icon20} />
            <span>
              {getSelectedData.BrandName} - {getSelectedData.WebDescription}{" "}
              <Chip size="small" label={getSelectedData.StoreNumber} />
            </span>
          </div>
          <div className={styles.storeAddress}>
            <ScienceIcon className={styles.icon20} />

            {getSelectedData?.HasSameDayDelivery === true &&
            getSelectedData?.IsOperational === true ? (
              <span className={styles.labOpen}>Lab - Open</span>
            ) : (
              <span className={styles.labClose}>Lab - Closed</span>
            )}
          </div>
          <div className={styles.storeAddress}>
            <LocationOnIcon className={styles.icon20} />
            <div>
              {getSelectedData.AddressLine1}
              <br />
              {getSelectedData.City}, {getSelectedData.StateCode},{" "}
              {getSelectedData.ZipCode}
            </div>
          </div>
          <div className={styles.storeAddress}>
            <PhoneEnabledIcon className={styles.icon20} />
            <ul className={styles.storePhone}>
              {getSelectedData.PhoneNumber.filter(
                (obj) => obj.Type !== "Google" && obj.Type !== "Primary"
              )
                .map((obj) => {
                  if (obj.Type === "Secondary") {
                    return { ...obj, Id: 1 };
                  }
                  if (obj.Type === "Fax") {
                    return { ...obj, Id: 2 };
                  }
                  return obj;
                })
                .sort((a, b) => (a?.Id ?? 0) - (b.Id ?? 0))
                .map(
                  (
                    phoneObj: { Type: string; PhoneNumber: string },
                    i: number
                  ) => (
                    <li key={i} className={`${styles.flexSpaceBetween}`}>
                      {phoneObj.Type == "Secondary"
                        ? "Store Direct"
                        : phoneObj.Type}
                      :{" "}
                      <span className={styles.marginLeft5}>
                        {" "}
                        {phoneObj?.PhoneNumber &&
                        phoneObj.PhoneNumber.length ? (
                          <Box>{`(${phoneObj.PhoneNumber.slice(
                            0,
                            3
                          )}) ${phoneObj.PhoneNumber.slice(
                            3,
                            6
                          )}-${phoneObj.PhoneNumber.slice(6)}`}</Box>
                        ) : null}
                      </span>
                    </li>
                  )
                )}
            </ul>
          </div>
          <div className={styles.storeAddress}>
            {getSelectedData?.WorkingHours && (
              <AccessTimeFilledIcon className={styles.icon20} />
            )}
            <ul className={styles.storePhone}>
              {getSelectedData?.WorkingHours &&
                getWeekday(getSelectedData.WorkingHours).map(
                  (item: { day: string; status: string }, i: number) => {
                    return (
                      <li
                        key={i}
                        className={
                          item.day === getShortDay(getSelectedData.TimeZoneCode)
                            ? `${styles.flexSpaceBetween} ${styles.selectedDay}`
                            : `${styles.flexSpaceBetween}`
                        }
                      >
                        {item.day}{" "}
                        <span className={styles.marginLeft5}>
                          {item.status}
                        </span>
                      </li>
                    );
                  }
                )}
            </ul>
          </div>
        </div>
      </Box>
    )
  );
};

export default StoreInformation;
