import React, { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import { Box } from "@mui/material";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import style from "./UserRole.module.scss";
import AllUserRolesTable from "../AllUserRolesTable/AllUserRolesTable";
import { UserSetupConstants } from "@/constants/userRole.contants";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
type Prop = { tabMode?: boolean };
function UserRoleTabPannel({ tabMode }: Prop) {
  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <Box className={style.userSetupMainContainer}>
        <Box className={style.userSetupContainerWrapper}>
          {!tabMode && (
            <>
              <Breadcrumb
                links={[
                  { label: "Home", href: "" },
                  { label: "User and Permission", href: "" },
                ]}
                data-testid="breadcrumb"
              />
              <div className={style.userSetupHeadingSection}>
                <span className={style.headingText} data-testid="heading-text">
                  {UserSetupConstants.USER_SETUP_AND_PERMISSION}
                </span>
              </div>
            </>
          )}
          <div className={style.userSetupTableSection}>
            <BackdropLoader openLoader={loading} />
            <AllUserRolesTable data-testid="user-roles-table" />
          </div>
        </Box>
      </Box>
    </SnackBarProvider>
  );
}

export default UserRoleTabPannel;
