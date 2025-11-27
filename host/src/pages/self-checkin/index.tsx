import dynamic from "next/dynamic";
import Head from "next/head";
import CommonTabsTablePageSkeleton from "@/components/skeleton_loader/CommonTablePageSkeleton/CommonTabsTablePageSkeleton";
import { ITenantDetails } from "@/types/tenant.types";
const SelfCheckIn = dynamic(() => import("appointments/SelfCheckIn"), {
  ssr: false,
  loading: () => (
    <CommonTabsTablePageSkeleton
      rows={10}
      columns={6}
      headSkeletonHeight={20}
      bodySkeletonHieght={40}
    />
  ),
});

export default function AppointmentComponent({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Self Check In | ${tenantDetails.name}`}</title>
        <meta name="description" content="Appointments" />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        <SelfCheckIn />
      </div>
    </>
  );
}
