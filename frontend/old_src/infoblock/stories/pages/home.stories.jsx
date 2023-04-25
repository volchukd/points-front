import Home from "../../pages/index";
import { info } from '../../pages/api/mocks/info'

export default {
  title: "Pages/Home",
  component: Home,
};

export const HomePage = () => <Home data={info}/>