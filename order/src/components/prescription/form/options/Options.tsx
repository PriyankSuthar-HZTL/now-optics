import React, { useEffect, useState } from "react";
import styles from "./Options.module.scss";
import VisionIcon from "../../../../../../assets/Images/icons/prescription-eyeglass-icon.svg";
import radioChecked from "../../../../../../assets/Images/icons/radio_Check.svg";
import radioUnchecked from "../../../../../../assets/Images/icons/radio_uncheck.svg";
import checkboxChecked from "../../../../../../assets/Images/icons/checkbox_checked.svg";
import checkboxUnchecked from "../../../../../../assets/Images/icons/checkbox_unchecked.svg";
import Image from "next/image";
import { optionsPropsType } from "@/types/Prescription.types";

const Options = ({
  optionData,
  setSelectedOption,
  selectedOption,
  setActivateButton,
  selectedRadio,
  setSelectedRadio,
  selectedCheckbox,
  setSelectedCheckbox,
  selectedRadio2,
  setSelectedRadio2,
  clickedOptionIndex,
  setClickedOptionIndex,
}: optionsPropsType) => {
  const [showDescription, setShowDescription] = useState<number | null>(null);

  useEffect(() => {
    setClickedOptionIndex(null);
    setSelectedRadio(null);
    setSelectedCheckbox(null);
    setSelectedRadio2(null);
    setSelectedOption(null);
  }, [optionData]);

  useEffect(() => {
    setSelectedRadio(null);
  }, [clickedOptionIndex]);

  useEffect(() => {
    if (!selectedRadio) {
      setSelectedCheckbox(null);
      setSelectedRadio2(null);
    }
    if (typeof clickedOptionIndex === "number") {
      setActivateButton(true);
      if (
        (selectedOption?.LensTypeOptions || selectedOption?.LensOptionColors) &&
        !selectedRadio
      ) {
        setActivateButton(false);
      }
      if (selectedRadio?.LensOptionAddOns && !selectedCheckbox) {
        setActivateButton(false);
      }
      if (selectedCheckbox?.LensOptionColorsLevel2 && !selectedRadio2) {
        setActivateButton(false);
      }
    } else {
      setActivateButton(false);
    }
  }, [clickedOptionIndex, selectedRadio, selectedCheckbox, selectedRadio2]);

  const handleOptionClick = (index: number) => {
    setSelectedOption(optionData[index]);
    setClickedOptionIndex(index);
  };

  const handleShowDescription = (index: number) => {
    if (showDescription === index) setShowDescription(null);
    else setShowDescription(index);
  };

  return (
    <div className={styles.prescriptionOptionsContainer}>
      {optionData &&
        optionData?.map((option: any, index: number) => {
          //TODO: update the type after getting confirm data
          return (
            <div
              key={`prescription_form_option_${index}`}
              className={
                clickedOptionIndex === index
                  ? styles.selectedOption
                  : styles.option
              }
              onClick={() => handleOptionClick(index)}
              data-testid="prescription-option"
            >
              {option?.LensMaterials?.length > 0 && (
                <div className={styles.imageBox}>
                  <Image src={VisionIcon} alt="icon" width={40} height={24} />
                </div>
              )}
              <div className={styles.rightBox}>
                <p className={styles.optionName}>
                  {option.LensTypeName ||
                    option.LensMaterialName ||
                    option.LensOptionName}
                </p>
                <span
                  className={styles.showMore}
                  onClick={() => handleShowDescription(index)}
                >
                  {showDescription === index ? "Show Less" : "Show More"}
                </span>
                {showDescription === index && (
                  <div className={styles.optionDescription}>
                    {option?.Description || option?.LensMaterialDescription}
                  </div>
                )}
                {clickedOptionIndex == index && (
                  <>
                    {(option.LensTypeOptions || option.LensOptionColors) && (
                      <>
                        <p className={styles.radioHeading}>
                          Select an Option *
                        </p>
                        <div className={styles.radioButtonsContainer}>
                          {option[
                            option.LensTypeOptions
                              ? "LensTypeOptions"
                              : "LensOptionColors"
                          ]?.map(
                            (radioOption: any, radioOptionsIndex: number) => {
                              return (
                                <div
                                  className={styles.radioButtonBox}
                                  key={`radioButton${radioOptionsIndex}`}
                                >
                                  <Image
                                    src={
                                      selectedRadio === radioOption
                                        ? radioChecked
                                        : radioUnchecked
                                    }
                                    width={12}
                                    height={12}
                                    alt={
                                      selectedRadio === radioOption
                                        ? "checked-radio-button"
                                        : "unchecked-radio-button"
                                    }
                                    onClick={() =>
                                      setSelectedRadio(radioOption)
                                    }
                                    data-testid="Options-radio-selector"
                                  />
                                  <p className={styles.radioLabel}>
                                    {radioOption.LensTypeOptionName ||
                                      radioOption.ColorName}
                                  </p>
                                </div>
                              );
                            }
                          )}
                        </div>
                      </>
                    )}
                    {selectedRadio && selectedRadio?.LensOptionAddOns && (
                      <div className={styles.subOptionContainer}>
                        {selectedRadio?.LensOptionAddOns?.map(
                          (checkboxOption: any, checkboxIndex: number) => {
                            return (
                              <div
                                className={styles.checkboxContainer}
                                key={`checkbox_${checkboxIndex}`}
                              >
                                <Image
                                  src={
                                    selectedCheckbox === checkboxOption
                                      ? checkboxChecked
                                      : checkboxUnchecked
                                  }
                                  alt="checkbox"
                                  onClick={() =>
                                    setSelectedCheckbox(checkboxOption)
                                  }
                                  width={14}
                                  height={14}
                                  data-testid="Options-checkbox"
                                />
                                <span>
                                  {checkboxOption.LensOptionAddOnName}
                                </span>
                              </div>
                            );
                          }
                        )}{" "}
                      </div>
                    )}

                    {selectedCheckbox &&
                      selectedCheckbox?.LensOptionColorsLevel2 && (
                        <div className={styles.subOptionContainer}>
                          <div className={styles.radioButtonsContainer}>
                            {selectedCheckbox?.LensOptionColorsLevel2?.map(
                              (radioOption: any, radioOptionsIndex: number) => {
                                return (
                                  <div
                                    className={styles.radioButtonBox}
                                    key={`radioButton${radioOptionsIndex}`}
                                  >
                                    <Image
                                      src={
                                        selectedRadio2 === radioOption
                                          ? radioChecked
                                          : radioUnchecked
                                      }
                                      width={12}
                                      height={12}
                                      alt={
                                        selectedRadio2 === radioOption
                                          ? "checked-radio-button"
                                          : "unchecked-radio-button"
                                      }
                                      onClick={() =>
                                        setSelectedRadio2(radioOption)
                                      }
                                      data-testid="Options-radio-selector"
                                    />
                                    <p className={styles.radioLabel}>
                                      {radioOption.ColorName}
                                    </p>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        </div>
                      )}
                  </>
                )}
              </div>
              <span className={styles.price}>
                {option?.SellingPrice < option?.ListPrice && (
                  <span className={styles.oldPrice}>${option?.ListPrice}</span>
                )}

                {option?.SellingPrice ? `$${option?.SellingPrice}` : "FREE"}
              </span>
              <div />
            </div>
          );
        })}
    </div>
  );
};

export default Options;
