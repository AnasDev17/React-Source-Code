import React, { useEffect, useState } from "react";
import "./Product.css";
import Card from "../components/Card";

function Product() {
  const [products, setProducts] = useState([])
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then((res)=>res.json())
    .then((data) => setProducts(data))
    .catch((err) => console.error("Error fetching products:", err));
    console.log(products)
  })
  return (
    <div className="container">
   {products.map((product)=>{
    return <Card key={product.id} title={product.title}
    price={product.price} image={product.image}/>
   })}
    </div>
  );
}

export default Product;
