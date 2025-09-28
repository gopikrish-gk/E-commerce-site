import { useState, useEffect } from "react";
import Nav from "./nav";
function Clothes() {
   const [womencloth, setWomencloth] = useState([]);
    
    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/category/women's%20clothing`)
          .then((response) => response.json())
          .then((json) => setWomencloth(json))
    
      }, [])


  
  return (
    <>
    
          {womencloth.map(category => 
        <div className="card" key={category}>
          <img
            src={category.image}
            alt={category}
            width="150"
            height="150"
          />
          <h2>Title :{category.title} </h2>
          <h3>Price $:{category.price} </h3>
          <p>description :{category.description} </p>

          <p>Rating: ⭐ {category.rating.rate} / 5</p>
          <p>Total Reviews: {category.rating.count}</p>
          
         
        </div>
      )}
    </>
  );
}

export default Clothes;
