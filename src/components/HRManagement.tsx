import { useState } from 'react';
import { 
  DollarSign, 
  FileText, 
  Receipt, 
  Wallet, 
  Users, 
  BarChart3,
  Calendar,
  Download,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

interface HRManagementProps {
  userData: any;
}

export function HRManagement({ userData }: HRManagementProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for HR management
  const hrStats = {
    totalEmployees: 47,
    salariesProcessed: 43,
    appointmentLettersPending: 3,
    invoicesPending: 8,
    pettyCashBalance: 15750
  };

  const recentActivities = [
    { id: 1, type: 'salary', title: 'Salary slip generated for John Smith', date: '2025-01-03', status: 'completed' },
    { id: 2, type: 'appointment', title: 'Appointment letter sent to Sarah Johnson', date: '2025-01-03', status: 'sent' },
    { id: 3, type: 'invoice', title: 'Office supplies invoice processed', date: '2025-01-02', status: 'approved' },
    { id: 4, type: 'pettycash', title: 'Petty cash expense: Team lunch', date: '2025-01-02', status: 'completed' },
    { id: 5, type: 'salary', title: 'Monthly salary run completed', date: '2025-01-01', status: 'completed' }
  ];

  const pendingTasks = [
    { id: 1, title: 'Process December bonus payments', priority: 'high', deadline: '2025-01-05' },
    { id: 2, title: 'Generate appointment letter for new hire', priority: 'medium', deadline: '2025-01-06' },
    { id: 3, title: 'Review vendor invoices', priority: 'low', deadline: '2025-01-10' },
    { id: 4, title: 'Update employee salary records', priority: 'high', deadline: '2025-01-04' }
  ];

  const quickActions = [
    {
      id: 'salary-slip',
      title: 'Generate Salary Slip',
      description: 'Create salary slip for an employee',
      icon: Receipt,
      color: 'blue'
    },
    {
      id: 'appointment-letter',
      title: 'Create Appointment Letter',
      description: 'Generate appointment letter for new hire',
      icon: FileText,
      color: 'green'
    },
    {
      id: 'process-invoice',
      title: 'Process Invoice',
      description: 'Review and approve vendor invoice',
      icon: Receipt,
      color: 'purple'
    },
    {
      id: 'petty-cash',
      title: 'Petty Cash Entry',
      description: 'Record petty cash expense',
      icon: Wallet,
      color: 'orange'
    }
  ];

  const handleQuickAction = (actionId: string) => {
    toast.success(`Opening ${actionId} dialog...`);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'salary': return DollarSign;
      case 'appointment': return FileText;
      case 'invoice': return Receipt;
      case 'pettycash': return Wallet;
      default: return FileText;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Management</h1>
          <p className="text-gray-600 mt-1">Comprehensive HR operations and management</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Quick Action
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Users className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{hrStats.totalEmployees}</p>
                <p className="text-sm text-gray-600">Total Employees</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{hrStats.salariesProcessed}</p>
                <p className="text-sm text-gray-600">Salaries Processed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{hrStats.appointmentLettersPending}</p>
                <p className="text-sm text-gray-600">Letters Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{hrStats.invoicesPending}</p>
                <p className="text-sm text-gray-600">Invoices Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Wallet className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold">₹{hrStats.pettyCashBalance.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Petty Cash</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="quickactions">Quick Actions</TabsTrigger>
          <TabsTrigger value="pending">Pending Tasks</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest HR operations and actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Icon className="h-5 w-5 text-gray-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{activity.title}</p>
                          <p className="text-sm text-gray-600">{activity.date}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {activity.status}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Overview</CardTitle>
                <CardDescription>January 2025 statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Salary Slips Generated</span>
                    <span className="font-semibold">43/47</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Appointment Letters</span>
                    <span className="font-semibold">5 sent</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Invoices Processed</span>
                    <span className="font-semibold">12 completed</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Petty Cash Expenses</span>
                    <span className="font-semibold">₹8,250</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Employee Onboarding</span>
                    <span className="font-semibold">3 new hires</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="quickactions" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used HR operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.id}
                      variant="outline"
                      className="h-auto p-6 flex flex-col items-center gap-3 hover:shadow-md transition-shadow"
                      onClick={() => handleQuickAction(action.id)}
                    >
                      <Icon className={`h-8 w-8 text-${action.color}-600`} />
                      <div className="text-center">
                        <p className="font-semibold">{action.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Pending Tasks</CardTitle>
              <CardDescription>Tasks requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{task.title}</h4>
                      <p className="text-sm text-gray-600">Due: {task.deadline}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <Button size="sm">Action</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>HR Reports</CardTitle>
              <CardDescription>Generate and download HR reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Salary Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Users className="h-5 w-5" />
                  <span>Employee Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Receipt className="h-5 w-5" />
                  <span>Invoice Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Wallet className="h-5 w-5" />
                  <span>Petty Cash Report</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>Monthly Summary</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Download className="h-5 w-5" />
                  <span>Export All Data</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}