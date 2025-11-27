import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { Box } from "@mui/material";
import style from "./Rule.module.scss";
import { links } from "../../constants/rule.constants";
import CustomTabs from "../CustomTabs/CustomTabs";
import RuleTable from "./RuleTable/RuleTable";
import RuleTypeTable from "./RuleTypeTable/RuleTypeTable";
import { useAppSelector } from "@/hooks/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/managedCarePermission.constant";
import usePermission from "@root/host/src/hooks/usePermission";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

function Rule() {
  const [isRuleTablePermission, isRuleTypeTablePermission] =
    useAppSelector(
      (state) =>
        GetPermissionConfig({
          ...state,
          permissionName: [
            ...Permissions.RULE.PAGE,
            ...Permissions.RULE_TYPE.PAGE,
          ],
        })
    ) as boolean[];

  usePermission({
    PAGE: [...Permissions.RULE.PAGE, ...Permissions.RULE_TYPE.PAGE],
    TABS: [],
  });

  return (
    <Box className={style.ruleWrapper}>
      <Breadcrumb links={links} />
      <Box className={style.ruleContainer}>
        <CustomTabs
          tabsData={[
            {
              label: "Rule",
              content: <RuleTable />,
              permission: isRuleTablePermission,
            },
            {
              label: "Rule Type",
              content: <RuleTypeTable />,
              permission: isRuleTypeTablePermission,
            },
          ]}
        />
      </Box>
    </Box>
  );
}

export default Rule;
