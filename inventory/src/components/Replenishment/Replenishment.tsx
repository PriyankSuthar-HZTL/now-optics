import { Box, Button } from "@mui/material";
import styles from "./Replenishment.module.scss";
import React, { useState, FunctionComponent, useEffect } from "react";
import dynamic from "next/dynamic";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { links } from "@/constants/replenishment.constants";
import ReplenishmentTable from "./ReplenishmentTable/ReplenishmentTable";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import HoyaConfigurationModal from "./HoyaConfigurationModal/HoyaConfigurationModal";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/inventory-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import usePermission from "@root/host/src/hooks/usePermission";
import ReplenishmentTableStore from "./ReplenishmentTableStore/ReplenishmentTableStore";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const Replenishment = () => {
  const [showHoyaConfigurationModal, setShowHoyaConfigurationModal] = useState(false);
  const cdc = typeof window !== "undefined" ? localStorage?.getItem("isCDCUser") === "1" : false;
  const [cdcView, setCdcView] = useState(cdc);
  const [hydrationLoading, setHydrationLoading] = useState(true);

  const [isInventoryReplenishmentHoyaFreqViewPermission] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permissions.INVENTORY_REPLENISHMENT.HOYA_FREQ_VIEW],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INVENTORY_REPLENISHMENT.PAGE,
    TABS: [],
  });

  useEffect(() => {
    setCdcView(localStorage?.getItem("isCDCUser") === "1");
  }, [cdc]);

  useEffect(() => {
    setHydrationLoading(false);
  }, []);

  const ReplenishmentFrequencyButton =
    isInventoryReplenishmentHoyaFreqViewPermission && cdcView ? (
      <Button className={styles.primaryButton} onClick={() => setShowHoyaConfigurationModal(true)} variant="outlined">
        Replenishment Frequency
      </Button>
    ) : (
      <></>
    );

  return (
    <>
      <Box>
        <Breadcrumb links={links} />
        <Box className={styles.wrapper}>
          <Box className={`cardSection`}>
            {!hydrationLoading &&
              (cdcView ? (
                <ReplenishmentTable ReplenishmentFrequencyButton={ReplenishmentFrequencyButton} />
              ) : (
                <ReplenishmentTableStore />
              ))}
          </Box>
        </Box>
      </Box>
      <PrimaryModal
        modalOpen={showHoyaConfigurationModal}
        setModalOpen={() => {
          setShowHoyaConfigurationModal(true);
        }}
        modalInner={
          <HoyaConfigurationModal
            handleCloseModal={() => {
              setShowHoyaConfigurationModal(false);
            }}
          />
        }
        cstmStyle={"hoyaConfigurationModal"}
      />
    </>
  );
};

export default Replenishment;
