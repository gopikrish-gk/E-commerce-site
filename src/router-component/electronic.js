import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Electronic() {
  const { category } = useParams();
  const [elect, setElect] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/electronics")
      .then((response) => response.json())
      .then((json) => setElect(json));
  }, [category]);

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Electronics</h2>
      <div className="row g-4">
        {elect.map((item) => (
          <div className="col-md-4 col-lg-3" key={item.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={item.image}
                className="card-img-top p-3"
                alt={item.title}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title text-truncate">{item.title}</h6>
                <p className="card-text fw-bold text-success">
                  ${item.price.toFixed(2)}
                </p>
                <p className="mb-1">⭐ {item.rating.rate} / 5</p>
                <small className="text-muted">
                  {item.rating.count} reviews
                </small>
                <div className="mt-auto">
                  <Link
                    to={`/product/${item.id}`}
                    className="btn btn-primary w-100 mt-3"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Electronic;
