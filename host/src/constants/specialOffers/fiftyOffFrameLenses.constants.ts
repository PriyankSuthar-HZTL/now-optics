import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/To_AVIF/e2f88499-d039-4c63-b9a7-5100e0ed63cb/2059_Mockup_50-Off-Frames-Lenses_OT_ENG",
  url: "/special-offers/50-off-frames-lenses/",
  alt: "50% Off ALL Frames & Lenses",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/To_AVIF/77d5a6de-0eb0-4e77-b9dd-79cb1f9a2bc5/2059_Mockup_50-Off-Frames-Lenses_OT_SPA",
    alt: "50% de Descuento en Todos los Marcos y Lentes",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    `transform/To_AVIF/80c93939-4770-4566-8a3c-819aaa1a823d/2059_Mockup_50-Off-Frames-Lenses_LP_M_ENG`,
  image_mobile_es:
    BASE_IMAGE_URL +
    `transform/To_AVIF/df0856ad-8fa9-45e2-9e4b-2ed93fc89473/2059_Mockup_50-Off-Frames-Lenses_LP_M_SPA`,
  image:
    BASE_IMAGE_URL +
    `transform/To_AVIF/3b75a023-ab25-41a9-9b5c-5584154e3a96/2059_Mockup_50-Off-Frames-Lenses_LP_D_ENG`,
  image_es:
    BASE_IMAGE_URL +
    `transform/To_AVIF/330d2c0c-a16f-40c4-870e-8a020c8eaa7d/2059_Mockup_50-Off-Frames-Lenses_LP_D_SPA`,
  alt: "50% Off ALL Frames & Lenses*",
  imageIsClickable: false,
  imageClickRoute: "",
  content: `<div style="display:flex; flex-direction:column; align-items:center; margin:10px"><h1 style="font: 600 clamp(30px, 2.5vw, 32px) 'Recoleta'; color: #54565A;">Full View for Half the Cost</h1><p style="font-size: 16px; line-height: 25px; color: #54565A">Get the look you love for less with ${
    getTenantDetails().name
  }'s <strong>50% off all frames and lenses offer.</strong></p><ul style="text-align:left"><li><p style="font-size: 16px; line-height: 25px; color: #54565A; margin:0px"><strong>All Frames:</strong> Choose from Designer, Kid’s styles, and everyday favorites.</p></li><li><p style="font-size: 16px; line-height: 25px; color: #54565A; margin:0px"><strong>All Lenses Included:</strong> Single-Vision, Bi-focals, Progressives, Polycarbonate, and High-Index.</p></li></ul><p style="font-size: 16px; line-height: 25px; color: #54565A">Yes, it’s really 50% off everything you need for your ideal pair of glasses.</p><p style="font-size: 16px; line-height: 25px; color: #54565A; margin-top:0px">Shopping is simple! Browse online or visit us in-store. Just pick your favorite frame, select your lenses, and see the savings column pop up for you. Your perfect pair is now more affordable than ever.</p><p style="font-size: 20px; font-weight: 700; line-height: 25px; color: #54565A; margin-top:0px">Upgrade your style and vision today.</p></div>`,
  content_es: `<div style="display:flex; flex-direction:column; align-items:center; margin:10px"><h1 style="font: 600 clamp(30px, 2.5vw, 32px) 'Recoleta'; color: #54565A;">Visión Total a Mitad de Precio</h1><p style="font-size: 16px; line-height: 25px; color: #54565A">Consigue el look que quieras por menos con la oferta del <strong>50% de descuento en todos los marcos y lentes de ${
    getTenantDetails().name
  }.</strong></p><ul style="text-align:left"><li><p style="font-size: 16px; line-height: 25px; color: #54565A; margin:0px"><strong>Todos los marcos:</strong> Elige entre las de diseño, las infantiles y las favoritas de todos los días.</p></li><li><p style="font-size: 16px; line-height: 25px; color: #54565A; margin:0px"><strong>Todos los lentes incluidos:</strong> Monofocales, bifocales, progresivos, de policarbonato y de alto índice.</p></li></ul><p style="font-size: 16px; line-height: 25px; color: #54565A">Sí, es realmente un 50% de descuento en todo lo que necesitas para tus gafas ideales.</p><p style="font-size: 16px; line-height: 25px; color: #54565A; margin-top:0px">Comprar es muy sencillo. Navega en línea o visítanos en la tienda. Solo tienes que elegir tu marco favorito, seleccionar tus lentes y ver cómo los ahorros aparecen en una columna. Tu par ideal es ahora más económico que nunca.</p><p style="font-size: 20px; font-weight: 700; line-height: 25px; color: #54565A; margin-top:0px">Mejora tu estilo y tu visión hoy mismo.</p></div>`,
  disclaimer: `*Get 50% off the regular price of any frame, lens and anti-glare coating purchase. Excludes contact lenses, the cost of lens add-on options and the cost of the eye exam. Cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change the price of the offer.`,
  disclaimer_es: `*50% de descuento por la compra de cualquier marco, lente y recubrimiento antirreflejo a su precio regular. No incluye lentes de contacto, el costo de las opciones adicionales para lentes o el costo del examen de la vista. No se puede combinar con otras ofertas, planes de ahorros, o seguros de la vista. Los servicios adicionales o los upgrades pueden cambiar el precio de la oferta.`,
  cta: "Shop Now",
  cta_es: "Compra Ahora",
  ctaRoute: "/catalog/all-frames/",
  meta: {
    title: "50% Off ALL Frames & Lenses*",
    description: "Get 50% off all frames and lenses",
  },
});

export default { preview, page };
