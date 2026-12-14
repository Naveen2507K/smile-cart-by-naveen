import useSelectedQuantity from "hooks/useSelectedQuantity";
import { Button } from "neetoui";
import { isNil } from "ramda";
// import { without } from "ramda";
// import CartItemsContext from "src/contexts/CartItemsContext";

import ProductQuantity from "./ProductQuantity";

const AddToCart = ({ slug, availableQuantity }) => {
  // const [cartItems, setCartItems] = useContext(CartItemsContext); for using Context;
  const { selectedQuantity, setSelectedQuantity } = useSelectedQuantity(slug);

  const handleClick = e => {
    e.stopPropagation();
    e.preventDefault();
    // setCartItems(prevCartItems =>
    //   prevCartItems.includes(slug)
    //     ? without([slug], cartItems)
    //     : [slug, ...cartItems]
    // ); while using context
    setSelectedQuantity(1);
  };

  if (isNil(selectedQuantity)) {
    return <Button label="Add to cart" size="large" onClick={handleClick} />;
  }

  return <ProductQuantity {...{ slug, availableQuantity }} />;
};

export default AddToCart;
