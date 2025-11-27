/**
 * Catalog Page Interface
 * Defines the structure for catalog page metadata and properties.  
 * @interface ICatalogPage
 * @property {Object} meta - Metadata for the catalog page.
 * @property {string} meta.title - Meta title of the catalog page.
 * @property {string} meta.description - Meta description of the catalog page.
 * @property {string} isFrame - Indicates whether the page includes frames. Based on this property, the FittingBox (VTO) feature will be enabled and the Facets API call will be handled accordingly..
 * @property {string} query - The query string is used for facets API call.
 */
export interface ICatalogPage {
    meta: {
        title: string;
        description: string;
    };
    isFrame: string;
    query: string;
    banner?: {
        desktopImage: string;
        mobileImage: string;
        title: string;
        description: string;
    }
}