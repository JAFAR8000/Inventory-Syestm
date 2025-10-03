import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { LuLayoutDashboard } from "react-icons/lu";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { TbReportSearch, TbTransactionDollar } from "react-icons/tb";

export const navigation = [
  { name: "Dashboard", path: "/", icon: LuLayoutDashboard },
  { name: "Items", path: "/items", icon: PiShoppingCartSimpleBold },
  { name: "Transactions", path: "/transactions", icon: TbTransactionDollar },
  { name: "Reports", path: "/reports", icon: TbReportSearch },
  { name: "Settings", path: "/settings", icon: IoSettingsOutline },
  { name: "Profile", path: "/profile", icon: CgProfile },
];
