export interface FooterDTO {
    id: string,
    heading: string,
    menuStatus: boolean,
    menus: Array<{ id: number, value: string,anchor?:string }>
}

export interface FooterSubmenuItem {
  id: number;
  name: string;
  url: string;
}

export interface FooterLinkDTO {
  id: number;
  name: string;
  subMenu: FooterSubmenuItem[];
  url?: string; 
}
