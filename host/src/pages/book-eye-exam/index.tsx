import BookEyeExamSkeleton from "@/components/skeleton_loader/bookEyeExam/BookEyeExamSkeleton";
import { BRAND, USER_TYPE } from "@/constants/common.constants";
import { getDetails } from "@/utils/getSessionData";
import { getSessionDetails } from "@/utils/session.utils";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { FunctionComponent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ITenantDetails } from "@/types/tenant.types";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";

const BookEyeComponent = dynamic(() => import("home/BookEyeExam"), {
  ssr: false,
  loading: () => <BookEyeExamSkeleton />,
}) as FunctionComponent<{ userType: any; brand: string }>;

export default function Patient({
  tenantDetails,
}: {
  tenantDetails: ITenantDetails;
}) {
  const router = useRouter();
  const { t } = useTranslation();
  const [userType, setUserType] = useState(USER_TYPE.ANONYMOUS);

  useEffect(() => {
    getDetails().then((user) => {
      setUserType(
        user?.authData?.userType
          ? user?.authData?.userType
          : USER_TYPE.ANONYMOUS
      );
    });
  }, [typeof window !== "undefined" && getSessionDetails()]);

  useEffect(() => {
    if (userType === USER_TYPE.ASSOCIATE) {
      router.push("/");
    }
  }, [userType]);

  const links = [
    { label: "Home", href: "/" },
    { label: "Book Eye Exam", href: "/" },
  ];

  return (
    <>
      <Head>
        <title>{t(`PAGE_TITLE.BOOK_EYE_EXAM`)}</title>
        <meta
          name="description"
          content={`Book a comprehensive eye exam near you, including a dry eye exam at no extra cost. ${tenantDetails.name} provides quality eye care for your vision and overall eye health.`}
        />
        <meta name="keywords" content="" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {userType !== USER_TYPE.ASSOCIATE && (
        <div>
          <Breadcrumb links={links} />
          <BookEyeComponent
            userType={userType || USER_TYPE.ANONYMOUS}
            brand={BRAND.SO}
          />
        </div>
      )}
    </>
  );
}
