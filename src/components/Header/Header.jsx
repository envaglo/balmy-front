import HeaderComponent from "./HeaderSubSections/HeaderComponent/HeaderComponent";
import { getCategoriesData } from "@/actions/CategoriesAndSubCategoriesActions";
import { getIsLogin } from "@/actions/Authentication";

const Header = async () => {

  let categories = await getCategoriesData();
  let token = await getIsLogin();

  return <HeaderComponent categories={categories}  token={token}/>;

};
export default Header;