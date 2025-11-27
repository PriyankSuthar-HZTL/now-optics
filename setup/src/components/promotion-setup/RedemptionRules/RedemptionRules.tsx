import React, { FC } from "react";
import styles from "./RedemptionRules.module.scss";
import { RedemptionRulesHeaderFormData } from "@/types/loyaltyClub.types";
import RedemptionRulesGridTable from "./RedemptionRulesGridTable/RedemptionRulesGridTable";

interface RedemptionRulesProps {
  formData: RedemptionRulesHeaderFormData;
  setFormData: React.Dispatch<React.SetStateAction<RedemptionRulesHeaderFormData>>;
  selectedLoyaltyClubId: number;
  historyMode?: boolean;
  version?: number;
}
const RedemptionRules: FC<RedemptionRulesProps> = ({ formData, setFormData, selectedLoyaltyClubId, historyMode, version }) => {
  return (
    <>
      <div className={styles.container}>
        <RedemptionRulesGridTable
          historyMode={historyMode}
          version={version}
          formData={formData}
          setFormData={setFormData}
          selectedLoyaltyClubId={selectedLoyaltyClubId}
        />
      </div>
    </>
  );
};

export default RedemptionRules;
