export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search topics..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search sustainability topics"
    />
  );
}