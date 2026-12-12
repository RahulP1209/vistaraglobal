import { Code2, Cloud, Database, Compass, Users } from 'lucide-react';
import type { ServiceItem } from '../data/services';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export function ServiceIcon({ name, className = 'h-5 w-5' }: ServiceIconProps) {
  switch (name) {
    case 'code':
      return <Code2 className={className} strokeWidth={1.75} />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={1.75} />;
    case 'database':
      return <Database className={className} strokeWidth={1.75} />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} />;
    case 'users':
      return <Users className={className} strokeWidth={1.75} />;
  }
}
