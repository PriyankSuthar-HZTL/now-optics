import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { Box } from "@mui/material";

export const linksOCC = [
  { label: "Home", href: "/" },
  { label: "Operation Command Center", href: "/" },
];
export const linksPWO = [
  { label: "Home", href: "/" },
  { label: "Pending Web Orders", href: "/" },
];

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const OperationCommandHeader = () => {
  const [pendingWebOrders, setPendingWebOrders] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href).pathname.split("/")[2];
    if (url === "pending-web-orders") {
      setPendingWebOrders(true);
    }
  }, []);

  return (
    <div>
      <Box ml={-1.5}>
        <Breadcrumb links={pendingWebOrders ? linksPWO : linksOCC} />
      </Box>
    </div>
  );
};

export default OperationCommandHeader;
