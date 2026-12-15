import React from 'react';
import {
  Stethoscope,
  Sparkles,
  Smile,
  Sun,
  Layers,
  AlignCenter,
  ShieldCheck,
  HeartHandshake,
  Crown,
  Leaf,
  Cpu,
  ClipboardList,
  Heart,
  MessageCircleHeart,
  Compass,
  ShieldPlus,
  MessageSquare,
  SearchCheck,
  FileCheck2,
  CalendarHeart,
  ScanLine,
  Focus,
  Armchair,
} from 'lucide-react';

const iconMap = {
  Stethoscope,
  Sparkles,
  Smile,
  Sun,
  Layers,
  AlignCenter,
  ShieldCheck,
  HeartHandshake,
  Crown,
  Leaf,
  Cpu,
  ClipboardList,
  Heart,
  MessageCircleHeart,
  Compass,
  ShieldPlus,
  MessageSquare,
  SearchCheck,
  FileCheck2,
  CalendarHeart,
  ScanLine,
  Focus,
  Armchair,
};

export default function IconResolver({ name, className = 'h-5 w-5', strokeWidth = 1.75 }) {
  const IconComponent = iconMap[name] || Sparkles;
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
