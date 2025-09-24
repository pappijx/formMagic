import { useState } from "react";
import { FieldSearch, FieldGrid } from "./components";
import { FIELD_TYPES } from "./data/fieldTypes";

export function FieldPalette() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFields = FIELD_TYPES.filter(field =>
    field.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    field.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 p-4">
        <FieldSearch 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />
        
        <FieldGrid 
          fields={filteredFields} 
          searchTerm={searchTerm} 
        />
      </div>
    </div>
  );
}
