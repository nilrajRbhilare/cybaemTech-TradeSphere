import CategoryCard from '../CategoryCard';
import { Smartphone } from 'lucide-react';

export default function CategoryCardExample() {
  return (
    <CategoryCard 
      icon={Smartphone} 
      name="Electronics" 
      count={15420} 
      onClick={() => console.log('Category clicked')} 
    />
  );
}
