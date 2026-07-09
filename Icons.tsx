import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Bot,
  User,
  Settings,
  LogOut,
  Menu,
  Bell,
  type LucideProps,
} from 'lucide-react';

export const Icons = {
  dashboard: LayoutDashboard,
  schemes: FileText,
  analytics: BarChart3,
  chatbot: Bot,
  profile: User,
  settings: Settings,
  logout: LogOut,
  menu: Menu,
  bell: Bell,
  logo: (props: LucideProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" {...props}>
      <rect width="256" height="256" fill="none" />
      <line x1="208" y1="128" x2="128" y2="208" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16" />
      <line x1="192" y1="40" x2="40" y2="192" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16" />
    </svg>
  ),
};