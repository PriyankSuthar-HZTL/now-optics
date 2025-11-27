import React from "react";
import { useAppSelector } from "@/hooks/useStore";
import style from "./Summary.module.scss";
import {
  getBundleItem,
  getStepData,
  renderFreeIfPriceZero,
} from "@/utils/common.utils";

function NewSummery() {
  const stepOneData = useAppSelector((state) => state.lensSelection.step1);
  const stepTwoData = useAppSelector((state) => state.lensSelection.step2);
  const stepThreeData = useAppSelector((state) => state.lensSelection.step3);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);
  const steps = Object.keys(stepObject);
  const stepsName = ["Prescription Type", "Lens Material", "Lens Option"];

  return (
    <div className={style.finalStepContainer}>
      <div>
        {steps.map((step: string) => {
          const stepData = stepObject[step];
          const { bundleId, bundleItemId } = stepData;
          const data = getStepData(
            step,
            stepOneData,
            stepTwoData,
            stepThreeData
          );
          const bundleItem = getBundleItem(bundleId, bundleItemId, data);
          return (
            <div key={step} className={style.summaryContainer}>
              <p className={style.stepHeading}>
                {stepsName[(step as unknown as number) - 1]}
              </p>
              <div
                className={style.stepDescription}
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <p>{bundleItem?.BundleItemName}</p>
                <p>
                  <span className={style.summaryPrice}>
                    {renderFreeIfPriceZero(bundleItem?.DefaultPrice ?? 0)}
                  </span>
                </p>
              </div>
              {/* add ons */}
              {stepData.stepAddOnsData.map((addOn: any) => {
                return (
                  <div
                    key={addOn.BundleItemDetailId}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginLeft: "10px",
                    }}
                  >
                    <p>{addOn.ProductName}</p>
                    <p>
                      <span className={style.summaryPrice}>${addOn.Price}</span>
                    </p>
                  </div>
                );
              })}
              {stepData?.stepColorData &&
                stepData?.stepColorData?.level == null && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginLeft: "10px",
                    }}
                  >
                    <p>{stepData?.stepColorData?.Color}</p>
                    <p>
                      <span className={style.summaryPrice}>
                        ${stepData?.stepColorData?.Price}
                      </span>
                    </p>
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NewSummery;
