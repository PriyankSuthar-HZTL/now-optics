import React, { Dispatch, SetStateAction } from "react";
import { useAppSelector } from "@/hooks/useStore";
import {
  formatToTwoDecimalPlaces,
  getBundleItem,
  getStepData,
} from "@/utils/common.utils";
import style from "./DisplayLensSelection.module.scss";
import { calculatePriceIfBundleHasLevel } from "@/utils/cart.utils";
import { Button } from "@mui/material";

interface DisplayLensSelectionProps {
  frameDetailPrice: number | undefined;
  setActiveStep: Dispatch<SetStateAction<number>>;
}

function DisplayLensSelection(props: DisplayLensSelectionProps) {
  const { frameDetailPrice = 0 } = props;
  const stepOneData = useAppSelector((state) => state.lensSelection.step1);
  const stepTwoData = useAppSelector((state) => state.lensSelection.step2);
  const stepThreeData = useAppSelector((state) => state.lensSelection.step3);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);

  const steps = Object.keys(stepObject);

  const isColorBundle = (bundleItem: any) => {
    return Array.isArray(bundleItem?.BundleItemColors);
  };

  let total = frameDetailPrice;
  return (
    <div className={style.container}>
      {steps.map((step: string) => {
        const stepData = stepObject[step];
        const { bundleId, bundleItemId } = stepData;
        const data = getStepData(step, stepOneData, stepTwoData, stepThreeData);
        const bundleItem = getBundleItem(bundleId, bundleItemId, data);
        let levelData = stepData?.stepColorData?.level;
        let isLevelBundle = levelData != null;
        let priceObject = {
          DefaultListPrice: 0,
          DefaultPrice: 0,
        };
        if (bundleItem) {
          if (isLevelBundle) {
            priceObject = calculatePriceIfBundleHasLevel(
              bundleItem?.BundleItemDetails,
              levelData
            );
            total += Number(priceObject?.DefaultPrice);
          } else if (isColorBundle(bundleItem) && stepData?.stepColorData) {
            total += Number(stepData?.stepColorData?.Price);
          } else total += Number(bundleItem?.DefaultPrice);
          if (stepData?.stepAddOnsData) {
            stepData.stepAddOnsData.forEach((addOn: any) => {
              total += Number(addOn.Price);
            });
          }
        }

        if (bundleItemId === -1 && bundleId === -1) return null;
        return (
          <div key={step} className={style.bundleItemSummary}>
            <div className={style.dfexSpaceBetween}>
              <p className={style.title}>
                {bundleItem?.BundleItemName}
                {stepData?.stepColorData &&
                  !isLevelBundle &&
                  " - " + stepData?.stepColorData?.Color}
                <Button
                  className={style.editBtn}
                  onClick={() => {
                    props.setActiveStep((step as unknown as number) - 1);
                  }}
                  id={step}
                >
                  Edit
                </Button>
              </p>
              {isColorBundle(bundleItem) && stepData?.stepColorData ? (
                isLevelBundle ? (
                  <p className={style.prices}>
                    {priceObject?.DefaultPrice !==
                      priceObject?.DefaultListPrice && (
                      <span className={style.oldPrice}>
                        $
                        {formatToTwoDecimalPlaces(
                          priceObject?.DefaultListPrice ?? 0
                        )}
                      </span>
                    )}
                    <span>
                      ${formatToTwoDecimalPlaces(priceObject?.DefaultPrice)}
                    </span>
                  </p>
                ) : (
                  <p className={style.prices}>
                    {stepData?.stepColorData?.Price !==
                      stepData?.stepColorData?.ListPrice && (
                      <span className={style.oldPrice}>
                        $
                        {formatToTwoDecimalPlaces(
                          stepData?.stepColorData?.ListPrice ?? 0
                        )}
                      </span>
                    )}
                    <span>
                      $
                      {formatToTwoDecimalPlaces(stepData?.stepColorData?.Price)}
                    </span>
                  </p>
                )
              ) : (
                <p className={style.prices}>
                  {bundleItem?.DefaultListPrice !==
                    bundleItem?.DefaultPrice && (
                    <span className={style.oldPrice}>
                      $
                      {formatToTwoDecimalPlaces(
                        bundleItem?.DefaultListPrice ?? 0
                      )}
                    </span>
                  )}
                  <span>
                    ${formatToTwoDecimalPlaces(bundleItem?.DefaultPrice)}
                  </span>
                </p>
              )}
            </div>
            {/* add ons */}
            {stepData.stepAddOnsData.map((addOn: any) => {
              return (
                <div
                  key={addOn.BundleItemDetailId}
                  className={`${style.dfexSpaceBetween} ${style.ml10}`}
                >
                  <p className={style.title}>{addOn.ProductName}</p>
                  <p className={style.prices}>
                    {addOn?.Price !== addOn?.ListPrice && (
                      <span className={style.oldPrice}>
                        ${formatToTwoDecimalPlaces(addOn?.ListPrice ?? 0)}
                      </span>
                    )}
                    <span>${formatToTwoDecimalPlaces(addOn?.Price)}</span>
                  </p>
                </div>
              );
            })}
          </div>
        );
      })}
      <hr />
      <div className={style.framePriceContainer}>
        <span className={style.title}>Subtotal</span>
        <span className={style.prices}>${formatToTwoDecimalPlaces(total)}</span>
      </div>
    </div>
  );
}

export default DisplayLensSelection;
