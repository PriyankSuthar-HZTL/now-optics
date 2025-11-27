import React, { useState } from "react";
import Image from "next/image";
import { Popover } from "@mui/material";
import styles from "./Prescription.module.scss";
import {
  addNewPrescriptionDataPatientView,
  addPrescriptionDefaultData,
} from "@/constants/addPrescription.constants";
import { prismInputOptions } from "@/constants/cart.constants";
import { cartPrescriptionPropsType } from "@/types/Cart.types";
import {
  addNewPrescriptionDataType,
  addedDataType,
} from "@/types/ProductDetail.types";
import questionIcon from "../../../../../assets/Images/icons/questionmark.svg";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import arrow from "../../../../../assets/Images/icons/arrow.svg";
import checkBoxUnchecked from "../../../../../assets/Images/icons/checkbox_unchecked.svg";
import checkBoxChecked from "../../../../../assets/Images/icons/checkbox_checked.svg";

const Prescription = ({
  cartPrescriptionData
}: cartPrescriptionPropsType) => {
  const [addedData, setAddedData] = useState<addedDataType>(
    addPrescriptionDefaultData
  );
  const [addTwoPd, setAddTwoPd] = useState<boolean>(false);
  const [addPrism, setAddPrism] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [popoverData, setPopoverData] = React.useState<any | null>(null);

  const handleMoreInfoClick = (
    data: addNewPrescriptionDataType,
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
            (data: addNewPrescriptionDataType, titlesIndex: number) => {
              return (
                <div
                  className={styles.headings}
                  onClick={e => handleMoreInfoClick(data, e)}
                  addprescription-popover-data="sphere"
                  key={`addNewPrescriptionDataTitle_${titlesIndex}`}
                  data-testid="more-info-open"
                >
                  {data.title}
                  <Image src={questionIcon} alt="info" width={16} height={16} />
                </div>
              );
            }
          )}
        </div>
        <div className={styles.inputcontainer}>
          <div className={styles.inputInnerContainer}>
            <div className={styles.headings}>{`OD (Right Eye)`}</div>
            {addNewPrescriptionDataPatientView?.map(
              (data: addNewPrescriptionDataType, dataIndex: number) => {
                return (
                  <div
                    className={styles.selectContainer}
                    key={`addPrescriptionInputRight_${dataIndex}`}
                  >
                    <input
                      className={styles.input}
                      type="number"
                      placeholder="0"
                      value={
                        cartPrescriptionData[data.name]?.right ||
                        addedData[data.name]?.right
                      }
                      disabled={!!cartPrescriptionData[data.name]?.right}
                      onChange={e => {
                        setAddedData({
                          ...addedData,
                          [data.name]: {
                            ...addedData[data.name],
                            right: e.target.value,
                          },
                        });
                      }}
                    />
                  </div>
                );
              }
            )}
          </div>
          <div className={styles.inputInnerContainer}>
            <div className={styles.headings}>{`OD (Left Eye)`}</div>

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
                    value={
                      cartPrescriptionData[data.name]?.left ||
                      addedData[data.name]?.left
                    }
                    disabled={!!cartPrescriptionData[data.name]?.left}
                    onChange={e => {
                      setAddedData({
                        ...addedData,
                        [data.name]: {
                          ...addedData[data.name],
                          left: e.target.value,
                        },
                      });
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className={styles.inputInnerContainer}>
            <div className={styles.headings}>
              Pupilary Distance{" "}
              <Image src={questionIcon} alt="info" height={10} width={10} />
            </div>
            <div className={styles.selectContainer}>
              <input className={styles.input} type="number" placeholder="0" />
            </div>
            <div className={styles.selectContainer}>
              <div className={styles.checkBoxContainer}>
                <Image
                  src={addTwoPd ? checkBoxChecked : checkBoxUnchecked}
                  alt="check-box"
                  height={14}
                  width={14}
                  onClick={() => setAddTwoPd(!addTwoPd)}
                  data-testid="two-pd-toggle"
                />{" "}
                Two PD numbers
              </div>
            </div>
          </div>
          <div
            className={`${styles.inputInnerContainer} ${styles.prismInnerContainer}`}
          >
            <div className={styles.headings}>
              <Image
                src={addPrism ? checkBoxChecked : checkBoxUnchecked}
                alt="check-box"
                height={14}
                width={14}
                onClick={() => setAddPrism(!addPrism)}
                data-testid="prism-checkbox"
              />
              Add Prism*{" "}
              <Image src={questionIcon} alt="info" height={10} width={10} />
            </div>
            {addPrism && (
              <div
                className={styles.addPrismContainer}
                data-testid="prism-input-container"
              >
                <div className={styles.prismSelect}>
                  <span className={styles.prismSelectLabel}>Prism Up*</span>
                  <div className={styles.customSelect}>
                    <select className={styles.selectInput}>
                      {prismInputOptions.up.map((upData, upIndex) => {
                        return (
                          <option key={`up_index_${upIndex}`}>{upData}</option>
                        );
                      })}
                    </select>
                    <Image
                      src={arrow}
                      className={styles.selectArrow}
                      alt="select-arrow"
                      height={12}
                      width={8}
                    />
                  </div>
                </div>
                <div className={styles.prismSelect}>
                  <span className={styles.prismSelectLabel}>Up/Down*</span>
                  <div className={styles.customSelect}>
                    <select className={styles.selectInput}>
                      <option>Up</option>
                      <option>Down</option>
                    </select>
                    <Image
                      src={arrow}
                      className={styles.selectArrow}
                      alt="select-arrow"
                      height={12}
                      width={8}
                    />
                  </div>
                </div>
                <div className={styles.prismSelect}>
                  <span className={styles.prismSelectLabel}>Prism In*</span>
                  <div className={styles.customSelect}>
                    <select className={styles.selectInput}>
                      {prismInputOptions.in.map((inData, inIndex) => {
                        return (
                          <option key={`in_index_${inIndex}`}>{inData}</option>
                        );
                      })}
                    </select>
                    <Image
                      src={arrow}
                      className={styles.selectArrow}
                      alt="select-arrow"
                      height={12}
                      width={8}
                    />
                  </div>
                </div>
                <div className={styles.prismSelect}>
                  <span className={styles.prismSelectLabel}>In/Out*</span>
                  <div className={styles.customSelect}>
                    <select className={styles.selectInput}>
                      <option>In</option>
                      <option>Out</option>
                    </select>
                    <Image
                      src={arrow}
                      className={styles.selectArrow}
                      alt="select-arrow"
                      height={12}
                      width={8}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescription;
