import { useState } from 'react';
import { Users, UserPlus, Settings, Shield, Bell, Database, FileText, Calendar, Download, FileSpreadsheet, Clock, CheckSquare, MessageSquare, Building, Plus, Search, Filter, User, Briefcase, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner';

export function AdminPanel() {
  // State for work assignment functionality
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskDepartment, setTaskDepartment] = useState('');
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);

  // Mock data for exports
  const allEmployeesData = [
    { id: 'EMP-001', name: 'John Smith', email: 'john.smith@lsu.com', position: 'Software Engineer', department: 'Engineering', joinDate: '2021-02-15', salary: '$85,000', status: 'Active', manager: 'Sarah Johnson', location: 'Remote', phone: '+1-555-0101' },
    { id: 'EMP-002', name: 'Sarah Johnson', email: 'sarah.johnson@lsu.com', position: 'UI/UX Designer', department: 'Design', joinDate: '2020-11-03', salary: '$78,000', status: 'Active', manager: 'Nitin Sir', location: 'New York', phone: '+1-555-0102' },
    { id: 'EMP-003', name: 'Mike Chen', email: 'mike.chen@lsu.com', position: 'Backend Developer', department: 'Engineering', joinDate: '2022-03-20', salary: '$82,000', status: 'Active', manager: 'Sarah Johnson', location: 'San Francisco', phone: '+1-555-0103' },
    { id: 'EMP-004', name: 'Emily Davis', email: 'emily.davis@lsu.com', position: 'Product Manager', department: 'Product', joinDate: '2021-08-12', salary: '$95,000', status: 'Active', manager: 'Nitin Sir', location: 'Austin', phone: '+1-555-0104' },
    { id: 'EMP-005', name: 'Lisa Wang', email: 'lisa.wang@lsu.com', position: 'Mobile Developer', department: 'Engineering', joinDate: '2023-01-15', salary: '$80,000', status: 'Active', manager: 'Sarah Johnson', location: 'Seattle', phone: '+1-555-0105' }
  ];

  const attendanceData = [
    { date: '2024-12-16', employeeId: 'EMP-001', employeeName: 'John Smith', clockIn: '09:00 AM', clockOut: '05:30 PM', totalHours: '8.5', status: 'Present', overtime: '0.5' },
    { date: '2024-12-16', employeeId: 'EMP-002', employeeName: 'Sarah Johnson', clockIn: '08:45 AM', clockOut: '05:15 PM', totalHours: '8.5', status: 'Present', overtime: '0.5' },
    { date: '2024-12-16', employeeId: 'EMP-003', employeeName: 'Mike Chen', clockIn: '09:15 AM', clockOut: '06:00 PM', totalHours: '8.75', status: 'Present', overtime: '0.75' },
    { date: '2024-12-15', employeeId: 'EMP-001', employeeName: 'John Smith', clockIn: '09:00 AM', clockOut: '05:00 PM', totalHours: '8.0', status: 'Present', overtime: '0' },
    { date: '2024-12-15', employeeId: 'EMP-004', employeeName: 'Emily Davis', clockIn: '-', clockOut: '-', totalHours: '0', status: 'Sick Leave', overtime: '0' }
  ];

  const tasksData = [
    { id: 'TSK-001', title: 'Redesign Dashboard UI', assignee: 'Sarah Johnson', assigneeId: 'EMP-002', department: 'Design', priority: 'High', status: 'In Progress', dueDate: '2024-12-20', createdDate: '2024-12-10', estimatedHours: '24', actualHours: '18' },
    { id: 'TSK-002', title: 'API Integration', assignee: 'Mike Chen', assigneeId: 'EMP-003', department: 'Engineering', priority: 'Medium', status: 'Completed', dueDate: '2024-12-15', createdDate: '2024-12-08', estimatedHours: '16', actualHours: '14' },
    { id: 'TSK-003', title: 'Mobile App Testing', assignee: 'Lisa Wang', assigneeId: 'EMP-005', department: 'Engineering', priority: 'High', status: 'Testing', dueDate: '2024-12-18', createdDate: '2024-12-12', estimatedHours: '20', actualHours: '12' },
    { id: 'TSK-004', title: 'Product Roadmap Review', assignee: 'Emily Davis', assigneeId: 'EMP-004', department: 'Product', priority: 'Low', status: 'Todo', dueDate: '2024-12-25', createdDate: '2024-12-14', estimatedHours: '8', actualHours: '0' }
  ];

  const chatData = [
    { id: 'MSG-001', channel: 'General', sender: 'John Smith', senderId: 'EMP-001', message: 'Good morning team! Ready for today\'s standup?', timestamp: '2024-12-16 09:00:00', messageType: 'text' },
    { id: 'MSG-002', channel: 'Engineering', sender: 'Mike Chen', senderId: 'EMP-003', message: 'API integration is complete. Ready for review.', timestamp: '2024-12-16 10:30:00', messageType: 'text' },
    { id: 'MSG-003', channel: 'Design', sender: 'Sarah Johnson', senderId: 'EMP-002', message: 'New mockups uploaded to Figma', timestamp: '2024-12-16 11:15:00', messageType: 'text' },
    { id: 'MSG-004', channel: 'Product', sender: 'Emily Davis', senderId: 'EMP-004', message: 'Sprint planning meeting scheduled for 2 PM', timestamp: '2024-12-16 12:00:00', messageType: 'text' }
  ];

  const organizationData = [
    { level: 1, employeeId: 'CEO-001', name: 'Nitin Sir', position: 'CEO & Founder', department: 'Executive', reportsTo: '-', directReports: 3, teamSize: 47 },
    { level: 2, employeeId: 'EMP-002', name: 'Sarah Johnson', position: 'Engineering Manager', department: 'Engineering', reportsTo: 'CEO-001', directReports: 3, teamSize: 15 },
    { level: 2, employeeId: 'EMP-004', name: 'Emily Davis', position: 'Product Manager', department: 'Product', reportsTo: 'CEO-001', directReports: 2, teamSize: 8 },
    { level: 2, employeeId: 'HR-001', name: 'Jennifer Lopez', position: 'HR Director', department: 'Human Resources', reportsTo: 'CEO-001', directReports: 2, teamSize: 5 },
    { level: 3, employeeId: 'EMP-001', name: 'John Smith', position: 'Senior Software Engineer', department: 'Engineering', reportsTo: 'EMP-002', directReports: 0, teamSize: 1 },
    { level: 3, employeeId: 'EMP-003', name: 'Mike Chen', position: 'Backend Developer', department: 'Engineering', reportsTo: 'EMP-002', directReports: 0, teamSize: 1 },
    { level: 3, employeeId: 'EMP-005', name: 'Lisa Wang', position: 'Mobile Developer', department: 'Engineering', reportsTo: 'EMP-002', directReports: 0, teamSize: 1 }
  ];

  // CSV Export Functions
  const exportToCSV = (data: any[], filename: string) => {
    if (!data || data.length === 0) {
      toast.error('No data available to export');
      return;
    }

    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          // Escape quotes and wrap in quotes if contains comma
          const stringValue = String(value).replace(/"/g, '""');
          return stringValue.includes(',') ? `"${stringValue}"` : stringValue;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success(`${filename} exported successfully!`);
  };

  const exportAllData = () => {
    toast.success('Preparing bulk export...');
    
    setTimeout(() => {
      exportToCSV(allEmployeesData, 'LSU_Employees_Data');
      setTimeout(() => exportToCSV(attendanceData, 'LSU_Attendance_Records'), 500);
      setTimeout(() => exportToCSV(tasksData, 'LSU_Tasks_Report'), 1000);
      setTimeout(() => exportToCSV(chatData, 'LSU_Chat_Logs'), 1500);
      setTimeout(() => exportToCSV(organizationData, 'LSU_Organization_Hierarchy'), 2000);
      
      setTimeout(() => {
        toast.success('All data exported successfully! 5 CSV files ready for Google Sheets');
      }, 2500);
    }, 1000);
  };

  const pendingApprovals = [
    { id: 1, type: 'Leave Request', employee: 'Sarah Johnson', details: 'Annual Leave: Dec 23-25', date: '2024-12-15' },
    { id: 2, type: 'Expense Report', employee: 'Mike Chen', details: 'Travel expenses: $1,250', date: '2024-12-14' },
    { id: 3, type: 'Task Extension', employee: 'Lisa Wang', details: 'Project deadline extension', date: '2024-12-14' }
  ];

  const recentActivity = [
    { action: 'New employee onboarded', user: 'David Brown', time: '2 hours ago', type: 'user' },
    { action: 'System backup completed', user: 'System', time: '4 hours ago', type: 'system' },
    { action: 'Performance review submitted', user: 'Emily Davis', time: '6 hours ago', type: 'review' },
    { action: 'Leave request approved', user: 'John Smith', time: '8 hours ago', type: 'leave' }
  ];

  // Admin members who can assign work
  const adminMembers = [
    { id: 'ADM-001', name: 'Nitin Sir', position: 'CEO & Founder', email: 'nitin@lsu.com', assignedTasks: 15, permissions: 'full' },
    { id: 'ADM-002', name: 'Sarah Johnson', position: 'Engineering Manager', email: 'sarah.johnson@lsu.com', assignedTasks: 23, permissions: 'department' },
    { id: 'ADM-003', name: 'Emily Davis', position: 'Product Manager', email: 'emily.davis@lsu.com', assignedTasks: 18, permissions: 'department' },
    { id: 'ADM-004', name: 'Jennifer Lopez', position: 'HR Director', email: 'jennifer.lopez@lsu.com', assignedTasks: 12, permissions: 'hr' },
    { id: 'ADM-005', name: 'Michael Brown', position: 'Operations Manager', email: 'michael.brown@lsu.com', assignedTasks: 20, permissions: 'operations' },
    { id: 'ADM-006', name: 'Lisa Chen', position: 'Marketing Director', email: 'lisa.chen@lsu.com', assignedTasks: 16, permissions: 'marketing' }
  ];

  // Available employees for task assignment
  const availableEmployees = [
    { id: 'EMP-001', name: 'John Smith', position: 'Software Engineer', department: 'Engineering', workload: 8, avatar: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150' },
    { id: 'EMP-007', name: 'Alex Rodriguez', position: 'Frontend Developer', department: 'Engineering', workload: 6, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { id: 'EMP-008', name: 'Maria Garcia', position: 'UX Designer', department: 'Design', workload: 7, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b48f91e4?w=150' },
    { id: 'EMP-009', name: 'David Wilson', position: 'QA Engineer', department: 'Engineering', workload: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { id: 'EMP-010', name: 'Jessica Taylor', position: 'Marketing Specialist', department: 'Marketing', workload: 9, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { id: 'EMP-011', name: 'Robert Anderson', position: 'Sales Executive', department: 'Sales', workload: 4, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
    { id: 'EMP-012', name: 'Amanda White', position: 'Content Writer', department: 'Marketing', workload: 6, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
    { id: 'EMP-013', name: 'Kevin Martinez', position: 'DevOps Engineer', department: 'Engineering', workload: 7, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' }
  ];

  // Recent task assignments
  const recentAssignments = [
    { id: 1, taskTitle: 'Implement user authentication', assignedTo: 'John Smith', assignedBy: 'Sarah Johnson', department: 'Engineering', priority: 'high', dueDate: '2024-12-20', status: 'in-progress' },
    { id: 2, taskTitle: 'Design landing page mockups', assignedTo: 'Maria Garcia', assignedBy: 'Emily Davis', department: 'Design', priority: 'medium', dueDate: '2024-12-22', status: 'todo' },
    { id: 3, taskTitle: 'Create marketing campaign', assignedTo: 'Jessica Taylor', assignedBy: 'Lisa Chen', department: 'Marketing', priority: 'high', dueDate: '2024-12-18', status: 'in-progress' },
    { id: 4, taskTitle: 'Setup CI/CD pipeline', assignedTo: 'Kevin Martinez', assignedBy: 'Sarah Johnson', department: 'Engineering', priority: 'medium', dueDate: '2024-12-25', status: 'todo' },
    { id: 5, taskTitle: 'Write API documentation', assignedTo: 'Amanda White', assignedBy: 'Emily Davis', department: 'Documentation', priority: 'low', dueDate: '2024-12-30', status: 'todo' }
  ];

  const handleAssignTask = () => {
    if (!selectedEmployee || !taskTitle || !taskDescription || !taskPriority || !taskDueDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate task assignment
    toast.success(`Task "${taskTitle}" assigned to ${availableEmployees.find(emp => emp.id === selectedEmployee)?.name}`);
    
    // Reset form
    setSelectedEmployee('');
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('');
    setTaskDueDate('');
    setTaskDepartment('');
    setIsAssignDialogOpen(false);
  };

  const systemStats = {
    totalUsers: 47,
    activeUsers: 42,
    pendingApprovals: 8,
    systemHealth: 98
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600">System administration and management tools</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            System Settings
          </Button>
          <Button variant="outline" onClick={exportAllData}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export to Sheets
          </Button>
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{systemStats.totalUsers}</p>
            <p className="text-sm text-gray-600">Total Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mb-4 mt-2" />
            <p className="text-2xl font-semibold text-green-600">{systemStats.activeUsers}</p>
            <p className="text-sm text-gray-600">Active Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Bell className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-orange-600">{systemStats.pendingApprovals}</p>
            <p className="text-sm text-gray-600">Pending Approvals</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-green-600">{systemStats.systemHealth}%</p>
            <p className="text-sm text-gray-600">System Health</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="approvals" className="space-y-4">
        <TabsList>
          <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="assignments">Work Assignment</TabsTrigger>
          <TabsTrigger value="exports">Data Export</TabsTrigger>
          <TabsTrigger value="system">System Settings</TabsTrigger>
          <TabsTrigger value="activity">Activity Log</TabsTrigger>
        </TabsList>

        <TabsContent value="approvals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-orange-600" />
                Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <div key={approval.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      <div>
                        <p className="font-medium text-gray-900">{approval.type}</p>
                        <p className="text-sm text-gray-600">{approval.employee} • {approval.details}</p>
                        <p className="text-xs text-gray-500">Submitted: {new Date(approval.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm" variant="destructive">Reject</Button>
                      <Button size="sm">Approve</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Input placeholder="Search employees..." className="flex-1" />
                  <Select>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="product">Product</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((user) => (
                    <div key={user} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150" alt="User" />
                          <AvatarFallback>JS</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">John Smith</p>
                          <p className="text-sm text-gray-600">Software Engineer • Engineering</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">Active</Badge>
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Deactivate</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-6">
          {/* Work Assignment Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Work Assignment Management</h2>
              <p className="text-gray-600">Manage task assignments across teams and departments</p>
            </div>
            <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Assign New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Assign New Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Assign To
                      </label>
                      <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select employee" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableEmployees.map((emp) => (
                            <SelectItem key={emp.id} value={emp.id}>
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={emp.avatar} alt={emp.name} />
                                  <AvatarFallback>{emp.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium">{emp.name}</p>
                                  <p className="text-xs text-gray-500">{emp.position}</p>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Department
                      </label>
                      <Select value={taskDepartment} onValueChange={setTaskDepartment}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="engineering">Engineering</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                          <SelectItem value="sales">Sales</SelectItem>
                          <SelectItem value="operations">Operations</SelectItem>
                          <SelectItem value="hr">Human Resources</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Task Title
                    </label>
                    <Input 
                      placeholder="Enter task title"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Task Description
                    </label>
                    <Textarea 
                      placeholder="Describe the task requirements and objectives..."
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Priority
                      </label>
                      <Select value={taskPriority} onValueChange={setTaskPriority}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low Priority</SelectItem>
                          <SelectItem value="medium">Medium Priority</SelectItem>
                          <SelectItem value="high">High Priority</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Due Date
                      </label>
                      <Input 
                        type="date"
                        value={taskDueDate}
                        onChange={(e) => setTaskDueDate(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAssignTask}>
                      Assign Task
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Admin Assignment Team */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Assignment Authority Team (6 Members)
              </CardTitle>
              <p className="text-sm text-gray-600">
                Admin members authorized to assign work and manage task distribution
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {adminMembers.map((admin) => (
                  <div key={admin.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&${admin.id}`} alt={admin.name} />
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {admin.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-gray-900">{admin.name}</h4>
                        <p className="text-sm text-gray-600">{admin.position}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tasks Assigned:</span>
                        <span className="font-medium">{admin.assignedTasks}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Permissions:</span>
                        <Badge variant={admin.permissions === 'full' ? 'default' : 'secondary'} size="sm">
                          {admin.permissions}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        <User className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Employee Workload Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-green-600" />
                Employee Workload Overview
              </CardTitle>
              <p className="text-sm text-gray-600">
                Current workload distribution across available employees
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4 mb-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search employees..." className="pl-10" />
                  </div>
                  <Select>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableEmployees.map((emp) => (
                    <div key={emp.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={emp.avatar} alt={emp.name} />
                          <AvatarFallback>{emp.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">{emp.name}</p>
                          <p className="text-sm text-gray-600">{emp.position}</p>
                          <p className="text-xs text-gray-500">{emp.department}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-2 h-2 rounded-full ${
                            emp.workload >= 8 ? 'bg-red-500' : 
                            emp.workload >= 6 ? 'bg-yellow-500' : 'bg-green-500'
                          }`} />
                          <span className="text-sm font-medium">{emp.workload}/10</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {emp.workload >= 8 ? 'High Load' : emp.workload >= 6 ? 'Moderate' : 'Available'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Task Assignments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                Recent Task Assignments
              </CardTitle>
              <p className="text-sm text-gray-600">
                Latest task assignments made by admin team members
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAssignments.map((assignment) => (
                  <div key={assignment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        assignment.priority === 'high' ? 'bg-red-500' :
                        assignment.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <div>
                        <p className="font-medium text-gray-900">{assignment.taskTitle}</p>
                        <p className="text-sm text-gray-600">
                          Assigned to <span className="font-medium">{assignment.assignedTo}</span> by <span className="font-medium">{assignment.assignedBy}</span>
                        </p>
                        <p className="text-xs text-gray-500">{assignment.department} • Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={
                        assignment.status === 'in-progress' ? 'default' :
                        assignment.status === 'completed' ? 'secondary' : 'outline'
                      } size="sm">
                        {assignment.status.replace('-', ' ')}
                      </Badge>
                      <Badge variant="outline" size="sm">
                        {assignment.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Assignments
              </Button>
            </CardContent>
          </Card>

          {/* Assignment Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-semibold text-gray-900">127</p>
                <p className="text-sm text-gray-600">Total Assignments</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckSquare className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-semibold text-green-600">89</p>
                <p className="text-sm text-gray-600">Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl font-semibold text-orange-600">23</p>
                <p className="text-sm text-gray-600">In Progress</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-semibold text-purple-600">6</p>
                <p className="text-sm text-gray-600">Active Assigners</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exports" className="space-y-6">
          {/* Export Header */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-green-600" />
                Data Export to Google Sheets
              </CardTitle>
              <p className="text-sm text-gray-600">
                Export all HRMS data to CSV format, compatible with Google Sheets for analysis and reporting.
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <FileSpreadsheet className="h-6 w-6 text-green-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-green-900">Bulk Export All Data</h4>
                  <p className="text-sm text-green-700">
                    Export all organizational data in one click. Includes employees, attendance, tasks, chats, and hierarchy.
                  </p>
                </div>
                <Button onClick={exportAllData} className="bg-green-600 hover:bg-green-700">
                  <Download className="h-4 w-4 mr-2" />
                  Export All Data
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Individual Exports */}
          <Card>
            <CardHeader>
              <CardTitle>Individual Data Exports</CardTitle>
              <p className="text-sm text-gray-600">
                Export specific data sets individually for targeted analysis.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Employee Data Export */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Employee Data</h4>
                      <p className="text-sm text-gray-600">{allEmployeesData.length} records</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Complete employee information including personal details, positions, salaries, and contact information.
                  </p>
                  <Button 
                    onClick={() => exportToCSV(allEmployeesData, 'LSU_Employees_Data')}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Employees
                  </Button>
                </div>

                {/* Attendance Export */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Attendance Records</h4>
                      <p className="text-sm text-gray-600">{attendanceData.length} records</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Clock-in/out times, total hours worked, overtime calculations, and attendance status.
                  </p>
                  <Button 
                    onClick={() => exportToCSV(attendanceData, 'LSU_Attendance_Records')}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Attendance
                  </Button>
                </div>

                {/* Tasks Export */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <CheckSquare className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Tasks & Projects</h4>
                      <p className="text-sm text-gray-600">{tasksData.length} records</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Task assignments, status updates, time tracking, and project progress reports.
                  </p>
                  <Button 
                    onClick={() => exportToCSV(tasksData, 'LSU_Tasks_Report')}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Tasks
                  </Button>
                </div>

                {/* Chat Logs Export */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Chat Logs</h4>
                      <p className="text-sm text-gray-600">{chatData.length} messages</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Team communication logs with timestamps, channels, and message content for compliance.
                  </p>
                  <Button 
                    onClick={() => exportToCSV(chatData, 'LSU_Chat_Logs')}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Chat Logs
                  </Button>
                </div>

                {/* Organization Hierarchy Export */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-teal-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                      <Building className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Organization Chart</h4>
                      <p className="text-sm text-gray-600">{organizationData.length} positions</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Organizational structure, reporting relationships, and team hierarchies.
                  </p>
                  <Button 
                    onClick={() => exportToCSV(organizationData, 'LSU_Organization_Hierarchy')}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Hierarchy
                  </Button>
                </div>

                {/* Performance Reports */}
                <div className="p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Performance Data</h4>
                      <p className="text-sm text-gray-600">Coming soon</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Employee performance metrics, review scores, and goal achievements.
                  </p>
                  <Button 
                    disabled
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Coming Soon
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Google Sheets Integration Guide */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-green-600" />
                Google Sheets Integration Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">How to Import CSV to Google Sheets:</h4>
                    <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
                      <li>Open Google Sheets in your browser</li>
                      <li>Click "File" → "Import"</li>
                      <li>Select "Upload" and choose your CSV file</li>
                      <li>Choose "Create new spreadsheet"</li>
                      <li>Set separator type to "Comma"</li>
                      <li>Click "Import data"</li>
                    </ol>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Data Analysis Tips:</h4>
                    <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                      <li>Use filters to sort and analyze data</li>
                      <li>Create pivot tables for summary reports</li>
                      <li>Use conditional formatting for visual insights</li>
                      <li>Generate charts for presentations</li>
                      <li>Share sheets with stakeholders for collaboration</li>
                    </ul>
                  </div>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                      <span className="text-white text-xs font-bold">i</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-blue-900">Data Privacy Notice</h4>
                      <p className="text-sm text-blue-800 mt-1">
                        Exported data contains sensitive employee information. Ensure proper access controls and data handling procedures when sharing or storing these files. Always follow your organization's data privacy policies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Company Name
                  </label>
                  <Input defaultValue="Your Company" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Time Zone
                  </label>
                  <Select defaultValue="pst">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pst">Pacific Standard Time</SelectItem>
                      <SelectItem value="est">Eastern Standard Time</SelectItem>
                      <SelectItem value="cst">Central Standard Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Work Week
                  </label>
                  <Select defaultValue="5">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 Days (Mon-Fri)</SelectItem>
                      <SelectItem value="6">6 Days (Mon-Sat)</SelectItem>
                      <SelectItem value="7">7 Days (Mon-Sun)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Require 2FA for admin accounts</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Auto-logout after inactivity</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Enable audit logging</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Password complexity requirements</span>
                  </label>
                </div>
                
                <div className="pt-4 border-t">
                  <Button size="sm">Update Security Settings</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Database className="h-6 w-6 mb-2" />
                  <span>Backup Data</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <FileText className="h-6 w-6 mb-2" />
                  <span>Export Reports</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Calendar className="h-6 w-6 mb-2" />
                  <span>Schedule Backup</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border-l-4 border-blue-200 bg-blue-50 rounded-r-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'user' ? 'bg-green-100' :
                      activity.type === 'system' ? 'bg-blue-100' :
                      activity.type === 'review' ? 'bg-purple-100' :
                      'bg-orange-100'
                    }`}>
                      {activity.type === 'user' && <Users className="h-4 w-4 text-green-600" />}
                      {activity.type === 'system' && <Database className="h-4 w-4 text-blue-600" />}
                      {activity.type === 'review' && <FileText className="h-4 w-4 text-purple-600" />}
                      {activity.type === 'leave' && <Calendar className="h-4 w-4 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.user} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}