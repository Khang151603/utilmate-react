type ProductSearchProps = {
  value: string
  onSearchChange: (value: string) => void
}

export default function ProductSearch({
  value,
  onSearchChange,
}: ProductSearchProps) {
  return (
    <label className="flex items-center gap-2">
      <span>Search:</span>

      <input
        type="search"
        value={value}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-40 rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500"
      />
    </label>
  )
}
