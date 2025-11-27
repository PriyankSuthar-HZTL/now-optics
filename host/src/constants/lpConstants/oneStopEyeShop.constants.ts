import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    `transform/f6161db8-2fed-4b61-b47d-32affe45e646/2133_Q4_OneStopEyeShop_LP_Hero_M`,
  image_mobile_es:
    BASE_IMAGE_URL +
    `transform/f6161db8-2fed-4b61-b47d-32affe45e646/2133_Q4_OneStopEyeShop_LP_Hero_M`,
  image:
    BASE_IMAGE_URL +
    `transform/7271fb75-54c1-4392-9566-cf68a7bfc8c6/2133_Q4_OneStopEyeShop_LP_Hero_D`,
  image_es:
    BASE_IMAGE_URL +
    `transform/7271fb75-54c1-4392-9566-cf68a7bfc8c6/2133_Q4_OneStopEyeShop_LP_Hero_D`,
  alt: "Everything You Need All In-Sight",
  imageIsClickable: false,
  imageClickRoute: "",
  content: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">Everything You Need All In-Sight</h1><p style="text-align: left;">Tired of hopping around town for an eye doctor, then shopping for glasses elsewhere, and waiting for weeks? Our knowledgeable Eye Care Specialists are here to help you find the perfect eyewear for your sense of fashion and lifestyle.</p>
  <style>
    .feature-list-lp-content {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.75rem;
      padding: 1rem 0;
      padding-bottom: 2rem;
      margin: auto;
    }
    @media (min-width: 600px) {
      .feature-list-lp-content {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 900px) {
      .feature-list-lp-content {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .feature-list-lp-content p {
      margin: 0 !important;
      text-align: left !important;
    }
  </style>
  <div class="feature-list-lp-content">
    <p>- Choose from over 1,000 stylish frames</p>
    <p>- Bring your own frame, we can update your lenses</p>
    <p>- Same-day single-vision glasses</p>
    <p>- Walk-in eye exams</p>
    <p>- Free eye exams* with any glasses purchase</p>
    <p>- Discounts and rebates on top contact lens brands</p>
    <p>- Always on sale, options for every budget</p>
    <p>- We accept CareCredit, FSA & HSA</p>
    <p>- Special pricing for Medicaid</p>
    <p>- Buy Now, Pay Later options</p>
    <p>- Friendly eye care specialists</p>
    <p>- Free frame warranty</p>
    <p>- Free fittings & adjustments</p>
    <p>- 100% satisfaction guaranteed</p>
  </div>
  ###CTA###
  <picture><source media="(min-width: 768px)" srcset="${BASE_IMAGE_URL}transform/53dbb71f-3cde-4945-ac4e-8192266db2ac/2133_Q4_OneStopEyeShop_LP_Illustrations_D" /><img style="width: calc(100% + 40px);margin-top:3rem;margin-left: -20px;margin-right: -20px;" alt="" src="${BASE_IMAGE_URL}transform/9eda254d-1be7-4ffe-9813-3dd4129615d7/2133_Q4_OneStopEyeShop_LP_Illustrations_M"/></picture>`,
  content_es: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">Todo lo Que Necesitas A la Vista</h1><p style="text-align: left;">¿Cansado de ir de un oftalmólogo a otro, para después tener que comprar las gafas en otro lugar y esperar semanas? Nuestros especialistas de cuidado de la vista están aquí para ayudarle a encontrar las gafas perfectas para su estilo y su forma de vida.</p>
  <style>
    .feature-list-lp-content {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.75rem;
      padding: 1rem 0;
      padding-bottom: 2rem;
      margin: auto;
    }
    @media (min-width: 600px) {
      .feature-list-lp-content {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 900px) {
      .feature-list-lp-content {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .feature-list-lp-content p {
      margin: 0 !important;
      text-align: left !important;
    }
  </style>
  <div class="feature-list-lp-content">
    <p>- Elije entre más de 1,000 marcos</p>
    <p>- Trae tus propios marcos y te actualizamos los lentes</p>
    <p>- Gafas monofocales el mismo día</p>
    <p>- Exámenes de la vista sin cita previa</p>
    <p>- Exámenes de la vista* gratis con la compra de cualquier par de gafas</p>
    <p>- Descuentos y rebajas en las mejores marcas de lentes de contacto</p>
    <p>- Siempre tenemos ofertas con opciones para cada presupuesto</p>
    <p>- Aceptamos CareCredit, FSA y HSA</p>
    <p>- Precios especiales para Medicaid</p>
    <p>- Opciones Compra Ahora, Paga Después</p>
    <p>- Especialistas de Cuidado de la Vista con cortesía</p>
    <p>- Garantía gratis en los marcos</p>
    <p>- Ajustes y adaptaciones gratis</p>
    <p>- Satisfacción 100% garantizada</p>
  </div>
  ###CTA###
  <picture><source media="(min-width: 768px)" srcset="${BASE_IMAGE_URL}transform/53dbb71f-3cde-4945-ac4e-8192266db2ac/2133_Q4_OneStopEyeShop_LP_Illustrations_D" /><img style="width: calc(100% + 40px);margin-top:3rem;margin-left: -20px;margin-right: -20px;" alt="" src="${BASE_IMAGE_URL}transform/9eda254d-1be7-4ffe-9813-3dd4129615d7/2133_Q4_OneStopEyeShop_LP_Illustrations_M"/></picture>`,
  disclaimer: `*Same-day service is only available for single-vision eyeglasses, certain prescription or product exclusions may apply. Customer will be charged for the cost of the eye exam and will receive a credit applied to customer’s retail purchase (up to the total purchase price) for the value of the eye exam. Eye exams are provided by independent doctors of optometry or ophthalmology. ${
    getTenantDetails().name
  }® does not perform eye exams. Offer valid in-store only.`,
  disclaimer_es: `*El servicio para el mismo día sólo está disponible para gafas monofocales; es posible que se apliquen ciertas exclusiones de prescripciones o productos. Los pedidos estarán disponibles para el servicio el mismo día si se realizan antes de las 5 p.m. hora del este, de lunes a sábado. Los exámenes de la vista son provistos por médicos independientes de optometría u oftalmología. Oferta válida solo en la tienda.`,
  cta: "Find a Store",
  cta_es: "Buscar Tienda",
  ctaRoute: "/schedule-exam/",
  meta: {
    title: "LANDING_PAGE/ONE-STOP-EYE-SHOP.META.TITLE",
    description: "LANDING_PAGE/ONE-STOP-EYE-SHOP.META.DESCRIPTION",
  },
  backgroundColor: "#ffffff",
  showHRBeforeDesclaimer: false,
});

export default { page };
