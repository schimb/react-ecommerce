import "./SearchBar.css";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function SearchBar({ value, onChange, disabled }: SearchProps) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
    ></input>
  );
}
