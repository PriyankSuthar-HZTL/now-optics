import React, { useEffect } from "react";
import RXILogsTable from "./RXILogsTable";
import { SnackBarProvider } from "@/context/SnackbarContext";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { RXI_Permission } from "@/constants/rxiLogs.permission";
import { useRouter } from "next/router";

const RXILogs = () => {
  const router = useRouter();
  const [isShowPage] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: RXI_Permission.RXI_GRID_PAGE,
    })
  ) as boolean[];
  useEffect(() => {
    if (!isShowPage) router.push("/404");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShowPage]);
  return <SnackBarProvider>{isShowPage && <RXILogsTable />}</SnackBarProvider>;
};

export default RXILogs;
