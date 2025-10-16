import { useState } from 'react';
import { 
  Home, 
  Clock, 
  CheckSquare, 
  MessageSquare, 
  Users, 
  User, 
  Settings, 
  BarChart3,
  Menu,
  X,
  LogOut,
  Target,
  Heart,
  DollarSign,
  FileText,
  Receipt,
  Wallet
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import exampleImage from 'figma:asset/dbe2d21eda65239e8fd9df81338590ff04491f3f.png';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  userRole: 'admin' | 'employee' | 'hr';
  userData: any;
  onLogout: () => void;
}

export function Navigation({ activeSection, onSectionChange, userRole, userData, onLogout }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const commonItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'hierarchy', label: 'Organization', icon: Users },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const adminItems = [
    { id: 'workassignment', label: 'Assign Work', icon: Target },
    { id: 'admin', label: 'Admin Panel', icon: Settings },
    { id: 'reports', label: 'Reports', icon: BarChart3 }
  ];

  const hrItems = [
    { id: 'hrmanagement', label: 'HR Management', icon: Heart },
    { id: 'salarymanagement', label: 'Salary Management', icon: DollarSign },
    { id: 'appointmentletters', label: 'Appointment Letters', icon: FileText },
    { id: 'salaryslips', label: 'Salary Slips', icon: Receipt },
    { id: 'invoicemanagement', label: 'Invoice Management', icon: Receipt },
    { id: 'pettycash', label: 'Petty Cash', icon: Wallet },
    { id: 'reports', label: 'HR Reports', icon: BarChart3 }
  ];

  const menuItems = [
    ...commonItems,
    ...(userRole === 'admin' ? adminItems : []),
    ...(userRole === 'hr' ? hrItems : [])
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 z-40 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <img 
              src={exampleImage} 
              alt="Life & Startup Universe"
              className="h-10 w-auto"
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">LSU HRMS</h1>
              <p className="text-sm text-gray-500">
                {userRole === 'hr' ? 'HR Department' : 'Management System'}
              </p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://images.unsplash.com/photo-1647973035166-2abf410c68b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlb3BsZSUyMGhlYWRzaG90c3xlbnwxfHx8fDE3NTY4MDg2MDZ8MA&ixlib=rb-4.1.0&q=80&w=150" alt="User" />
              <AvatarFallback>{userData?.name?.split(' ').map((n: string) => n[0]).join('') || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{userData?.name || 'User'}</p>
              <p className="text-sm text-gray-500 truncate">
                {userData?.position || (userRole === 'admin' ? 'Administrator' : userRole === 'hr' ? 'HR Department' : 'Employee')}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-280px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  activeSection === item.id
                    ? userRole === 'hr'
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
          
          {/* Logout Button */}
          <div className="pt-4 border-t border-gray-200 mt-4">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-gray-700 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}