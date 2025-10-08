import BottomNav from '../BottomNav';
import { useState } from 'react';

export default function BottomNavExample() {
  const [activeTab, setActiveTab] = useState('home');
  return <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />;
}
