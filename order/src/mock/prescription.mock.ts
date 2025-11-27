import { addPromocodeCardsDataType } from "@/types/Prescription.types";
import { prescriptionSummaryType } from "@/types/ProductDetail.types";

export const prescriptionSummary: prescriptionSummaryType = {
  frame_price_before: 159.0,
  frame_price_after: 79.5,
  subtotal: 274.5,
};

export const formDataStructure: {
  [key: string]: string;
}[] = [
  {
    title: "Prescription Type",
    heading: "Step 1: Select a prescription type",
    name: "prescription_type",
    key: "LensTypeName",
  },
  {
    title: "Lens Material",
    heading: "Step 2: Select a lens Material",
    name: "lens_material",
    key: "LensMaterialName",
  },
  {
    title: "Add Ons",
    heading: "Step 3: Select a Lens option",
    name: "lens_type",
    key: "LensOptionName",
  },
];

export const OptionsTestdata = [
  {
    name: "Option 1",
    price: 10,
    old_price: 20,
    radio_options: ["Radio 1", "Radio 2"],
    checkbox_options: ["Checkbox 1", "Checkbox 2"],
  },
  {
    name: "Option 2",
    price: 30,
    old_price: null,
    radio_options: ["Radio 3", "Radio 4"],
    checkbox_options: ["Checkbox 3", "Checkbox 4"],
  },
  {
    name: "Option 3",
    old_price: null,
    radio_options: ["Radio 3", "Radio 4"],
    checkbox_options: ["Checkbox 3", "Checkbox 4"],
  },
];

export const promocodeMockData: addPromocodeCardsDataType[] = [
  {
    title: "STOCK UP & SAVE 20%",
    description: "buy 3 or more and get 20% off contace lense brands you trust",
  },
  {
    title: "STOCK UP & SAVE 20%",
    description: "buy 3 or more and get 20% off contace lense brands you trust",
  },
  {
    title: "STOCK UP & SAVE 20%",
    description: "buy 3 or more and get 20% off contace lense brands you trust",
  },
];
