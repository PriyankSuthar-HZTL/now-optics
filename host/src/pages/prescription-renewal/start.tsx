import React from "react";
import Head from "next/head";
import MainStart from "@/components/static/prescription-renewal/mainStart/MainStart";
import { ITenantDetails } from "@/types/tenant.types";

const StartPage = ({ tenantDetails }: { tenantDetails: ITenantDetails }) => {
  return (
    <>
      <Head>
        <title>Prescription Renewal </title>
        <meta name="description" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <MainStart tenantDetails={tenantDetails} />
      </main>
    </>
  );
};

export default StartPage;

export const getServerSideProps = async () => {
  const rxRenewal = true;
  return {
    props: { rxRenewal },
  };
};
