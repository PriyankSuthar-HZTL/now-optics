import CommonTabsTablePageSkeleton from "@/components/skeleton_loader/CommonTablePageSkeleton/CommonTabsTablePageSkeleton";
import { ITenantDetails } from "@/types/tenant.types";
import dynamic from "next/dynamic";
import Head from "next/head";
import React from "react";

const RemoteOperationCommandComponent = dynamic(
  () => import("operationCommand/Home"),
  {
    ssr: false,
    loading: () => (
      <CommonTabsTablePageSkeleton
        rows={5}
        columns={10}
        headSkeletonHeight={20}
        bodySkeletonHieght={30}
      />
    ),
  }
);

const PendingWebOrder = dynamic(() => import("order/PendingWebOrder"), {
  ssr: false,
  loading: () => (
    <CommonTabsTablePageSkeleton
      rows={5}
      columns={10}
      headSkeletonHeight={20}
      bodySkeletonHieght={30}
    />
  ),
});

function PendingWebOrders({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Pending Web Orders | ${tenantDetails.name}`}</title>
        <meta
          name="description"
          content="We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <PendingWebOrder />
    </>
  );
}

export default PendingWebOrders;
