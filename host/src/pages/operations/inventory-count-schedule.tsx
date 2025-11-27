import { ITenantDetails } from "@/types/tenant.types";
import Head from "next/head";
import React from "react";

function InventoryCountSchedule({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Inventory Count Schedule | ${tenantDetails.name}`}</title>
        <meta
          name="description"
          content="We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>InventoryCountSchedule</div>
    </>
  );
}

export default InventoryCountSchedule;
