import { useParams, Link } from "react-router-dom";
import { sustainabilityData } from "../data/sustainabilityData";

export default function Category() {
  const { categoryId } = useParams();
  const category = sustainabilityData.find(c => c.id === categoryId);

  if (!category) return <p>Category not found</p>;

  return (
    <div>
      <h2>{category.title}</h2>

      {category.guides.map(guide => (
        <div key={guide.id} style={{ marginBottom: "20px" }}>
          <img 
            src={guide.image} 
            alt={guide.title}
            width="250"
            style={{ borderRadius: "8px" }}
          />
          <h3>
            <Link to={`/category/${categoryId}/${guide.id}`}>
              {guide.title}
            </Link>
          </h3>
        </div>
      ))}
    </div>
  );
}