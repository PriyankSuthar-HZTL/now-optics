// NOTE: These are initialized in _app for both server side and client side.
// Then these are accesed throught the application from tenant.utils.ts file.
export let TENANT_DETAILS: any = {};
export const SET_TENANT_DETAILS = (v: any) => {
  TENANT_DETAILS = v;
};
