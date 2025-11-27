import dynamic from "next/dynamic";
import Head from "next/head";
import SetupSkeleton from "@/components/skeleton_loader/setup/setupSkeleton";
import { ITenantDetails } from "@/types/tenant.types";

const Import = dynamic(() => import("setup/Import"), {
  ssr: false,
  loading: () => <SetupSkeleton tabsCount={0} />,
});

export default function UserSetup({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Import | ${tenantDetails.name}`}</title>
        <meta
          name="description"
          content="We provide User Setup and Permission list and operations(add new)!"
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        <Import />
      </div>
    </>
  );
}
