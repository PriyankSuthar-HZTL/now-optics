import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/To_AVIF/97acf78b-e60a-41b6-ae84-3c722762bbc1/1963_Insurance2025_OT_ENG",
  url: "/special-offers/insurance-offer/",
  alt: "Coverage for Your Budget. 60% Off Your Second Pair with insurance.",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/To_AVIF/2b74c27b-3a87-404b-9b52-624a2f77ddc6/1963_Insurance2025_OT_SPA",
    alt: "Cobertura para tu Presupuesto. 60% de Descuento en tu 2do Par Con seguro de la vista.",
  },
});

const images = `<style>p.image-grid-insurance-offer{display: grid;grid-template-columns: repeat(4, 1fr);max-width: 110ch;margin: 3rem auto !important;justify-content: center;justify-items: center;align-items: center;}p.image-grid-insurance-offer img {width: auto;height: 50px;padding: 10px;}@media (max-width: 600px) {p.image-grid-insurance-offer {grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));margin: 2rem auto !important;}p.image-grid-insurance-offer img {height: 40px;padding: 7.5px;}}@media (max-width: 460px) {p.image-grid-insurance-offer {grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));margin: 2rem auto !important;}p.image-grid-insurance-offer img {height: 30px;padding: 5px;}}</style><p class="image-grid-insurance-offer"><img src="${BASE_IMAGE_URL}transform/To_AVIF/0b251fd8-6184-41ee-9f00-ca490e2ed15c/WEB_SO_HomePage_INSURANCE-08" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/94097bdf-b62b-4d89-885b-7b1f0a307e80/WEB_SO_HomePage_INSURANCE-02" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/3e25cd6f-881c-428d-afe4-b964aacde54c/WEB_SO_HomePage_INSURANCE-03" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/5e85d536-47bc-425a-aaa2-132158dd4df0/WEB_SO_HomePage_INSURANCE-01" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/9a9d1dc5-9aae-40db-917c-435f4c80c11d/WEB_SO_HomePage_INSURANCE-05" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/ce9c64a2-1857-462b-8191-4cd9d7f495ba/WEB_SO_HomePage_INSURANCE-04" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/0953e1bd-5024-41b6-9e89-a0c8d859da18/WEB_SO_HomePage_INSURANCE-06" alt="" width="400" height="300" loading="lazy"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/b5f51058-c59d-4be7-9a82-e169ead90d97/WEB_SO_HomePage_INSURANCE-07" alt="" width="400" height="300" loading="lazy"/></p>`;

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    "transform/To_AVIF/b8845875-f9ea-4360-b755-77c3f7a63448/1963_Insurance2025_LP_M_ENG",
  image_mobile_es:
    BASE_IMAGE_URL +
    "transform/To_AVIF/c9aebfc7-0304-40f9-9595-5dbf939da7b2/1963_Insurance2025_LP_M_SPA",
  image:
    BASE_IMAGE_URL +
    "transform/To_AVIF/6b03e1d9-5d0e-4956-a180-9b5d713527eb/1963_Insurance2025_LP_D_ENG",
  image_es:
    BASE_IMAGE_URL +
    "transform/To_AVIF/00230bce-f0b3-4da1-868a-4f977db4b521/1963_Insurance2025_LP_D_SPA",
  imageIsClickable: false,
  imageClickRoute: "",
  alt: "Coverage for Your Budget. 60% Off Your Second Pair with insurance.",
  content: `<h1 style="font-family:Recoleta">Getting the Most Out of Your Insurance Benefits</h1><p style="max-width: 110ch; margin-inline: auto;">From eye exam coverage to discounts on glasses and contact lenses. Put your insurance to work. Start saving while shopping for glasses and contacts at ${
    getTenantDetails().name
  } by saving 60% Off your Second Pair with Insurance.</p><p style="font-size: 1.3rem; color: var(--primary-color); font-family:Recoleta">Use Your Vision Plan</p>${images}<p><strong>And more.</strong></p><p style="max-width: 110ch; margin-inline: auto;">We also accept FSA/HSA and have special discounts for Medicaid and Military Families.</p><p style="max-width: 110ch; margin-inline: auto;"><strong>Save an average of $100 on eyeglasses</strong>—based on add-ons purchased—and 20% off on contact lenses.</p>`,
  content_es: `<h1 style="font-family:Recoleta">Aprovecha los Beneficios de tu Seguro de la Vista al Máximo</h1><p style="max-width: 110ch; margin-inline: auto;">Desde cobertura para un examen de la vista hasta descuentos en gafas y lentes de contacto. Empieza a ahorrar mientras compras gafas y lentes de contacto en ${
    getTenantDetails().name
  } con un 60% de Descuento en tu Segundo Par de Gafas con Seguro de la Vista.</p><p style="font-size: 1.3rem; color: var(--primary-color); font-family:Recoleta">Utiliza tu Plan de la Vista</p><p>${images}<strong>Y más.</strong></p><p style="max-width: 110ch; margin-inline: auto;">También aceptamos FSA/HSA y tenemos descuentos especiales para Medicaid y familias militares.</p><p style="max-width: 110ch; margin-inline: auto;"><strong>Ahorra un promedio de $100 en anteojos,</strong> basado en upgrades de lentes, y 20% de descuento en lentes de contacto.</p>`,
  disclaimer: `<p style="max-width: 171ch; margin-inline: auto;"><strong>60% Off Your Second Pair:</strong> *Must use vision insurance to qualify for the 60% off second pair purchase. Cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change price of offer. Offer valid in-store only. <strong>20% Off Annual Supply of Contact Lenses:</strong> *Get 20% off your total contact lens purchase. 20% Discount is for new customers only and cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change the price of the offer. Discount valid for new customers *Valid online and in-store. Terms and conditions subject to change. Offer not valid in Arkansas.</p>`,
  disclaimer_es: `<p style="max-width: 171ch; margin-inline: auto;"><strong>60% de Descuento en tu 2do Par:</strong> *Plan de seguro visual es requerido para calificar al 60% de descuento en la compra de un segundo par. No se puede combinar con otras ofertas, planes de ahorros o seguros médicos. Los servicios adicionales o los upgrades pueden cambiar el precio de oferta. Oferta válida solo en la tienda. <strong>20% de Descuento en un Suministro Anual de Lentes de Contacto:</strong> *Obtén un 20% de descuento para el total de tu compra de lentes de contacto. El 20% de descuento es sólo para nuevos clientes y no se puede combinar con otras ofertas, planes de descuentos o seguros médicos. Los servicios o los upgrades pueden cambiar el precio de la oferta. Descuento válido para nuevos clientes. *Válido en línea y en la tienda. Términos y condiciones sujetos a cambios. La oferta no válida en Arkansas.</p>`,
  cta: "Find a Store",
  cta_es: "Buscar Tienda",
  ctaRoute: "/book-eye-exam/",
  meta: {
    title: "SPECIAL_OFFERS/INSURANCE-OFFER.META.TITLE",
    description: "SPECIAL_OFFERS/INSURANCE-OFFER.META.DESCRIPTION",
  },
});

export default { preview, page };
