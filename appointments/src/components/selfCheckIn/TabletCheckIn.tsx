import { SnackBarProvider } from "@/context/SnackbarContext";
import style from "./TabletCheckIn.module.scss";
import { Box } from "@mui/material";
import React, { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import TabletCheckTable from "./TabletCheckInTable";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

export const links = [
  { label: "Home", href: "/" },
  { label: "SelfCheckIn", href: "/self-checkin" },
];

function TabletCheckIn() {
  const loading = useAxiosLoader();
  return (
    <SnackBarProvider>
      <Breadcrumb links={links} />
      <Box className={style.tabletCheckinContainer}>
        <div className={`cardSection ${style.tabletCheckTableSection}`}>
          <BackdropLoader openLoader={loading} />
          <TabletCheckTable />
        </div>
      </Box>
    </SnackBarProvider>
  );
}

export default TabletCheckIn;
