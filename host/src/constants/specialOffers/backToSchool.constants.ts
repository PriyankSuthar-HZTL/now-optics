import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/To_AVIF/b200c2d6-e7b3-4775-adab-09fe95a1d2c9/2069_BTS25_OT_ENG",
  url: "/special-offers/back-to-school/",
  alt: "Back-To-School Mega Bundle",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/To_AVIF/10e728d4-9bf8-4ea7-9ce6-645e7a62d2a9/2069_BTS25_OT_SPA",
    alt: "Mega Oferta de Regreso a Clases",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    `transform/To_AVIF/1a08e4c8-5365-4e9d-bcf3-27e5b014980f/2069_BTS25_LP-HB_M_ENG`,
  image_mobile_es:
    BASE_IMAGE_URL +
    `transform/To_AVIF/b30d0e42-a3a5-41c6-92d1-41a33c271bcb/2069_BTS25_LP-HB_M_SPA`,
  image:
    BASE_IMAGE_URL +
    `transform/To_AVIF/7b9ef369-d0bd-466e-ba10-2741fa4d3230/2069_BTS25_LP-HB_D_ENG`,
  image_es:
    BASE_IMAGE_URL +
    `transform/To_AVIF/f1c1354a-89b6-4e95-b5f0-c8e4ccd495b6/2069_BTS25_LP-HB_D_SPA`,
  alt: "Back-To-School Mega Bundle",
  imageIsClickable: false,
  imageClickRoute: "",
  content: `<h1 style="font: 600 clamp(30px, 2.5vw, 32px) 'Recoleta'; color: #54565A;">Back-To-School Mega Bundle</h1><p style="font-size: 16px; line-height: 25px; color: #54565A">Don’t let blurry vision dampen their rizz, because we’re a GO for Back-to-School season.</p><p style="font-size: 16px; line-height: 25px; color: #54565A">Prep them with glasses to match their semester goals and style. Level up their eye game in any <a href="/catalog/kids-eyeglasses/" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">color and shape</a>, with vision quality proven to boost coordination and focus—that’s good news for report cards.</p><p style="font-size: 16px; line-height: 25px; color: #54565A">Book their eye exam today and get Two Pairs for $79 + Free Eye Exam* + Free Lens Upgrades, all Same-Day.</p><p style="font-size: 20px; font-weight: 700; line-height: 25px; color: #54565A">Hurry, offer valid In-store only for a limited-time!</p><br/><p style="font-size: 20px; font-weight: 400; line-height: 25px; color: #54565A; text-transform: uppercase">Additional Offers</p><br/><div style="margin-bottom:4rem;display:flex;justify-content:center;flex-wrap:wrap;align-items:center;gap:1rem"><img src="${BASE_IMAGE_URL}transform/To_AVIF/cdf7145f-d924-4be9-b124-51bca5c5318f/2069_BTS25_LP-Img1_ENG" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/a04032d7-ae10-42b2-a690-1c99d6a44a5a/2069_BTS25_LP-Img2_ENG" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/ab354bcc-aae5-400c-8f0a-9119d5fb3675/2069_BTS25_LP-Img3_ENG" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/></div>`,
  content_es: `<h1 style="font: 600 clamp(30px, 2.5vw, 32px) 'Recoleta'; color: #54565A;">Mega Oferta de Regreso a Clases</h1><p style="font-size: 16px; line-height: 25px; color: #54565A">¡No dejes que la visión borrosa les afecte su crecimiento ahora que llegó la temporada de Regreso a Clases!</p><p style="font-size: 16px; line-height: 25px; color: #54565A">Prepáralos para objetivos del semestre con gafas compatibles a su estilo. Eleva la calidad de su vista con marcos en cualquier <a href="/catalog/kids-eyeglasses/" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">color y forma</a>, ya que la visión clara mejora la coordinación y la concentración de los niños, una buena noticia para las notas escolares.</p><p style="font-size: 16px; line-height: 25px; color: #54565A">Hazle cita para un examen de la vista hoy y llévate Dos Pares por $79 + Examen de la Vista* Gratis + Upgrades de Lentes Gratis, todo el Mismo Día.</p><p style="font-size: 20px; font-weight: 700; line-height: 25px; color: #54565A">¡Apresúrate, esta oferta es válida solo en las tiendas y por tiempo limitado!</p><br/><p style="font-size: 20px; font-weight: 400; line-height: 25px; color: #54565A; text-transform: uppercase">Ofertas Adicionales</p><br/><div style="margin-bottom:4rem;display:flex;justify-content:center;flex-wrap:wrap;align-items:center;gap:1rem"><img src="${BASE_IMAGE_URL}transform/To_AVIF/ee376de0-1413-4993-962f-210b24ff8682/2069_BTS25_LP-Img1_SPA" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/c8b2a6e6-7279-4f90-ada5-78275ea9bc27/2069_BTS25_LP-Img2_SPA" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/><img src="${BASE_IMAGE_URL}transform/To_AVIF/7ddb368a-e11b-4c7a-a7f4-9261cd99678e/2069_BTS25_LP-Img3_SPA" width=400 height=400 style="width:320px; max-width:100%; height:auto;"/></div>`,
  disclaimer: `<strong>Two Pairs for $79 + Free Eye Exam* + Same-Day Service + 50% Off TruBlue (Blue Light Filter):</strong> *Valid on blue tag frames with single-vision plastic lenses. Kids 18 years and younger receive a free polycarbonate lens upgrade and UV protection and 50% off TruBlue. Cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change price of offer. Same-day service is only available for single-vision eyeglasses, certain prescription or product exclusions may apply. Customer will be charged for the cost of the eye exam and will receive a credit applied to customer’s retail purchase (up to the total purchase price) for the value of the eye exam. Eye exams are provided by independent doctors of optometry or ophthalmology. ${
    getTenantDetails().name
  }® does not perform eye exams. Offer valid in-store only. Valid 7/8/25 - 9/27/25. <strong>Annual Supply of Acuvue®️ Oasys®️ 2-Week:</strong> Save $334 on Acuvue® Oasys® 2-week Annual Supply 24-Pack PLUS Free Contact Lens Eye Exam (after manufacturer rebate and contact lens eye exam savings of $109). Receive two 24-pack boxes (24 lenses per box), one year supply, of Acuvue® Oasys® 2-week for $149 after $224.75 instant savings and rebate. The MFR rebate is $150 and the instant savings is $74.75. OR one year supply (8 boxes) of Acuvue® Oasys® 2-week for Astigmatism for $298 after $261.98 instant savings and rebate. The MFR rebate is $150 and the instant savings is $112.00. For manufacturer rebate details please visit <a href="https://www.acuvue.com/myacuvue-rewards-benefits" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">https://www.acuvue.com/myacuvue-rewards-benefits</a>. Offer valid until 12/31/25. <strong>Annual Supply of Bausch + Lomb ULTRA®️ Monthly Contact Lenses:</strong> +Comfort Survey on ULTRA®️ contact lens wearers (n= 529). *Save $247 on an Annual Supply of Bausch + Lomb ULTRA®️ (after savings and contact lens eye exam savings of $109): Receive four boxes (6-pack box), one year supply, of Bausch + Lomb ULTRA®️ for $152 after $138 in instant savings. Offer valid in-store only through 12/31/2025.`,
  disclaimer_es: `<strong>Dos Pares por 79 $ + Examen de la Vista* Gratis + Servicio el Mismo Día + 50% de Descuento en Lentes TruBlue (Filtro de Luz Azul):</strong> *Válido en marcos con etiqueta azul y lentes de plástico monofocales. Los niños de 18 años o menos reciben una actualización gratuita de lentes de policarbonato y protección UV y un 50% de descuento en TruBlue. No se puede combinar con otras ofertas, planes de ahorro o seguros. Los servicios o actualizaciones adicionales pueden modificar el precio de la oferta. El servicio en el mismo día sólo está disponible para gafas monofocales; pueden aplicarse ciertas exclusiones de prescripción o producto. Se cobrará al cliente el costo del examen de la vista y recibirá un crédito aplicado a la compra minorista del cliente (hasta el precio total de compra) por el valor del examen de la vista. Los exámenes oculares son realizados por doctores independientes en optometría u oftalmología. ${
    getTenantDetails().name
  }® no realiza exámenes de la vista. Oferta válida sólo en la tienda. Válida del 8 jul. 2025 al 28 sept. 2025. Lentes con Resistencia a Impactos y Protección UV: *Los niños de hasta 18 años reciben lentes monofocales resistentes impactos con 100% de protección UV. Oferta válida con la compra de gafas graduadas. No se puede combinar con el seguro. Los servicios o actualizaciones adicionales pueden modificar el precio de la oferta. No acumulable a un seguro. <strong>Suministro anual de Acuvue®️ Oasys®️ 2-Week:</strong> Ahora $334 en el paquete de 24 suministros anuales de Acuvue® Oasys® para 2 semanas MÁS un examen de la vista para lentes de contacto gratis (después del reembolso del fabricante y el ahorro de $109 en el examen de la vista para lentes de contacto). Recibe dos cajas de 24 paquetes (24 lentes por caja), suministro para un año, de Acuvue® Oasys® 2-Week por $149 después del descuento instantáneo de $224.75 y el reembolso. El reembolso MFR es de $150 y el ahorro instantáneo es de $74.75. O un suministro de un año (8 cajas) de Acuvue® Oasys® 2-Week para Astigmatismo por $298 después de un ahorro instantáneo de $261.98 y el reembolso. El reembolso MFR es de $150 y el ahorro instantáneo es de $112.00. Para más detalles sobre el reembolso del fabricante, visita <a href="https://www.acuvue.com/myacuvue-rewards-benefits" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">https://www.acuvue.com/myacuvue-rewards-benefits</a>. <strong>Suministro de 1 año de Lentes de Contacto Ultra®️ Monthly:</strong> +Descubre la comodidad de los usuarios de lentes de contacto ULTRA®️ (n= 529). *Ahorra $247 en un suministro anual de Bausch + Lomb ULTRA®️ (después de los ahorros y el ahorro de $109 en el examen de la vista para lentes de contacto): Recibe cuatro cajas (paquete de 6 cajas), un suministro anual, de Bausch + Lomb ULTRA®️ por $152 después de $138 en ahorros instantáneos. Oferta válida sólo en tiendas hasta el 31 dic. 2025.`,
  cta: "Find a Store",
  cta_es: "Buscar Tienda",
  ctaRoute: "/schedule-exam/",
  meta: {
    title: "Back-To-School Mega Bundle",
    description:
      "Discover everything you need for back-to-school with our Mega Bundle. Get the best deals and discounts on essential school supplies today!",
  },
});

export default { preview, page };
