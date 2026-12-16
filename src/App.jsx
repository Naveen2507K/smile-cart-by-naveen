import Cart from "components/Cart";
import Checkout from "components/Checkout";
import PageNotFound from "components/commons/PageNotFound";
import { NavLink, Route, Switch, Redirect } from "react-router-dom";
import routes from "routes";

import Product from "./components/Product";
import ProductList from "./components/ProductList";
// import CartItemsContext from "./contexts/CartItemsContext"; requires for context

const App = () => (
  // const [cartItems, setCartItems] = useState([]); required for context

  // <CartItemsContext.Provider value={[cartItems, setCartItems]}> used for context
  <>
    <div className="flex space-x-2">
      <NavLink exact activeClassName="underline font-bold" to="/">
        Home
      </NavLink>
      <NavLink exact activeClassName="underline font-bold" to="/product">
        Product
      </NavLink>
    </div>
    <Switch>
      <Route exact component={Checkout} path={routes.checkout} />
      <Route exact component={Cart} path={routes.cart} />
      <Route exact component={ProductList} path={routes.products.index} />
      <Route exact component={Product} path={routes.products.show} />
      <Redirect exact from={routes.root} to={routes.products.index} />
      <Route component={PageNotFound} path="*" />
    </Switch>
  </>
  // </CartItemsContext.Provider> used for context
);
export default App;
