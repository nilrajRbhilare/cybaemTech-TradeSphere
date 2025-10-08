import SearchBar from '../SearchBar';
import { useState } from 'react';

export default function SearchBarExample() {
  const [value, setValue] = useState('');
  
  return (
    <SearchBar
      value={value}
      onChange={setValue}
      onVoiceSearch={() => console.log('Voice search activated')}
      onImageSearch={() => console.log('Image search activated')}
      onSearch={() => console.log('Search:', value)}
    />
  );
}
