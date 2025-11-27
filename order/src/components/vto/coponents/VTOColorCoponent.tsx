import { useVTOContext } from "@/hooks/useVTOContext";
import styles from "./VTOComponents.module.scss";
import { Grow } from "@mui/material";
import { ProductColorCode } from "@root/host/src/constants/product-colors.constants";
import { useMemo, useState } from "react";

interface VTOColorComponent {
  color_code: string;
  color_variant_index: number;
  size?: number;
}

export const VTOColorComponent = ({
  color_code,
  color_variant_index,
  size = 15,
}: VTOColorComponent) => {
  const [hover, setHover] = useState<boolean>(false);
  const { handleCurrentProductVariant, currentProductVariant } =
    useVTOContext();
  const colorIndexer = useMemo((): string[] => {
    const current_color =
      ProductColorCode[color_code as keyof typeof ProductColorCode];

    if (!current_color || current_color.some((c) => c === null)) {
      return ["#ffffff"];
    }
    return current_color as string[];
  }, [color_code]);

  const colorGenerator = (): string => {
    const first_color = colorIndexer[0];
    const second_color =
      colorIndexer.length > 1 ? colorIndexer[1] : colorIndexer[0];

    return `linear-gradient(90deg, ${first_color} 50%, ${second_color} 50%)`;
  };

  const selectColor = () => handleCurrentProductVariant(color_variant_index);

  return (
    <button
      className={`${styles["color_component"]} ${currentProductVariant === color_variant_index ? styles.active : ""
        }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={
        {
          "--size": `${size}px`,
        } as React.CSSProperties
      }
    >
      <span
        className={styles["color_component_bubble"]}
        style={
          {
            background: colorGenerator(),
          } as React.CSSProperties
        }
        onClick={selectColor}
      />

      <Grow in={hover}>
        <p className={styles["color_component_name"]}>{color_code}</p>
      </Grow>
    </button>
  );
};
