import { HeaderConfig } from "./../../../host/src/config/headerConfig";
import axios from "axios";

const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const GetPrivacyPolicyData = (lang: string) => {
    let url = BASE_URL_REST_API + `mastersetup/tenant/privacy-policy/${lang}`;
    return axios.get(url, { headers: { ...HeaderConfig().headers }, responseType: "text", transformResponse: [(data) => data] });
};