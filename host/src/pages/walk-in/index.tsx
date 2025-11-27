import dynamic from "next/dynamic";
import Head from "next/head";
import WalkInSkeleton from "@/components/skeleton_loader/walkIn/WalkInSkeleton";
import { ITenantDetails } from "@/types/tenant.types";
const WalkIn = dynamic(() => import("appointments/WalkIn"), {
  ssr: false,
  loading: () => <WalkInSkeleton />,
});

export default function AppointmentComponent({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  return (
    <>
      <Head>
        <title>{`Walk In | ${tenantDetails.name}`}</title>
        <meta name="description" content="Appointments" />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        <WalkIn />
      </div>
    </>
  );
}
