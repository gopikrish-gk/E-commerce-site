import React,{ useEffect, useState } from 'react';
import laptop from './laptop.jpg';
import skilsaree from './silksaree.jpg';
import goldnecklace from './Gold Necklace.jpg';
import clothes from './Jeans.jpg'
import { Link } from "react-router-dom";

function Homepage() {
  const [product, setProduct] = useState([])
  const images = [{ name: laptop, desc: "A laptop is a portable, battery-powered personal computer" }, { name: goldnecklace, desc: "A saree is a traditional, unstitched garment for women" }, { name: clothes, desc: "Men's clothing describes garments and apparel designed" }, { name: skilsaree, desc: " women's clothing involves details about its style, such as minimalist" }];

  const nav = [
    { category: "electronics", path: "/electronic" },
    { category: "jewelery", path: "/jewellery" },
    { category: "men's clothing", path: "/clothes" },
    { category: "women's clothing", path: "/saree" }
  ];


  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then((response) => response.json())
      .then((json) => setProduct(json))

  }, [])

  return (
    <>
      {product.map((category, index) => (
        <div className="card" key={category}>
          <img
            src={images[index].name}
            alt={category}
            width="150"
            height="150"
          />
          <h2>
            <Link to={nav[index].path}>{category}</Link>
          </h2>
          <h5>{images[index].desc} </h5>
        </div>
      ))}
    </>
  )
}
export default Homepage;