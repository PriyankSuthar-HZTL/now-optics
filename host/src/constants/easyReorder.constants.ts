import { FAQ_DATA } from "@/types/easyReorder.types";

export const FAQ_EN: Array<FAQ_DATA> = [
  {
    questionLabel: "Do I get 10% off in addition to promotional pricing?",
    answers: [
      {
        type: "p",
        value: [
          {
            type: "normal",
            label: "Yes! When you subscribe, you receive ",
          },
          {
            type: "bold",
            label: "10% Off ",
          },
          {
            type: "normal",
            label:
              "on top of any current promotional pricing—this applies to both your initial order and future shipments.",
          },
        ],
      },
    ],
  },
  {
    questionLabel: "How do I update my delivery schedule or quantity?",
    answers: [
      {
        type: "ul",
        value: [
          {
            type: "normal",
            label: "Follow these steps to make changes:",
          },
        ],
        list: [
          [
            { type: "normal", label: "Sign into " },
            {
              type: "link",
              label: "My Account",
              href: "/my-account/order-history/",
            },
          ],
          [
            {
              type: "normal",
              label: "Go to your ",
            },
            {
              type: "bold",
              label: "Order History",
            },
          ],
          [
            {
              type: "normal",
              label: "Select your ",
            },
            {
              type: "bold",
              label: "active subscriptions",
            },
          ],
          [
            {
              type: "normal",
              label: "Click ",
            },
            {
              type: "bold",
              label: "Edit",
            },
          ],
          [
            {
              type: "normal",
              label: "Adjust your ",
            },
            {
              type: "bold",
              label: "quantity, delivery frequency, or shipping address",
            },
          ],
          [
            {
              type: "normal",
              label: "Click ",
            },
            {
              type: "bold",
              label: "Save ",
            },
            {
              type: "normal",
              label: "to confirm updates",
            },
          ],
        ],
      },
    ],
  },
  {
    questionLabel: "How do I update my payment method for Reorder & Save?",
    answers: [
      {
        type: "ul",
        value: [
          {
            type: "normal",
            label: "To change your payment details:",
          },
        ],
        list: [
          [
            { type: "normal", label: "Sign into " },
            {
              type: "link",
              label: "My Account",
              href: "/my-account/order-history/",
            },
          ],
          [
            {
              type: "normal",
              label: "Go to your ",
            },
            {
              type: "bold",
              label: "Order History",
            },
          ],
          [
            {
              type: "normal",
              label: "Select your ",
            },
            {
              type: "bold",
              label: "active subscriptions",
            },
          ],
          [
            {
              type: "normal",
              label: "Click ",
            },
            {
              type: "bold",
              label: "Edit",
            },
          ],
          [
            {
              type: "normal",
              label: "Update your ",
            },
            {
              type: "bold",
              label: "payment method",
            },
          ],
          [
            {
              type: "normal",
              label: "Click ",
            },
            {
              type: "bold",
              label: "Save ",
            },
            {
              type: "normal",
              label: "to confirm updates",
            },
          ],
        ],
      },
      {
        type: "ul",
        value: [
          {
            type: "normal",
            label:
              "The change will be applied immediately, so you are good to go for your next order!",
          },
        ],
      },
    ],
  },
];

export const FAQ_DE: Array<FAQ_DATA> = [
  {
    questionLabel:
      "¿El descuento de 10% se aplica sobre el precio promocional?",
    answers: [
      {
        type: "p",
        value: [
          {
            type: "normal",
            label: "¡Sí! Cuando te suscribes, recibes un ",
          },
          {
            type: "bold",
            label: "10% de descuento ",
          },
          {
            type: "normal",
            label:
              "además de cualquier oferta promocional actual. Esto se aplica tanto a tu primer pedido como a futuros envíos.",
          },
        ],
      },
    ],
  },
  {
    questionLabel:
      "¿Cómo actualizo la frecuencia de mis entregas o la cantidad?",
    answers: [
      {
        type: "ul",
        value: [
          {
            type: "normal",
            label: "Siga estos pasos para realizar cambios:",
          },
        ],
        list: [
          [
            { type: "normal", label: "Acceder a " },
            {
              type: "link",
              label: "Mi Cuenta",
              href: "/my-account/order-history/",
            },
          ],
          [
            {
              type: "normal",
              label: "Sigue a tu Historial de Pedidos",
            },
          ],
          [
            {
              type: "normal",
              label: "Selecciona tus ",
            },
            {
              type: "bold",
              label: "suscripciones activas",
            },
          ],
          [
            {
              type: "normal",
              label: "Haz clic sobre ",
            },
            {
              type: "bold",
              label: "“Editar”",
            },
          ],
          [
            {
              type: "normal",
              label: "Ajusta la ",
            },
            {
              type: "bold",
              label: "cantidad, ",
            },
            {
              type: "normal",
              label: "la ",
            },
            {
              type: "bold",
              label: "frecuencia ",
            },
            {
              type: "normal",
              label: "de entrega o la ",
            },
            {
              type: "bold",
              label: "dirección de correo",
            },
          ],
          [
            {
              type: "normal",
              label: "Haz clic sobre ",
            },
            {
              type: "bold",
              label: "“Guardar” ",
            },
            {
              type: "normal",
              label: "para confirmar las actualizaciones",
            },
          ],
        ],
      },
    ],
  },
  {
    questionLabel:
      "¿Cómo actualizo mi método de pago para el servicio Reordena Y Ahorra?",
    answers: [
      {
        type: "ul",
        value: [
          {
            type: "normal",
            label: "Para modificar tus datos de pago:",
          },
        ],
        list: [
          [
            { type: "normal", label: "Acceder a " },
            {
              type: "link",
              label: "Mi Cuenta",
              href: "/my-account/order-history/",
            },
          ],
          [
            {
              type: "normal",
              label: "Sigue a tu Historial de Pedidos",
            },
          ],
          [
            {
              type: "normal",
              label: "Selecciona tus ",
            },
            {
              type: "bold",
              label: "suscripciones activas",
            },
          ],
          [
            {
              type: "normal",
              label: "Haz clic sobre ",
            },
            {
              type: "bold",
              label: "“Editar”",
            },
          ],
          [
            {
              type: "normal",
              label: "Actualiza tu ",
            },
            {
              type: "bold",
              label: "método de pago",
            },
          ],
          [
            {
              type: "normal",
              label: "Haz clic sobre ",
            },
            {
              type: "bold",
              label: "“Guardar” ",
            },
            {
              type: "normal",
              label: "para confirmar las actualizaciones",
            },
          ],
        ],
      },
      {
        type: "p",
        value: [
          {
            type: "normal",
            label:
              "¡El cambio se aplicará inmediatamente, para que ya puedas realizar tu próximo pedido!",
          },
        ],
      },
    ],
  },
];
