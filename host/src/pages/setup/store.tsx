import dynamic from "next/dynamic";
import Head from "next/head";
import StoreSetupSkeleton from "@/components/skeleton_loader/setup/setupSkeleton";
import { FC } from "react";
import { ITenantDetails } from "@/types/tenant.types";

const StoreSetupComponent = dynamic(() => import("setup/Store"), {
  ssr: false,
  loading: () => <StoreSetupSkeleton tabsCount={5} />,
}) as FC<{ env: { [key: string]: string | undefined } | null }>;

export default function Setup({
  env,
  tenantDetails,
}: {
  env: { [key: string]: string | undefined } | null;
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Store Setup | ${tenantDetails.name}`}</title>
        <meta name="description" content="Store Setup" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <StoreSetupComponent env={env} />
      </main>
    </>
  );
}
