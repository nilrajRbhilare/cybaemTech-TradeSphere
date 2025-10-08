import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  icon: LucideIcon;
  name: string;
  count?: number;
  onClick?: () => void;
}

export default function CategoryCard({ icon: Icon, name, count, onClick }: CategoryCardProps) {
  return (
    <Card
      className="flex flex-col items-center justify-center p-4 cursor-pointer hover-elevate active-elevate-2 min-w-[100px] transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
      onClick={onClick}
      data-testid={`category-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-sm font-semibold text-center line-clamp-2">{name}</h3>
      {count !== undefined && (
        <p className="text-xs text-muted-foreground mt-1">{count.toLocaleString()} items</p>
      )}
    </Card>
  );
}
