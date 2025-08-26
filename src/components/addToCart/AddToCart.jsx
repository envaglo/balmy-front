import ShippingCart from "./addToCartAtoms/shippingCart/ShippingCart";

export default function AddToCart({ openCart, setOpenCart }) {
  return (
    <div className={` h-screen overflow-y-auto fixed top-0  z-40 flex flex-col lg:flex-row gap-2 bg-white py-2 px-5 transition-all duration-500 ${openCart ? "right-0" : "-right-[300%]"}`}>
      <ShippingCart openCart={openCart} setOpenCart={setOpenCart}/>
    </div>
  );
}
