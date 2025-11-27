import React, { FunctionComponent, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { Box, Button } from "@mui/material";
import {
  ChangeBrandModelType,
  SelectedLensType,
} from "@/types/ProductDetail.types";

import styles from "./ChangeBrandConfirmationModel.module.scss";
import { USER_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ChangeBrandConfirmationModal = (props: ChangeBrandModelType) => {
  const {
    setModalOpen,
    toggle,
    userType,
    handleAddContactRx,
    productBrand,
    leftPrescriptionBrand,
    rightPrescriptionBrand,
  } = props;
  const [selectedLens, setSelectedLens] = useState<SelectedLensType>();
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const selectedLens: SelectedLensType[] = JSON.parse(
        localStorage.getItem("selectedLens") as string
      )
        ? JSON.parse(localStorage.getItem("selectedLens") as string) || []
        : [];

      if (selectedLens?.length > 0) {
        const lens = selectedLens[selectedLens.length - 1];
        if (!lens?.lensType) {
          return setSelectedLens(undefined);
        }
        setSelectedLens(lens);
      }
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedLens")]);

  const onClickCross = () => {
    setModalOpen(false);
    if (userType === USER_TYPE.ASSOCIATE) {
      toggle();
    }
  };

  const onContinue = () => {
    setModalOpen(false);
    handleAddContactRx();
  };

  const onBrandChange = () => {
    props.setModalOpen(false);
    const routerQuery =
      Object.entries(router?.query)?.length > 0
        ? Object.entries(router?.query).reduce((query, [key, val]) => {
            return key !== "filter" ? `${query}&${key}=${val}` : query;
          }, "")
        : "";
    // NOTE : TICKET NUMBER [IR-1373]  & [IR-929] , if needed will enable it back with suggested brand filter
    // const url = `/catalog/contacts/${
    //   leftPrescriptionBrand !== rightPrescriptionBrand &&
    //   leftPrescriptionBrand &&
    //   rightPrescriptionBrand
    //     ? `?&filter=brand_uFilter:${leftPrescriptionBrand}%20OR%20brand_uFilter:${rightPrescriptionBrand}`
    //     : `?&filter=brand_uFilter:${
    //         leftPrescriptionBrand || rightPrescriptionBrand
    //       }`
    // }`;
    const url = "/catalog/contacts/";
    if (router?.query?.ParentOrderId) {
      router?.push(`${url}?${routerQuery}`);
    } else {
      router?.push(url);
    }
  };

  return (
    <Box className={styles.changeBrandModel}>
      <Box className={styles.modalHeader}>
        <Button onClick={onClickCross}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={styles.bodyContainer}>
        <Box>
          <div className={styles.messageContainer}>
            <span>
              We found a prescription in your files with different contact brand
            </span>
            <span className={styles.brandFont}>{` ${
              leftPrescriptionBrand !== rightPrescriptionBrand &&
              leftPrescriptionBrand &&
              rightPrescriptionBrand
                ? `${rightPrescriptionBrand}, ${leftPrescriptionBrand}`
                : leftPrescriptionBrand || rightPrescriptionBrand || ""
            }`}</span>
            <span>. Would you like to change the brand</span>
            <span className={styles.brandFont}>{` ${
              selectedLens?.productBrand && productBrand
                ? `${selectedLens?.productBrand}, ${productBrand}`
                : productBrand || ""
            } `}</span>
            <span>
              to match your prescription or add a new prescription manually.
            </span>
          </div>
        </Box>
        <Box className={styles.buttonContainer}>
          <Button className={styles.continueButton} onClick={onContinue}>
            Add new prescription
          </Button>
          <Button className={styles.changeBrandButton} onClick={onBrandChange}>
            Change my brands
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ChangeBrandConfirmationModal;
