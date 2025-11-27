import React from "react";
import { debounce } from "@root/host/src/utils/performance.utils";
import { ProductItem, VariantItemWithIndex } from "@/types/catalog.type";

interface FramesItemContextValues {
  doUseHoverBasedOnResize: boolean;
  product: ProductItem;
  selectedVariant: VariantItemWithIndex;
  doUseFrontImage: boolean;
  getUnbxdCategoryPath:()=>string,
  onColorChange: (index: number) => void;
  onHoveredVariantIndex: React.Dispatch<React.SetStateAction<number | null>>;
  setDoUseFrontImage: React.Dispatch<React.SetStateAction<boolean>>;
}

export const FramesItemContext = React.createContext<FramesItemContextValues>(
  {
    doUseFrontImage: false,
    doUseHoverBasedOnResize: false,
    product: {
      uniqueId: "",
      variants: [],
    },
    selectedVariant: {
      SellStartDate: "",
      bridge: 0,
      brand: [],
      color: "",
      eye_size: 0,
      gender: [],
      id: "",
      images: [],
      index: 0,
      material: "",
      modelnumber: "",
      ourPrice: 0,
      price: 0,
      shape: "",
      sku: "",
      title: "",
      vTitle: "",
      variantId: "",
      variantNumber: "",
      categoryPath:[]
    },
    getUnbxdCategoryPath:()=>"",
    onHoveredVariantIndex: () => {},
    onColorChange: () => {},
    setDoUseFrontImage: () => {},
  },
);

interface Props
  extends Pick<
    FramesItemContextValues,
    "doUseHoverBasedOnResize" | "product"
  > {
  children: React.ReactNode;
}

export const FramesItemProvider = ({
  children,
  doUseHoverBasedOnResize,
  product,
}: Props): JSX.Element => {
  const [selectedVariantIndex, setSelectedVariantIndex] =
    React.useState<number>(0);

  const [hoveredVariantIndex, setHoveredVariantIndex] = React.useState<
    number | null
  >(null);

  // Frames have two images, front and 3/4, the second one is used when hovering
  // state is used to detect when a variant is changed to display the front image
  // instead of the 3/4 that would be shown when the frame is in view due to the intersection
  // observer api used in use-head-hover (found inside Frames-head folder)
  const [doUseFrontImage, setDoUseFrontImage] = React.useState<boolean>(false);

  const displayThreeQuartersImage = debounce(
    () => setDoUseFrontImage(false),
    2000,
  );

  React.useEffect(() => {
    if (!doUseFrontImage) return;
    displayThreeQuartersImage();
  }, [doUseFrontImage]);

  const onColorChange = (index: number): void => {
    setDoUseFrontImage(doUseHoverBasedOnResize); // State only will be used when hover based on resize in being used
    setSelectedVariantIndex(index);
  };

  // === Render
  const variantIndex: number = hoveredVariantIndex ?? selectedVariantIndex;
  const selectedVariant: VariantItemWithIndex = {
    ...product.variants[variantIndex],
    index: variantIndex,
  };


  const getUnbxdCategoryPath = ()=> {
      
    const defaultValue =  selectedVariant.categoryPath[selectedVariant.categoryPath.length -1];

    const stringCategoryArray = selectedVariant.categoryPath.toString();

    if(stringCategoryArray.includes("Men") && stringCategoryArray.includes("Women") && !stringCategoryArray.includes("Kids")){

      const index = selectedVariant.categoryPath.findIndex(cp=>cp.includes("All"));

      if(index != -1){
        return `categoryPath: '${selectedVariant.categoryPath[index]}'`

      }

    }

    if (stringCategoryArray.includes("Men") && stringCategoryArray.includes("SunFrames") && !stringCategoryArray.includes("Kids")) {
        return `categoryPath: '${selectedVariant.categoryPath[0]}'`
    }

    if (stringCategoryArray.includes("Kids")) {
        return `categoryPath: '${selectedVariant.categoryPath[0]}'`
    }

    return `categoryPath: '${defaultValue}'`
  };


  const value: FramesItemContextValues = {
    doUseFrontImage,
    doUseHoverBasedOnResize,
    product,
    selectedVariant,
    getUnbxdCategoryPath,

    setDoUseFrontImage,
    onColorChange,
    onHoveredVariantIndex: setHoveredVariantIndex,
  };

  return (
    <FramesItemContext.Provider {...{ value }}>
      {children}
    </FramesItemContext.Provider>
  );
};

export const useFramesItemContext = () => React.useContext(FramesItemContext);
