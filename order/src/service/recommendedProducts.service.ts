import axios from "axios";

export const getRecommendedProducts = (pageType: string, ids: string[]) => {
  let userId =
    document.cookie.split("unbxd.userId=").length > 1
      ? document.cookie.split("unbxd.userId=")[1].split(";")[0]
      : "uid";

  const idParams = ids.map((id) => `id=${encodeURIComponent(id)}`).join("&");
  let url = `https://recommendations.unbxd.io/v2.0/${process.env.NEXT_PUBLIC_UNBXD_API_KEY}/${process.env.NEXT_PUBLIC_UNBXD_SITE_KEY}/items?pageType=${pageType}&${idParams}&uid=${userId}`;
  return axios.get(url);
};
