import { useState } from "react";
function Test() {
  const [product, setProducts] = useState([]);
  console.log(`This is the product:`, product);

  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => response.json())
    .then((data) => setProducts(data));

  return (
    <>
      <h1>Hello Worlds</h1>
      {/* <h2>{product ? product.title : "No Products"}</h2> */}
      <h2>{product}</h2>
    </>
  );
}
export default Test;
