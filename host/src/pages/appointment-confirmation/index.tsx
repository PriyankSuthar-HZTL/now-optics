import type { GetServerSideProps } from "next";
import { AppointmentConfirmation } from "@/components/static/appointment-confirmation";
import Head from "next/head";
import { AppointmentConfirmationData } from "@/types/appointmentConfirmation.types";
import {
  APPOINTMENT_CONFIRMATION_COOKIE_DATA,
  APPOINTMENT_CONFIRMATION_COOKIE_FLOW,
} from "@/constants/book-eye-exam-flow.constants";
import React from "react";
import { useTranslation } from "react-i18next";
import { getTenantDetails } from "@/utils/tenant.utils";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const data: string | undefined =
      context.req.cookies[APPOINTMENT_CONFIRMATION_COOKIE_DATA];

    const userComesFromStraightRedirection: string | undefined =
      context.req.cookies[
        APPOINTMENT_CONFIRMATION_COOKIE_FLOW.STRAIGHT_REDIRECTION
      ];

    const userComesFromIntakeFormRedirection: string | undefined =
      context.req.cookies[
        APPOINTMENT_CONFIRMATION_COOKIE_FLOW.INTAKE_FORM_REDIRECTION
      ];

    const userComesFromBEEFlow =
      userComesFromStraightRedirection !== undefined ||
      userComesFromIntakeFormRedirection !== undefined;

    // In case any workflow cookie does not exist, means that workflow is not being used
    // Therefore, user should not enter this page
    if (!userComesFromBEEFlow || !data)
      return {
        redirect: {
          permanent: false,
          destination: "/",
        },
      };

    const dataJSON: AppointmentConfirmationData = JSON.parse(data);

    return { props: { data: dataJSON } };
  } else {
    return { props: {} };
  }
};

export default function AppointmentConfirmationPage({
  data,
}: {
  data: AppointmentConfirmationData;
}): React.JSX.Element {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t("APPOINTMENT_CONFIRMATION.META.TITLE")}</title>
        <meta
          name="description"
          content={t("APPOINTMENT_CONFIRMATION.META.DESCRIPTION")}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <AppointmentConfirmation {...{ data }} />
      </main>
    </>
  );
}
