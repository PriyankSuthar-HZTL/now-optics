import React, { useState } from "react";
import Image from "next/image";
import { Popover } from "@mui/material";
import styles from "./ContactPrescription.module.scss";
import {
  contactsPrescriptionConstants as addNewPrescriptionDataPatientView,
} from "@/constants/addPrescription.constants";
import { cartPrescriptionPropsType } from "@/types/Cart.types";
import {
  addNewContactsPrescriptionDataType,
} from "@/types/ProductDetail.types";
import questionIcon from "../../../../../assets/Images/icons/questionmark.svg";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";

const ContactPrescription = ({
  cartPrescriptionData,
  show,
}: cartPrescriptionPropsType) => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [popoverData, setPopoverData] = React.useState<any | null>(null);

  const handleMoreInfoClick = (
    data: addNewContactsPrescriptionDataType,
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    setAnchorEl(event.currentTarget);
    setPopoverData(data.info);
  };

  const handleMoreInfoClose = () => {
    setPopoverData(null);
    setAnchorEl(null);
  };

  return (
    <div className={styles.cartPrescription}>
      <span className={styles.heading} data-testid="cart-prescription-heading">
        Your Prescription
      </span>
      <div className={styles.tableWrapper}>
        <div className={styles.addDataContainer}>
          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={handleMoreInfoClose}
            className={styles.moreInfoPopoverContainer}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "center",
            }}
          >
            <div className={styles.moreInfoPopover}>
              <div className={styles.topTriangle} />
              <Image
                src={crossIcon}
                alt="cross-icon"
                onClick={handleMoreInfoClose}
                width={19}
                height={19}
                data-testid="cross-icon"
              />
              <span className={styles.popoverTitle} data-testid="popover-title">
                {popoverData?.heading}
              </span>
              <span
                className={styles.popoverDescription}
                data-testid="popover-description"
              >
                {popoverData?.description}
              </span>
              {popoverData?.leftDescription && (
                <span className={styles.popoverDescription}>
                  {popoverData?.leftDescription}
                </span>
              )}
              {popoverData?.rightDescription && (
                <span className={styles.popoverDescription}>
                  {popoverData?.rightDescription}
                </span>
              )}
            </div>
          </Popover>
          <div className={styles.headingContainer}>
            <div className={styles.headings}></div>
            {addNewPrescriptionDataPatientView?.map(
              (
                data: addNewContactsPrescriptionDataType,
                titlesIndex: number
              ) => {
                return (
                  <div
                    className={styles.headings}
                    onClick={(e) => handleMoreInfoClick(data, e)}
                    addprescription-popover-data="sphere"
                    key={`addNewPrescriptionDataTitle_${titlesIndex}`}
                    data-testid="more-info-open"
                  >
                    {data.title}
                    <Image
                      src={questionIcon}
                      alt="info"
                      width={16}
                      height={16}
                    />
                  </div>
                );
              }
            )}
          </div>
          <div className={styles.inputcontainer}>
            <div className={styles.inputInnerContainer}>
              <div className={styles.headings}>{`Right Eye (OD)`}</div>
              {addNewPrescriptionDataPatientView?.map(
                (
                  data: addNewContactsPrescriptionDataType,
                  dataIndex: number
                ) => {
                  return (
                    <div
                      className={styles.selectContainer}
                      key={`addPrescriptionInputRight_${dataIndex}`}
                    >
                      <input
                        className={styles.input}
                        type="number"
                        placeholder="0"
                        value={cartPrescriptionData[data.name]?.right}
                        disabled
                      />
                    </div>
                  );
                }
              )}
            </div>
            <div className={styles.inputInnerContainer}>
              <div className={styles.headings}>{`Left Eye (OS)`}</div>

              {addNewPrescriptionDataPatientView?.map((data, dataIndex) => {
                return (
                  <div
                    className={styles.selectContainer}
                    key={`addPrescriptionInputLeft_${dataIndex}`}
                  >
                    <input
                      className={styles.input}
                      type="number"
                      placeholder="0"
                      value={cartPrescriptionData[data.name]?.left}
                      disabled
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPrescription;
