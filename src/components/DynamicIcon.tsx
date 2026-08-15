import React from 'react';
import {
  Cloud,
  Shield,
  ShieldCheck,
  Code2,
  Headphones,
  BarChart3,
  Compass,
  Cpu,
  MessageSquare,
  TrendingUp,
  Award,
  Users,
  CheckCircle2,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  Target,
  Briefcase,
  FileText,
  Lock,
  Globe,
  Settings,
  HelpCircle,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Cloud,
  Shield,
  ShieldCheck,
  Code2,
  Headphones,
  BarChart3,
  Compass,
  Cpu,
  MessageSquare,
  TrendingUp,
  Award,
  Users,
  CheckCircle2,
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
  Target,
  Briefcase,
  FileText,
  Lock,
  Globe,
  Settings,
  HelpCircle
};

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = 'w-5 h-5', size }) => {
  const IconComponent = iconMap[name] || Briefcase;
  return <IconComponent className={className} size={size} />;
};
