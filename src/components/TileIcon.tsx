import {
  Anchor, Baby, Banknote, Bus, CassetteTape, CircleCheck, Citrus, CloudRain, CupSoda, Eye, Flame, Guitar, Headphones, Laugh,
  MicVocal, Palette, ShoppingBasket, Sun, TrainFront, TrendingUp, Users, Waves, BatteryLow, type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../data/songs';

const ICONS: Record<IconName, LucideIcon> = {
  Anchor, Baby, Banknote, Bus, CassetteTape, CircleCheck, Citrus, CloudRain, CupSoda, Eye, Flame, Guitar, Headphones, Laugh,
  MicVocal, Palette, ShoppingBasket, Sun, TrainFront, TrendingUp, Users, Waves, BatteryLow,
};

export function TileIcon({ name }: { name: IconName }) {
  const Icon = ICONS[name];
  return <Icon className="rebus-icon" strokeWidth={2.15} aria-hidden="true" focusable="false" />;
}
