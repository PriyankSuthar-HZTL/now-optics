import { GetPrivacyPolicyData } from "@/service/privacyPolicy.service";
import React from "react";
import { useTranslation } from "react-i18next";

const PrivacyPolicy = (props: { data: string }) => {
  const { i18n } = useTranslation();
  const [lang, setLang] = React.useState(i18n.language);
  const [pageData, setPageData] = React.useState(props.data);

  React.useEffect(() => {
    if (!i18n.language || i18n.language == lang) return;
    const fetchData = async () => {
      const response = await GetPrivacyPolicyData(i18n.language == 'de' ? "es-ES" : "en-US");
      setPageData(response.data);
    };
    fetchData();
    setLang(i18n.language);
  }, [i18n.language]);

  return (
    <div dangerouslySetInnerHTML={{ __html: pageData }} />
  );
};

export default PrivacyPolicy;
