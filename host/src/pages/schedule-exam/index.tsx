import dynamic from "next/dynamic";
import Head from "next/head";
import React, { useEffect } from "react";
import { useAppSelector } from "@/hooks/useStore";
import { useRouter } from "next/router";
import { ITenantDetails } from "@/types/tenant.types";

const ScheduleExam = dynamic(
  () => import("@/components/ScheduleExam/ScheduleExam"),
  {
    ssr: false,
    loading: () => <div style={{ minHeight: "1100px" }}></div>,
  }
);

export default function SearchStore({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  const isAgent = useAppSelector((state: any) => state?.cdcView?.data?.isAgent);
  const router = useRouter();

  useEffect(() => {
    if (router.pathname.startsWith("/schedule-exam") && isAgent) {
      router.replace("/");
    }
  }, [router, isAgent]);

  return (
    <>
      <Head>
        <title>
          {`${tenantDetails.name} Locations Near You - Book Eye Exam Online`}
        </title>
        <meta
          name="description"
          content={`Find ${tenantDetails.name} store locations near you and schedule your eye exam today! Our optometrists will provide perfect vision care and prescription.`}
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        <ScheduleExam />
      </div>
    </>
  );
}
