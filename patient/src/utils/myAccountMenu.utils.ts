import { MyAccountMenuItem } from "@/types/MyAccount.types";
import { NavItem } from "@root/host/src/types/Header.types";

export function mapMyAccountMenu(items: NavItem[]): MyAccountMenuItem[] {
    return items.map((item) => {
        return {
            name: item.name_en as string,
            path: item.url.split("/")[2],
            data_testid: item.url.split("/")[2],
            uri: item.url,
            subItems: (item.subMenu).map((item: NavItem, index: number) => {
                return {
                    name: item.name_en as string,
                    path: item.url.split("/")[2],
                    data_testid: item.url.split("/")[2],
                    uri: item.url,
                    isMain: index === 0 ? true : false
                };
            })
        };
    });
}