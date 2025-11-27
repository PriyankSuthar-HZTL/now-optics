import React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import style from "./Options.module.scss";
import VisionIcon from "../../../../../../assets/Images/icons/prescription-eyeglass-icon.svg";
import Image from "next/image";
import {
  colorSelectHelper,
  formatToTwoDecimalPlaces,
  getBundleSubgroupName,
  isOnlyBullets,
  renderFreeIfPriceZero,
  replaceBullets,
  replaceWithTags,
} from "@/utils/common.utils";
import radioChecked from "../../../../../../assets/Images/icons/radio_Check.svg";
import radioUnchecked from "../../../../../../assets/Images/icons/radio_uncheck.svg";
import { FormControl, MenuItem, Select } from "@mui/material";
import {
  BundleItemColorsProps,
  BundleItemsProps,
  BundleLevelColorsProps,
  PreciptionTypeProps,
  PreciptionTypeStepProps,
} from "@/types/lensSelection.type";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { lensSelectionSlice } from "@root/host/src/store/reducer/lensReducer";
import {
  calculatePriceIfBundleHasColor,
  calculatePriceIfBundleHasLevel,
} from "@/utils/cart.utils";
const {
  setBundleIdByStepId,
  setBundleItemIdByStepId,
  setStepMasterProductIdsByStepId,
  updateAddOnData,
  updateColorData,
  flushStepProductData,
  updateLevelData,
  flushForwardStepFromCurrentStep,
  getAddOnDataFromApi,
} = lensSelectionSlice.actions;

function PreciptionTypeStep(props: PreciptionTypeStepProps) {
  const {
    rootBundleId,
    rootData,
    stepKey,
    isAssociate,
    setMirrorColorRequired,
  } = props;
  const [isMirrorCoating, setIsMirrorCoating] = React.useState(false);
  const [mirrorCoatingAddon, setMirrorCoatingAddon] = React.useState<any>(null);

  const stepDataReduxData = useAppSelector(
    (state) => state.lensSelection.stepObject
  );
  const hasEditDataFetched = useAppSelector(
    (state) => state.lensSelection.hasEditDataFetched
  );

  const [color, setColor] = React.useState<string>("");
  const [level, setLevel] = React.useState<string>("");
  const [toggle, setToggle] = React.useState<boolean>(false);

  const dispatch = useAppDispatch();

  const getParentObject = (bundleId: number) => {
    return rootData;
  };

  const getDefaultDataSingleVision = (rootBundleId: number) => {
    const { bundleId, bundleItemId } = stepDataReduxData[stepKey] || {};
    const rootRecord: PreciptionTypeProps | undefined =
      getParentObject(rootBundleId);
    if (!rootRecord) return null;

    let defaultItem = null;
    if (rootRecord.BundleId === bundleId) {
      defaultItem = rootRecord?.BundleItems?.find((item) =>
        bundleItemId > 0
          ? item.BundleItemId === bundleItemId
          : item.IsDefault === true
      );
    } else {
      defaultItem = rootRecord?.BundleItems?.find(
        (item) => item.IsDefault === true
      );
      //INFO: if BundleItems are there but no default item then pick first item
      if (!defaultItem) defaultItem = rootRecord?.BundleItems?.[0];
    }

    if (!defaultItem) return null;
    return defaultItem;
  };

  const getAllSiblingsForArc = (
    bundleId: number,
    bundleItemId: number | undefined,
    bundleItemSubGroupId: number | null = null
  ) => {
    if (!bundleItemId) return [];
    const rootRecord: PreciptionTypeProps | undefined =
      getParentObject(bundleId);

    return rootRecord?.BundleItems?.filter((item) => {
      if (bundleItemSubGroupId)
        return (
          item.BundleItemSubGroupId === bundleItemSubGroupId &&
          item.BundleItemId !== bundleItemId
        );
      return item.BundleItemId !== bundleItemId;
    });
  };

  const doesContainArcProduct = (current: BundleItemsProps | null) => {
    if (!current) return false;
    let flag = false;
    for (let i = 0; i < current?.BundleItemDetails?.length; i++) {
      let record = current?.BundleItemDetails[i];
      if (
        record?.ProductGroupCode === "ARC" &&
        record?.IsBundleAddon === false
      ) {
        flag = true;
        break;
      }
    }
    return flag;
  };

  const currentArcPrice = (current: BundleItemsProps | null) => {
    if (!current) return 0;
    let price = 0;
    for (let i = 0; i < current?.BundleItemDetails?.length; i++) {
      let record = current?.BundleItemDetails[i];
      if (
        record?.ProductGroupCode === "ARC" &&
        record?.IsBundleAddon === false
      ) {
        price = record?.Price;
        break;
      }
    }
    return price;
  };

  const currentArcListPrice = (current: BundleItemsProps | null) => {
    if (!current) return 0;
    let price = 0;
    for (let i = 0; i < current?.BundleItemDetails?.length; i++) {
      let record = current?.BundleItemDetails[i];
      if (
        record?.ProductGroupCode === "ARC" &&
        record?.IsBundleAddon === false
      ) {
        price = record?.ListPrice;
        break;
      }
    }
    return price;
  };

  const findBundleSubGroupOptions = (
    bundleId: number,
    bundleItemSubGroupId: number | null = null
  ) => {
    const answer: {
      bundleId: number;
      BundleItemSubGroupName: string;
      isSelected: boolean;
      AdditionalDescription: string;
      DefaultListPrice: number;
    }[] = [];
    const rootData = getParentObject(bundleId);
    for (let i = 0; i < rootData.BundleItems?.length; i++) {
      const item = rootData.BundleItems[i];
      if (
        item?.BundleItemSubGroupId != null &&
        item?.IsBundleItemSubGroupDefault
      )
        answer.push({
          bundleId: item.BundleItemId,
          BundleItemSubGroupName: item?.BundleItemSubGroupName,
          isSelected: item.BundleItemSubGroupId === bundleItemSubGroupId,
          AdditionalDescription: item?.AdditionalDescription ?? "",
          DefaultListPrice: item?.DefaultListPrice,
        });
    }
    return answer.sort(
      (recordOne, recordTwo) =>
        recordOne.DefaultListPrice - recordTwo.DefaultListPrice
    );
  };

  const findArcUpgradeOption = (
    bundleId: number,
    bundleItemId: number,
    doesContainARCProduct: boolean,
    arcPrice: number,
    arcListPrice: number,
    bundleItemSubGroupId: number | null = null
  ) => {
    const records = getAllSiblingsForArc(
      bundleId,
      bundleItemId,
      bundleItemSubGroupId
    );
    const answer: {
      bundleItemId: number;
      upgradeText: string;
      differencePrice: number;
      differenceListPrice: number;
      name: string;
    }[] = [];
    //check if record is undefined
    if (!records) return answer;

    for (let i = 0; i < records.length; i++) {
      let item = records[i];
      for (let j = 0; j < item?.BundleItemDetails?.length; j++) {
        if (
          item?.BundleItemDetails[j]?.ProductGroupCode === "ARC" &&
          item?.BundleItemDetails[j]?.IsBundleAddon === false &&
          item?.BundleItemDetails[j]?.Price > arcPrice
        ) {
          answer.push({
            bundleItemId: item?.BundleItemId,
            name: item?.BundleItemDetails[j]?.ProductName ?? "",
            upgradeText: item?.BundleItemDetails[j]?.UpgradeText ?? "",
            differencePrice: item?.BundleItemDetails[j]?.Price - arcPrice,
            differenceListPrice:
              item?.BundleItemDetails[j]?.ListPrice - arcListPrice,
          });
        }
      }
    }
    return answer;
  };

  const findArcRemoveOption = (
    bundleId: number,
    bundleItemId: number,
    doesContainARCProduct: boolean,
    bundleItemSubGroupId: number | null = null
  ) => {
    if (!doesContainARCProduct) return [];
    const records = getAllSiblingsForArc(
      bundleId,
      bundleItemId,
      bundleItemSubGroupId
    );
    if (!records) return [];
    const answer: {
      bundleItemId: number;
      downgradeText: string;
    }[] = [];

    for (let i = 0; i < records.length; i++) {
      let item = records[i];
      let flag = false;
      for (let j = 0; j < item?.BundleItemDetails?.length; j++) {
        if (
          item?.BundleItemDetails[j]?.ProductGroupCode === "ARC" &&
          item?.BundleItemDetails[j]?.IsBundleAddon === false
        ) {
          flag = true;
          break;
        }
      }
      if (!flag)
        answer.push({
          bundleItemId: item?.BundleItemId,
          downgradeText: "Remove Anti-Glare",
        });
    }
    return answer;
  };

  const defaultDataSingleVision: BundleItemsProps | null =
    getDefaultDataSingleVision(rootBundleId);
  const [currentSelectedItem, setCurrentSelectedItem] =
    React.useState<BundleItemsProps | null>(defaultDataSingleVision);

  const handleOptionChange = (bundleItemId: number) => {
    const rootItem = getParentObject(rootBundleId);
    let newItem = rootItem?.BundleItems?.find((item) => {
      if (item.BundleItemId === bundleItemId) {
        return item;
      }
    });
    if (!newItem) return;
    setCurrentSelectedItem(newItem);
    setColor("");
    setLevel("");
    dispatch(setBundleItemIdByStepId({ stepId: stepKey, bundleItemId }));
    resetNextStepsSelection();
    //check for bundleItemDetails masterId with  isAddOn false
    const masterProductIds: number[] = [];
    newItem?.BundleItemDetails?.forEach((item) => {
      if (item.IsBundleAddon === false) {
        masterProductIds.push(item.MasterProductId);
      }
    });
    //if we have masterProductIds then dispatch
    if (masterProductIds.length > 0)
      dispatch(
        setStepMasterProductIdsByStepId({
          stepId: stepKey,
          masterProductIds,
        })
      );
  };

  const handleAddOrRemoveAddOn = (bundleItemDetail: any) => {
    const stepData = JSON.parse(JSON.stringify(stepDataReduxData[stepKey]));
    if (stepData && stepData.stepMasterProductIds && stepData.stepAddOnsData) {
      const index = stepData.stepMasterProductIds.indexOf(
        bundleItemDetail.MasterProductId
      );
      let allAddonsMaterProductids = stepData.stepAddOnsData.map(
        (item: { MasterProductId: number }) => item.MasterProductId
      );
      if (index > -1) {
        //check if ProductGroupCode(pin):"Mirr Coat" then remove all the stepAddonsData
        if (bundleItemDetail.ProductGroupCode === "Mirr Coat") {
          stepData.stepMasterProductIds = stepData.stepMasterProductIds.filter(
            (item: number) => !allAddonsMaterProductids.includes(item)
          );
          stepData.stepAddOnsData = [];
        } else {
          stepData.stepMasterProductIds.splice(index, 1);
          stepData.stepAddOnsData = stepData.stepAddOnsData.filter(
            (item: { MasterProductId: number }) =>
              item.MasterProductId !== bundleItemDetail.MasterProductId
          );
        }
      } else {
        if (bundleItemDetail.ProductGroupCode === "Mirr Coat") {
          stepData.stepMasterProductIds = stepData.stepMasterProductIds.filter(
            (item: number) => !allAddonsMaterProductids.includes(item)
          );
          stepData.stepAddOnsData = [];
        }
        stepData.stepMasterProductIds.push(bundleItemDetail.MasterProductId);
        stepData.stepAddOnsData.push(bundleItemDetail);
      }
    }
    resetNextStepsSelection();
    dispatch(updateAddOnData({ stepId: stepKey, stepData }));
  };

  const getCurrentColor = (color: string) => {
    const currentColor: BundleItemColorsProps | undefined =
      currentSelectedItem?.BundleItemColors?.find((item) => {
        if (item.Color === color) {
          return true;
        }
        return currentColor;
      });
    return currentColor;
  };

  const getLevelMappingForColor = () => {
    let hasColorMapping = currentSelectedItem?.BundleItemColors;
    const currentColor: BundleItemColorsProps | undefined =
      getCurrentColor(color);
    if (!currentColor) return null;
    return currentColor?.Levels ?? [];
  };

  const hasAnyAddOn = () => {
    currentSelectedItem?.BundleItemDetails?.forEach((item) => {
      if (item.IsBundleAddon) flag = true;
    });
    return flag;
  };

  const resetNextStepsSelection = () => {
    dispatch(
      flushForwardStepFromCurrentStep({
        stepId: stepKey,
        totalSteps: Object.keys(stepDataReduxData),
      })
    );
  };

  const selectBundleItemByStepId = () => {
    const stepData = stepDataReduxData[stepKey];
    const currentSelectedItemBundleId = currentSelectedItem?.BundleItemId ?? -1;
    if (!stepData) return;
    //handle if user clicks same bundle
    if (stepData.bundleId === rootBundleId) return;
    //This is for default operation
    const masterProductIds: number[] = [];
    currentSelectedItem?.BundleItemDetails?.forEach((item) => {
      if (item.IsBundleAddon === false) {
        masterProductIds.push(item.MasterProductId);
      }
    });
    /* INFO: stepkey is hard coded because we are only PrescriptionOverrideTypeOptions in step 1
    we have to retain this value to add to cart hence we are not checking below logic for other steps
    */
    if (rootData?.PrescriptionOverrideTypeOptions === null && stepKey == "1") {
      const prescriptionData = JSON.parse(
        localStorage.getItem("addNewPrescriptionData") ?? "{}"
      );
      prescriptionData["rxOverrideTypeId"] = null;
      localStorage.setItem(
        "addNewPrescriptionData",
        JSON.stringify(prescriptionData)
      );
    }
    //check if color is required
    let isAColorBundle = false;
    if (currentSelectedItem?.BundleItemColors) {
      props.setShowRequiredColor(true);
      isAColorBundle = true;
    } else {
      props.setShowRequiredColor(false);
    }
    //check if level is required
    let levels =
      isAColorBundle &&
      currentSelectedItem?.BundleItemColors?.[0] &&
      currentSelectedItem?.BundleItemColors?.[0].Levels;
    if (levels && levels.length > 0) {
      props.setShowRequiredLevel(true);
    } else {
      props.setShowRequiredLevel(false);
    }

    setColor("");
    setLevel("");
    setMirrorCoatingAddon(null);
    setIsMirrorCoating(false);
    setMirrorColorRequired && setMirrorColorRequired(false);
    dispatch(setBundleIdByStepId({ stepId: stepKey, bundleId: rootBundleId }));
    dispatch(flushStepProductData({ stepId: stepKey }));
    dispatch(
      setBundleItemIdByStepId({
        stepId: stepKey,
        bundleItemId: currentSelectedItemBundleId,
      })
    );
    resetNextStepsSelection();
    //if we have masterProductIds then dispatch
    if (masterProductIds.length > 0)
      dispatch(
        setStepMasterProductIdsByStepId({
          stepId: stepKey,
          masterProductIds,
        })
      );
  };

  const isSelectedBundle = () => {
    const stepData = stepDataReduxData[stepKey];
    if (!stepData) return false;
    return stepData.bundleId == rootBundleId;
  };

  const addLevelToRedux = (
    color: BundleItemColorsProps | undefined,
    currentLevelValue: string
  ) => {
    if (!color) return;
    const currentLevel = color?.Levels?.find(
      (item) => item.ColorLevel === currentLevelValue
    );
    if (!currentLevel) return;
    const priceObject = calculatePriceIfBundleHasLevel(
      currentSelectedItem?.BundleItemDetails,
      currentLevel
    );
    setCurrentSelectedItem((prev) => {
      if (prev) {
        return {
          ...prev,
          DefaultListPrice: priceObject?.DefaultListPrice ?? 0,
          DefaultPrice: priceObject?.DefaultPrice ?? 0,
        };
      }
      return prev;
    });
    dispatch(
      updateLevelData({
        stepId: stepKey,
        masterProductId: currentLevel.MasterProductId,
        levelData: currentLevel,
        currentSelectedItem,
        colorName: color?.Color,
      })
    );
  };

  const isBundleAddonChecked = (MasterProductId: number) => {
    const stepData = stepDataReduxData[stepKey];
    if (!stepData) return false;
    const index = stepData.stepMasterProductIds.indexOf(MasterProductId);
    if (index > -1) {
      return true;
    }
    return false;
  };

  const showDescription = (description: string) => {
    let uiComponent;
    //if only has bullets
    let isOnlyBulletFlag = isOnlyBullets(description);
    if (isOnlyBulletFlag) description = replaceBullets(description);

    if (isOnlyBulletFlag) {
      uiComponent = (
        <ul className={style.materialBulletPoint}>
          {description
            .trim()
            .split("||")
            .map((item, idx) => {
              return <li key={idx}>{item}</li>;
            })}
        </ul>
      );
      return uiComponent;
    } else {
      const formattedText = replaceWithTags(description);
      return <div dangerouslySetInnerHTML={{ __html: formattedText }} />;
    }
  };

  const handlerForColorChange = (colorName: string) => {
    const currentColor = getCurrentColor(colorName);
    setColor(colorName);
    props.setShowRequiredColor(false);
    //INFO: IRIS-4872 -> whenever the color is changed, the level should be reset to null
    if (currentColor && currentColor?.Levels !== null) {
      setLevel("");
      props.setShowRequiredLevel(true);
    }
    if (currentColor && currentColor?.Levels === null) {
      const priceObject = calculatePriceIfBundleHasColor(
        currentSelectedItem?.BundleItemDetails,
        currentColor
      );
      dispatch(
        updateColorData({
          stepId: stepKey,
          stepColorData: {
            ...currentColor,
            level: null,
            currentSelectedItem,
          },
        })
      );
      setCurrentSelectedItem((prev) => {
        if (prev) {
          return {
            ...prev,
            DefaultListPrice: priceObject.DefaultListPrice,
            DefaultPrice: priceObject.DefaultPrice,
          };
        }
        return prev;
      });
    }
  };

  const handlerForLevelChange = (value: string, color: string) => {
    setLevel(value);
    const currentColor = getCurrentColor(color);
    props.setShowRequiredLevel(false);
    addLevelToRedux(currentColor, value);
  };

  let flag = doesContainArcProduct(currentSelectedItem);
  let arcPrice = currentArcPrice(currentSelectedItem);
  let arcListPrice = currentArcListPrice(currentSelectedItem);
  let hasColorMapping = currentSelectedItem?.BundleItemColors;
  let levelMapping = hasColorMapping ? getLevelMappingForColor() : [];
  const bundleSubGroupItems = findBundleSubGroupOptions(
    rootBundleId,
    currentSelectedItem?.BundleItemSubGroupId ?? 0
  );

  React.useEffect(() => {
    const stepData = stepDataReduxData[stepKey];
    let color = colorSelectHelper(
      rootBundleId,
      defaultDataSingleVision?.BundleItemId ?? -1,
      stepData?.stepColorData?.Color ?? "",
      stepData?.bundleId ?? -1,
      stepData?.bundleItemId ?? -1
    );
    if (stepData?.stepColorData?.level) {
      if (rootBundleId === stepData?.bundleId) {
        setColor(stepData?.stepColorData?.colorName ?? "");
        setLevel(stepData?.stepColorData?.level?.ColorLevel ?? "");
      }
    } else {
      setColor(color);
    }
  }, []);

  //INFO: this useEffect is reading the color and level from api and setting it to redux for edit case
  React.useEffect(() => {
    let getColorForEdit = null;
    let levelList: BundleLevelColorsProps[] = [];
    rootData?.BundleItems?.forEach((item) => {
      item?.BundleItemColors?.forEach((color) => {
        if (color?.IsSelected) {
          getColorForEdit = color.Color;
          if (color?.Levels) {
            levelList = color?.Levels;
          }
        }
      });
    });
    if (getColorForEdit) {
      handlerForColorChange(getColorForEdit);
      if (levelList && levelList?.length > 0) {
        let selectedLevel = levelList?.find((item) => item.IsSelected);
        if (selectedLevel) {
          handlerForLevelChange(selectedLevel.ColorLevel, getColorForEdit);
        }
      }
    }
    let defaultBundleItemForAddonCheck: any = null;
    if (rootData?.IsDefault) {
      defaultBundleItemForAddonCheck = rootData?.BundleItems?.find(
        (item) => item.IsDefault
      );
      if (defaultBundleItemForAddonCheck) {
        defaultBundleItemForAddonCheck?.BundleItemDetails?.forEach(
          (item: any) => {
            if (item?.IsBundleAddon && item?.IsSelected) {
              if (item.ProductGroupCode === "Mirr Coat") {
                setMirrorCoatingAddon(item);
                setIsMirrorCoating(true);
              }
              if(!hasEditDataFetched){
              dispatch(
                getAddOnDataFromApi({
                  stepId: stepKey,
                  addonData: item,
                })
              );
            }
            }
          }
        );
      }
    }
  }, [rootData]);

  if (rootData?.BundleItems === null) return null;
  return (
    <Box
      onClick={selectBundleItemByStepId}
      sx={{ mb: 2 }}
      className={`${style.prescriptionOptionsContainer}`}
    >
      <div
        className={`${style.option} ${
          isSelectedBundle() && style.selectedOption
        }`}
      >
        <div className={style.imageBox}>
          <Image src={VisionIcon} alt="icon" width={40} height={24} />
        </div>

        <div className={`${style.rightBox} ${style.fullWidth}`}>
          <div className={style.dflexJustifyContentBetween}>
            <p className={style.optionName}>
              {currentSelectedItem?.BundleItemName}
            </p>
            <p className={style.price}>
              {currentSelectedItem?.DefaultListPrice !==
                currentSelectedItem?.DefaultPrice && (
                <span className={style.oldPrice}>
                  $
                  {formatToTwoDecimalPlaces(
                    currentSelectedItem?.DefaultListPrice ?? 0
                  )}
                </span>
              )}
              <span>
                {renderFreeIfPriceZero(currentSelectedItem?.DefaultPrice ?? 0)}
              </span>
            </p>
          </div>
          {isSelectedBundle() && (
            <Box sx={{ display: "flex", flexWrap: "wrap" }}>
              {rootData?.PrescriptionOverrideTypeOptions?.map((item, idx) => {
                const prescriptionData = JSON.parse(
                  localStorage.getItem("addNewPrescriptionData") ?? "{}"
                );
                const rxOverrideTypeId = prescriptionData["rxOverrideTypeId"];
                let showDefault = false;
                if (
                  rxOverrideTypeId === null ||
                  rxOverrideTypeId === undefined
                ) {
                  showDefault = true;
                  prescriptionData["rxOverrideTypeId"] = item.Id;
                  localStorage.setItem(
                    "addNewPrescriptionData",
                    JSON.stringify(prescriptionData)
                  );
                }

                return (
                  <Box className={style.radioButtonBox} key={item.Id}>
                    <Image
                      src={
                        showDefault
                          ? idx == 0
                            ? radioChecked
                            : radioUnchecked
                          : rxOverrideTypeId == item.Id
                          ? radioChecked
                          : radioUnchecked
                      }
                      width={12}
                      height={12}
                      alt={
                        true ? "checked-radio-button" : "unchecked-radio-button"
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        prescriptionData["rxOverrideTypeId"] = item.Id;
                        localStorage.setItem(
                          "addNewPrescriptionData",
                          JSON.stringify(prescriptionData)
                        );
                        setToggle((prev) => !prev);
                      }}
                      data-testid="Options-radio-selector"
                    />
                    <span className={`${style.radioLabel}`}>
                      {item?.Description}
                    </span>
                  </Box>
                );
              })}
            </Box>
          )}
          <div className={style.description}>
            {showDescription(currentSelectedItem?.Description ?? "")}
          </div>
          {isSelectedBundle() && (
            <>
              <Box
                className={style.radioButtonsContainer}
                sx={{ display: "flex", flexWrap: "wrap" }}
              >
                {bundleSubGroupItems.map((item, idx) => (
                  <Box key={`radioButton-${idx}`} className={style.fullWidth}>
                    <div
                      className={style.radioButtonBox}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOptionChange(item.bundleId);
                      }}
                    >
                      <Image
                        src={item.isSelected ? radioChecked : radioUnchecked}
                        width={14}
                        height={14}
                        alt={
                          item.isSelected
                            ? "checked-radio-button"
                            : "unchecked-radio-button"
                        }
                        data-testid="Options-radio-selector"
                      />
                      <div className={`${style.labelBundleItemSubGroupName}`}>
                        <p>
                          <span
                            className={
                              (currentSelectedItem?.DefaultListPrice ?? 0) <
                              item.DefaultListPrice
                                ? style.boldGroupName
                                : ""
                            }
                          >
                            {getBundleSubgroupName(item.BundleItemSubGroupName)}
                          </span>{" "}
                          {item.AdditionalDescription}
                        </p>
                      </div>
                    </div>
                  </Box>
                ))}
              </Box>

              <div>
                {findArcUpgradeOption(
                  rootBundleId,
                  currentSelectedItem?.BundleItemId ?? 0,
                  flag,
                  arcPrice,
                  arcListPrice,
                  currentSelectedItem?.BundleItemSubGroupId ?? null
                )?.map((item, idx) => (
                  <div
                    className={style.findArcUpgradeOptionContainer}
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOptionChange(item.bundleItemId);
                    }}
                  >
                    <Box className={style.arcContainer}>
                      <div className={style.checkboxContainer}>
                        <input
                          type="checkbox"
                          className={style.checkboxCommon}
                          name={`addon-${item.bundleItemId}`}
                          id={`addon-${item.bundleItemId}`}
                          checked={false}
                        />
                      </div>
                      <span
                        className={`${style.radioLabel} ${style.upgradeLabelUtil}`}
                      >
                        <>
                          <b>{item.name}</b> {item?.upgradeText}
                        </>
                      </span>
                    </Box>
                    <Box sx={{ display: "flex", gap: "2px" }}>
                      {isAssociate === false &&
                        item.differenceListPrice != item.differencePrice && (
                          <p className={style.strikeThrough}>
                            +$
                            {formatToTwoDecimalPlaces(item.differenceListPrice)}
                          </p>
                        )}
                      <p>+${formatToTwoDecimalPlaces(item.differencePrice)}</p>
                    </Box>
                  </div>
                ))}
              </div>

              <div>
                {findArcRemoveOption(
                  rootBundleId,
                  currentSelectedItem?.BundleItemId ?? 0,
                  doesContainArcProduct(currentSelectedItem),
                  currentSelectedItem?.BundleItemSubGroupId ?? null
                )?.map((item, idx) => (
                  <div
                    className={style.findArcUpgradeOptionContainer}
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOptionChange(item.bundleItemId);
                    }}
                  >
                    <Box sx={{ display: "flex", mb: 1 }}>
                      <div className={style.checkboxContainer}>
                        <input
                          type="checkbox"
                          className={style.checkboxCommon}
                          name={`addon-${item.bundleItemId}`}
                          id={`addon-${item.bundleItemId}`}
                          checked={false}
                        />
                      </div>
                      <span
                        className={`${style.radioLabel} ${style.downgradeText}`}
                      >
                        {item.downgradeText}
                      </span>
                    </Box>
                  </div>
                ))}
              </div>
              <Box sx={{ display: "flex" }}>
                {hasColorMapping && (
                  <div style={{ width: "48%" }}>
                    <FormControl fullWidth sx={{ mb: 1 }}>
                      {!color && (
                        <InputLabel
                          id="color-picker"
                          shrink={false}
                          sx={{
                            top: "-7px",
                          }}
                        >
                          Select a color
                        </InputLabel>
                      )}

                      <Select
                        id="color-picker"
                        value={color}
                        onChange={(e) => {
                          e.stopPropagation();
                          handlerForColorChange(e.target.value as string);
                        }}
                        disabled={false}
                        size="small"
                      >
                        {currentSelectedItem?.BundleItemColors?.map(
                          (item, idx) => {
                            return (
                              <MenuItem key={idx} value={item.Color}>
                                {item.Color}
                              </MenuItem>
                            );
                          }
                        )}
                      </Select>
                    </FormControl>
                  </div>
                )}
                {hasColorMapping && levelMapping && levelMapping.length > 0 && (
                  <div style={{ width: "48%", marginLeft: "5px" }}>
                    <FormControl fullWidth sx={{ mb: 1 }}>
                      {!level && (
                        <InputLabel
                          id="level-picker"
                          shrink={false}
                          sx={{
                            top: "-7px",
                          }}
                        >
                          Select a level
                        </InputLabel>
                      )}
                      <Select
                        id="level-picker"
                        value={level}
                        onChange={(e) => {
                          e.stopPropagation();
                          const value = e.target.value as string;
                          handlerForLevelChange(value, color);
                        }}
                        disabled={false}
                        size="small"
                      >
                        {levelMapping?.map((item, idx) => {
                          return (
                            <MenuItem key={idx} value={item.ColorLevel}>
                              {item.ColorLevel}
                            </MenuItem>
                          );
                        })}
                      </Select>
                    </FormControl>
                  </div>
                )}
              </Box>
              {/* NOTE: IR-49: handeling Polarized addons part explicitly
               * In future , we can make it dynamic by checking some keys in the rootData
               */}
              {rootData.BundleDescription == "Polarized" && (
                <div>
                  <div className={style.dflexJustifyContentBetween}>
                    <Box sx={{ display: "flex" }}>
                      <div className={style.checkboxContainer}>
                        <input
                          type="checkbox"
                          name="addon-cc"
                          id="addon-cc"
                          className={style.checkboxCommon}
                          checked={isMirrorCoating}
                          onChange={(e) => {
                            e.stopPropagation();
                            if (isMirrorCoating) {
                              //info: remove the mirror coating from store if checkbox is unchecked
                              mirrorCoatingAddon &&
                                handleAddOrRemoveAddOn(mirrorCoatingAddon);
                              setMirrorCoatingAddon(null);
                              setMirrorColorRequired &&
                                setMirrorColorRequired(false);
                            } else {
                              setMirrorColorRequired &&
                                setMirrorColorRequired(true);
                            }

                            setIsMirrorCoating(!isMirrorCoating);
                          }}
                        />
                      </div>
                      <p
                        className={`${style.radioLabel} ${style.addonLabelUtil}`}
                      >
                        <b>Mirror Coating</b>{" "}
                        {
                          rootData?.BundleItems?.[0]?.BundleItemDetails?.[0]
                            ?.UpgradeText
                        }
                      </p>
                    </Box>
                  </div>
                  {isMirrorCoating && (
                    <div style={{ width: "48%" }}>
                      <FormControl fullWidth sx={{ mt: 1 }}>
                        {!mirrorCoatingAddon && (
                          <InputLabel
                            id="mirror-coating-dropdown"
                            shrink={false}
                            sx={{
                              top: "-7px",
                            }}
                          >
                            Select a color
                          </InputLabel>
                        )}

                        <Select
                          id="mirror-coating-dropdown"
                          value={mirrorCoatingAddon?.MasterProductId}
                          onChange={(e) => {
                            e.stopPropagation();
                            const currentAddon =
                              currentSelectedItem?.BundleItemDetails?.find(
                                (item) => item.MasterProductId == e.target.value
                              );
                            setMirrorColorRequired &&
                              setMirrorColorRequired(false);
                            setMirrorCoatingAddon(currentAddon);
                            handleAddOrRemoveAddOn(currentAddon);
                          }}
                          disabled={false}
                          size="small"
                          placeholder="Select a color"
                        >
                          {currentSelectedItem?.BundleItemDetails?.map(
                            (item, idx) => {
                              if (item.IsBundleAddon === true) {
                                return (
                                  <MenuItem
                                    key={idx}
                                    value={item.MasterProductId}
                                  >
                                    {item.ProductName.split(" - ")[1]}
                                  </MenuItem>
                                );
                              }
                            }
                          )}
                        </Select>
                      </FormControl>
                    </div>
                  )}
                </div>
              )}
              {hasAnyAddOn() && rootData.BundleDescription != "Polarized" && (
                <div>
                  {currentSelectedItem?.BundleItemDetails?.map((item, idx) => {
                    if (item.IsBundleAddon === true) {
                      return (
                        <div
                          className={style.dflexJustifyContentBetween}
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddOrRemoveAddOn(item);
                          }}
                        >
                          <Box sx={{ display: "flex" }}>
                            <div className={style.checkboxContainer}>
                              <input
                                type="checkbox"
                                name="addon"
                                id="addon"
                                className={style.checkboxCommon}
                                checked={isBundleAddonChecked(
                                  item?.MasterProductId
                                )}
                              />
                            </div>
                            <p
                              className={`${style.radioLabel} ${style.addonLabelUtil}`}
                            >
                              <b>{item.ProductName}</b> {item.UpgradeText}
                            </p>
                          </Box>
                          <Box sx={{ display: "flex" }}>
                            {isAssociate === false &&
                              item.ListPrice != item.Price && (
                                <p className={style.strikeThrough}>
                                  ${item.ListPrice}
                                </p>
                              )}
                            <p>${item.Price}</p>
                          </Box>
                        </div>
                      );
                    }
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Box>
  );
}

export default PreciptionTypeStep;
