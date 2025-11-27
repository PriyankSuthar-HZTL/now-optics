export interface CustomTabsProps {
  tabsData: {
    label: string;
    content: React.ReactNode;
    permission: boolean;
  }[];
  CTClassName?: string;
}

export interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
