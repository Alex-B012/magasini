import { menuData } from "./data";

export const error404 = {
  title: "Error 404",
  subtitle: "Page not found",
  message: "The address is incorrect or the page does not exist",
  errorBtnHome: {
    url: menuData.menu[0].link,
    name: menuData.menu[0].name,
  },
};
