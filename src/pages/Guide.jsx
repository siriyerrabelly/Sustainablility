import { useParams } from "react-router-dom";
import { sustainabilityData } from "../data/sustainabilityData";

export default function Guide() {
  const { categoryId, guideId } = useParams();

  const category = sustainabilityData.find(c => c.id === categoryId);
  const guide = category?.guides.find(g => g.id === guideId);

  if (!guide) return <p>Guide not found</p>;

  return (
    <article>
      <h2>{guide.title}</h2>
      <img 
        src={guide.image} 
        alt={guide.title}
        width="500"
        style={{ borderRadius: "10px" }}
      />
      <p style={{ marginTop: "15px" }}>
        {guide.content}
      </p>
    </article>
  );
}