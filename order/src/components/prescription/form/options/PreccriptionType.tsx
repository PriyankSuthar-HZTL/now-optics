import React from "react";
import style from "./Options.module.scss";
import Image from "next/image";
import VisionIcon from "../../../../../../assets/Images/icons/prescription-eyeglass-icon.svg";
import SelectOption from "./SelectOption";
import {
  PreccriptionTypeProps,
} from "@/types/PrescriptionType.types";

function PreccriptionType() {
  const [data, setData] = React.useState<PreccriptionTypeProps[]>([
    {
      Title: "Single Vision",
      Options: [
        {
          Title: "Single Vision",
          ListPrice: 80,
          Price: 70,
          IsDefault: false,
          ProductCodes: ["SV"],
          Description: "",
        },
        {
          Title: "Single Vision W/ ARC",
          ListPrice: 100,
          Price: 90,
          IsDefault: true,
          ProductCodes: ["SV", "ARC"],
          Description: "",
        },
        {
          Title: "Single Vision W/ Premium ARC",
          ListPrice: 120,
          Price: 110,
          IsDefault: false,
          ProductCodes: ["SV", "PARC"],
          Description: "",
        },
      ],
      Description:
        "Single vision lenses have a single prescription power, providing clear vision either for distant objects or close-up tasks, but not both simultaneously. They are used to correct nearsightedness or farsightedness.",
      AvailableLensMaterials: ["C", "P", "H"],
    },
    {
      Title: "Progressive",
      Options: [
        {
          Title: "Progressive",
          ListPrice: 80,
          Price: 70,
          IsDefault: false,
          ProductCodes: ["PR", "STD"],
          Description: "",
        },
        {
          Title: "Premium Progressive",
          ListPrice: 100,
          Price: 90,
          IsDefault: true,
          ProductCodes: ["PR", "PREM"],
          Description: "",
        },
        {
          Title: "Ultra Premium Progressive",
          ListPrice: 120,
          Price: 110,
          IsDefault: false,
          ProductCodes: ["PR", "UPREM"],
          Description: "",
        },
        {
          Title: "Varilux Progressive",
          ListPrice: 150,
          Price: 140,
          IsDefault: false,
          ProductCodes: ["PR", "VAR"],
          Description: "",
        },
      ],
      Addons: [
        {
          Title: "Slab Off",
          ListPrice: 20,
          Price: 20,
          ProductCodes: ["SLAB"],
          IsDefault: false,
          Options: null,
        },
      ],
      Description:
        "Progressive lenses offer a seamless transition between multiple vision corrections (distance, intermediate, and near) within a single lens, eliminating the need for multiple pairs of glasses.",
      AvailableLensMaterials: ["C", "P", "H"],
    },
    {
      Title: "Bi Focal",
      Options: [
        {
          Title: "Bifocal - Flat Top 28",
          ListPrice: 80,
          Price: 70,
          IsDefault: false,
          ProductCodes: ["BF", "F28"],
          Description: "",
        },
        {
          Title: "Bifocal - Flat Top 35",
          ListPrice: 100,
          Price: 90,
          IsDefault: true,
          ProductCodes: ["BF", "F35"],
          Description: "",
        },
        {
          Title: "Bifocal - Occupational",
          ListPrice: 120,
          Price: 110,
          IsDefault: false,
          ProductCodes: ["BF", "OC"],
          Description: "",
        },
        {
          Title: "Bifocal - Executive",
          ListPrice: 150,
          Price: 140,
          IsDefault: false,
          ProductCodes: ["BF", "EX"],
          Description: "",
        },
        {
          Title: "Bifocal - Round",
          ListPrice: 180,
          Price: 170,
          IsDefault: false,
          ProductCodes: ["BF", "ROUND"],
          Description: "",
        },
        {
          Title: "Bifocal - Blended",
          ListPrice: 190,
          Price: 180,
          IsDefault: false,
          ProductCodes: ["BF", "BL"],
          Description: "",
        },
      ],
      Addons: [
        {
          Title: "Slab Off",
          ListPrice: 20,
          Price: 20,
          ProductCodes: ["SLAB"],
          IsDefault: false,
          Options: null,
        },
      ],
      Description:
        "Progressive lenses offer a seamless transition between multiple vision corrections (distance, intermediate, and near) within a single lens, eliminating the need for multiple pairs of glasses.",
      AvailableLensMaterials: ["C", "P", "H"],
    },
    {
      Title: "Tri Focal",
      Options: [
        {
          Title: "Tri Focal",
          ListPrice: 150,
          Price: 160,
          IsDefault: true,
          ProductCodes: ["TF"],
          Description: "",
        },
      ],
      Addons: [
        {
          Title: "Slab Off",
          ListPrice: 20,
          Price: 20,
          ProductCodes: ["SLAB"],
          IsDefault: false,
          Options: null,
        },
      ],
      Description:
        "Progressive lenses offer a seamless transition between multiple vision corrections (distance, intermediate, and near) within a single lens, eliminating the need for multiple pairs of glasses.",
      AvailableLensMaterials: ["C", "P", "H"],
    },
  ]);
  const [currentDataIndex, setCurrentDataIndex] = React.useState<number>(0);
  return (
    <div className={style.prescriptionOptionsContainer}>
      {data.map((item, idx) => (
        <div
          key={idx}
          className={
            currentDataIndex === idx ? style.selectedOption : style.option
          }
          onClick={() => setCurrentDataIndex(idx)}
        >
          <div className={style.imageBox}>
            <Image src={VisionIcon} alt="icon" width={40} height={24} />
          </div>
          <div className={`${style.rightBox} ${style.fullWidth}`}>
            <SelectOption {...item} selected={currentDataIndex === idx} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default PreccriptionType;
