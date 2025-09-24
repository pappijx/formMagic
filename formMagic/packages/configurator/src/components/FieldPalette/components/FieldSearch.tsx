import { Input } from "@form-magic/ui";

interface FieldSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function FieldSearch({ searchTerm, onSearchChange }: FieldSearchProps) {
  return (
    <div className="mb-4">
      <Input
        placeholder="Search fields..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full"
      />
    </div>
  );
}
