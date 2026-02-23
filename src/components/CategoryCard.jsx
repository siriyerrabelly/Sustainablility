import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <img 
        src={category.image} 
        alt={category.title}
        width="300"
        style={{ borderRadius: "8px" }}
      />
      <h2>
        <Link to={`/category/${category.id}`}>
          {category.title}
        </Link>
      </h2>
    </div>
  );
}