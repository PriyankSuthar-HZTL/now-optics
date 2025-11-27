import React, { Dispatch, FC, SetStateAction, useState } from "react";
import styles from "./PurchaseCondition.module.scss";
import { Box, Checkbox, FormControlLabel, Button } from "@mui/material";
import PurchaseConditionGridTable from "./PurchaseConditionGrid/PurchaseConditionGridTable";
import { PurchaseConditionHeaderFormData } from "@/types/loyaltyClub.types";
import { LABELS } from "@/constants/loyaltyClubs.constants";

interface PurchaseConditionProps {
  selectedLoyaltyClubId: number;
  formData: PurchaseConditionHeaderFormData;
  setFormData: Dispatch<SetStateAction<PurchaseConditionHeaderFormData>>;
  historyMode?: boolean;
  version?: number;
}
const PurchaseCondition: FC<PurchaseConditionProps> = ({
  formData,
  setFormData,
  selectedLoyaltyClubId,
  historyMode,
  version,
}) => {
  const [showAddEditModal, setShowAddEditModal] = useState<boolean>(false);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<number>(0);

  const handleOpenEditModal = () => {
    setEditMode(true);
    setShowAddEditModal(true);
  };

  const handleOpenAddModal = () => {
    setEditMode(false);
    setShowAddEditModal(true);
  };

  return (
    <>
      <div className={styles.container}>
        <Box className={styles.header}>
          <Box className={styles.checkBox}>
            <FormControlLabel
              className={styles.checkBoxLabel}
              label={<span className={styles.checkBoxLabelText}>{LABELS.PURCHASE_LATER}</span>}
              labelPlacement="end"
              control={
                <Checkbox
                  name="canBePurchasedAndAttachToExistingOrderGroup"
                  id="canBePurchasedAndAttachToExistingOrderGroup"
                  checked={formData.canBePurchasedAndAttachToExistingOrderGroup}
                  disabled={historyMode}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      canBePurchasedAndAttachToExistingOrderGroup: !formData.canBePurchasedAndAttachToExistingOrderGroup,
                    })
                  }
                  className={styles.checkBox}
                />
              }
            />
          </Box>
          {!historyMode && (
            <Button onClick={handleOpenAddModal} className={styles.addButton}>
              {LABELS.ADD}
            </Button>
          )}
        </Box>
        <PurchaseConditionGridTable
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          handleOpenEditModal={handleOpenEditModal}
          selectedLoyaltyClubId={selectedLoyaltyClubId}
          showAddEditModal={showAddEditModal}
          openAddEditModal={() => setShowAddEditModal(true)}
          closeAddEditModal={() => setShowAddEditModal(false)}
          editMode={editMode}
          historyMode={historyMode}
          version={version}
        />
      </div>
    </>
  );
};

export default PurchaseCondition;
