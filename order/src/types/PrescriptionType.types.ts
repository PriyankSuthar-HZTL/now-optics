//INFO: this file is for POC component only
export interface OptionDTO {
  Title: string;
  ListPrice: number;
  Price: number;
  IsDefault: boolean;
  ProductCodes: string[];
  Description: string;
}

export interface AddonsProps {
  Title: string;
  ListPrice: number;
  Price: number;
  ProductCodes: string[];
  IsDefault: boolean;
  Options: null;
}

export interface PreccriptionTypeProps {
  Title: String;
  Options: OptionDTO[];
  Description: string;
  AvailableLensMaterials: string[];
  Addons?: AddonsProps[];
}

export interface SelectOptionProps extends PreccriptionTypeProps {
  selected?: boolean;
}
