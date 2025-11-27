import Blog from "@/components/static/blogs/blog";
import { BLOGS_PAGES, IBlog_Page } from "@/constants/blogConstants";
import { getTenantDetails } from "@/utils/tenant.utils";
import { GetServerSideProps } from "next";
import Head from "next/head";

interface Props {
  pageData: IBlog_Page;
}

const BlogDetail = ({ pageData }: Props) => {
  if (pageData) {
    return (
      <>
        <Head>
          <title>{pageData.meta.title}</title>
          <meta name="description" content={pageData.meta.description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <main>
          <Blog data={pageData} />
        </main>
      </>
    );
  } else {
    return null;
  }
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const tenantDetails = getTenantDetails(context.res);

  // NOTE: Here, checking if tenantDetatis is fetched or not in _app.tsx file. If not fetched that means page will not be rendered and hence page props and data fetching not required.
  if (Object.keys(tenantDetails).length) {
    const slug = (context?.params?.slug as string) || "";
    const response: IBlog_Page | undefined = BLOGS_PAGES()[slug];

    if (!response) return { notFound: true };

    return { props: { pageData: response } };
  } else {
    return { props: {} };
  }
};

export default BlogDetail;
