import { ImageUrlConstants } from "../image.url.constants";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const SPECIAL_OFFERS_IMAGES = ImageUrlConstants.SPECIAL_OFFERS;

const preview = () => ({
  image: SPECIAL_OFFERS_IMAGES.SO.INSURANCE,
  url: "/special-offers/insurance-offer/",
  alt: "60% off on your second pair of glasses with your insurance",
  geoTargeted: false,
  spanish: {
    image: SPECIAL_OFFERS_IMAGES.SO_SPANISH.INSURANCE,
    alt: "60% de descuento en tu segundo par de lentes con tu seguro",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile: SPECIAL_OFFERS_IMAGES.SO_SPANISH.INSURANCE_BANNERS.MOBILE,
  image_mobile_es: SPECIAL_OFFERS_IMAGES.SO_SPANISH.INSURANCE_BANNERS.MOBILE,
  image: SPECIAL_OFFERS_IMAGES.SO.INSURANCE_BANNERS.DESKTOP,
  image_es: SPECIAL_OFFERS_IMAGES.SO_SPANISH.INSURANCE_BANNERS.DESKTOP,
  imageIsClickable: false,
  imageClickRoute: "",
  alt: "60% off your second pair with your insurance",
  content: `<h1 style="font-family:Recoleta">New Year, New Benefits!</h1><p style="font-size: 1.2rem;"><strong style="color: var(--primary-color);">60% OFF</strong> SECOND PAIR WITH INSURANCE</p><p style="max-width: 110ch; margin-inline: auto;">Your 2025 savings start here, because with a new year comes renewed insurance benefits. It’s the perfect time to double up on eyewear and Save to the Max on your New Year vibes.</p>`,
  content_es: `<h1 style="font-family:Recoleta">¡Año Nuevo, Beneficios Nuevos!</h1><p style="font-size: 1.2rem;"><strong style="color: var(--primary-color);">60% DE DESCUENTO</strong> EN TU SEGUNDO PAR CON SEGURO MÉDICO</p><p style="max-width: 110ch; margin-inline: auto;">Tus ahorros del 2025 comienzan aquí, porque con un nuevo año llegan los beneficios renovados de tu seguro médico. Es el momento perfecto para duplicar la compra de gafas y ahorrar al máximo en tu estilo del Año Nuevo.</p>`,
  disclaimer: `*Must use vision insurance to qualify for the 60% off second pair purchase. Cannot be combined with other offers. Additional services or upgrades may change price of offer. Offer valid in-store only.`,
  disclaimer_es: `*Plan de seguro visual es requerido para calificar al 60% de descuento en la compra de un segundo par. No se puede combinar con otras ofertas. Los servicios adicionales o los upgrades pueden cambiar el precio de oferta. Oferta válida solo en la tienda.`,
  cta: "Find a Store",
  cta_es: "Buscar Tienda",
  ctaRoute: "/book-eye-exam/",
  meta: {
    title: "SPECIAL_OFFERS/INSURANCE-OFFER.META.TITLE",
    description:
      "Lose the drama, not your insurance! Get a 60% off discount when using your vision insurance to pay for your glasses. Book an eye exam now!",
  },
});

export default { preview, page };
