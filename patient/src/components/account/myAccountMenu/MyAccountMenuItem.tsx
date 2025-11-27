import style from "./MyAccountMenu.module.scss";
import {
  MyAccountMenuItem,
  MyAccountMenuItemBase,
} from "@/types/MyAccount.types";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/router";
import MenuList from "@mui/material/MenuList";

interface SingleMenuItemProps extends MyAccountMenuItemBase {
  patientId: string;
  onClick?: () => void;
}

export const MyAccountSingleMenuItem = ({
  patientId,
  name,
  path,
  uri,
  onClick,
  data_testid,
}: SingleMenuItemProps) => {
  const router = useRouter();
  return (
    <Box>
      <Typography>
        <Link
          href={{
            pathname: uri,
            query: router.query?.id ? { id: patientId } : "",
          }}
          data-testid={data_testid}
          className={`${style.menuListItem} ${
            router.query.menuItem === path
              ? style.activeMenuItem
              : style.inactiveMenuItem
          }`}
          {...(onClick && { onClick })}
        >
          {name}
        </Link>
      </Typography>
    </Box>
  );
};

interface SubitemsMenuItem extends MyAccountMenuItem {
  patientId: string;
  activeTab: string;
  handleChnageCurrentTab: (tabName: string) => void;
  handleMobileViewCollapse: () => void;
}

export const MyAccountSubitemsMenuItem = ({
  path,
  name,
  subItems,
  patientId,
  data_testid,
  activeTab,
  handleChnageCurrentTab,
  handleMobileViewCollapse,
}: SubitemsMenuItem) => {
  const router = useRouter();
  function handleSubMenuClick(si: any) {
    router.push({
      pathname: si.uri,
      query: router.query?.id ? { id: patientId } : undefined,
    });
    handleChnageCurrentTab("");
  }

  let expand = activeTab === path;
  return (
    <Box>
      <Box sx={{ display: "flex" }}>
        <Typography
          className={`${style.menuListItem} ${
            expand ? style.activeMenuItem : style.inactiveMenuItem
          }`}
          sx={{ display: "flex", alignItems: "center" }}
          onClick={() => handleChnageCurrentTab(path)}
          data-testid={data_testid}
        >
          {name}{" "}
          {!expand ? (
            <ExpandMoreIcon
              data-testid="expand"
              onClick={() => handleChnageCurrentTab(path)}
              sx={{ height: "24px", width: "24px" }}
            />
          ) : (
            <ExpandLessIcon
              data-testid="expand-less"
              onClick={() => handleChnageCurrentTab(path)}
              sx={{ height: "24px", width: "24px" }}
            />
          )}
        </Typography>
      </Box>

      {expand && (
        <MenuList>
          {subItems.map((si) => (
            <Typography key={si.path}>
              <span
                data-testid={si.data_testid}
                className={`${style.subMenuItem} ${
                  router.query.menuItem === si.path ||
                  (si.isMain && router.query.menuItem === path)
                    ? style.activeMenuItem
                    : style.inactiveMenuItem
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSubMenuClick(si);
                  handleMobileViewCollapse();
                }}
              >
                {si.name}
              </span>
            </Typography>
          ))}
        </MenuList>
      )}
    </Box>
  );
};
