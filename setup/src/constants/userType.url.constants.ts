export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";
export const UserTypeUrlConstants = {
  GET_USER_TYPE_GRID: BASE_URL_REST_API + "usersetup/usertype/grid",
  GET_USER_TYPE_BY_ID: BASE_URL_REST_API + "usersetup/usertype/{0}",
  USER_TYPE: BASE_URL_REST_API + "usersetup/usertype",
};