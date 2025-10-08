import { Search, Mic, Camera } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onVoiceSearch?: () => void;
  onImageSearch?: () => void;
  onSearch?: () => void;
  placeholder?: string;
}

export default function SearchBar({
  value = "",
  onChange,
  onVoiceSearch,
  onImageSearch,
  onSearch,
  placeholder = "Search products, suppliers..."
}: SearchBarProps) {
  const [searchValue, setSearchValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchValue}
            onChange={handleChange}
            placeholder={placeholder}
            className="pl-10 pr-20 h-11 rounded-full"
            data-testid="input-search"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full"
              onClick={onVoiceSearch}
              data-testid="button-voice-search"
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full"
              onClick={onImageSearch}
              data-testid="button-image-search"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
