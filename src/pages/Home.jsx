import { useState } from "react";
import { sustainabilityData } from "../data/sustainabilityData";
import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = sustainabilityData.filter(category =>
    category.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Sustainable Living Topics</h1>
      <SearchBar value={search} onChange={setSearch} />

      {filtered.map(category => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}