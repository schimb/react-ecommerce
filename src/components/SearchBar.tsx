import "./SearchBar.css";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchProps) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    ></input>
  );
}
