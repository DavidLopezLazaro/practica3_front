"use client";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder="Buscar producto..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}