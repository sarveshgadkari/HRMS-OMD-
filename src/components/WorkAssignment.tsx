import { useState } from 'react';
import { Plus, Search, Filter, User, Briefcase, Target, Clock, CheckSquare, Users, Calendar, Bell, ArrowRight, Edit, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

interface WorkAssignmentProps {
  userRole: 'admin' | 'employee';
  userData: any;
}

export function WorkAssignment({ userRole, userData }: WorkAssignmentProps) {
  // Admin members who can assign work
  const adminMembers = [
    { id: 'ADM-001', name: 'Nitin Sir', position: 'CEO & Founder', email: 'nitin@lsu.com', assignedTasks: 15, permissions: 'full', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { id: 'ADM-002', name: 'Sarah Johnson', position: 'Engineering Manager', email: 'sarah.johnson@lsu.com', assignedTasks: 23, permissions: 'department', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b48f91e4?w=150' },
    { id: 'ADM-003', name: 'Emily Davis', position: 'Product Manager', email: 'emily.davis@lsu.com', assignedTasks: 18, permissions: 'department', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { id: 'ADM-004', name: 'Jennifer Lopez', position: 'HR Director', email: 'jennifer.lopez@lsu.com', assignedTasks: 12, permissions: 'hr', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
    { id: 'ADM-005', name: 'Michael Brown', position: 'Operations Manager', email: 'michael.brown@lsu.com', assignedTasks: 20, permissions: 'operations', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { id: 'ADM-006', name: 'Lisa Chen', position: 'Marketing Director', email: 'lisa.chen@lsu.com', assignedTasks: 16, permissions: 'marketing', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }
  ];

  // Available employees for task assignment
  const availableEmployees = [
    { id: 'EMP-001', name: 'John Smith', position: 'Software Engineer', department: 'Engineering', workload: 8, status: 'available', avatar: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150' },
    { id: 'EMP-007', name: 'Alex Rodriguez', position: 'Frontend Developer', department: 'Engineering', workload: 6, status: 'available', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' },
    { id: 'EMP-008', name: 'Maria Garcia', position: 'UX Designer', department: 'Design', workload: 7, status: 'busy', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b48f91e4?w=150' },
    { id: 'EMP-009', name: 'David Wilson', position: 'QA Engineer', department: 'Engineering', workload: 5, status: 'available', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
    { id: 'EMP-010', name: 'Jessica Taylor', position: 'Marketing Specialist', department: 'Marketing', workload: 9, status: 'busy', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' },
    { id: 'EMP-011', name: 'Robert Anderson', position: 'Sales Executive', department: 'Sales', workload: 4, status: 'available', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
    { id: 'EMP-012', name: 'Amanda White', position: 'Content Writer', department: 'Marketing', workload: 6, status: 'available', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
    { id: 'EMP-013', name: 'Kevin Martinez', position: 'DevOps Engineer', department: 'Engineering', workload: 7, status: 'busy', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' }
  ];

  // Task assignments data
  const [assignments, setAssignments] = useState([
    { id: 1, taskTitle: 'Implement user authentication', assignedTo: 'John Smith', assignedBy: 'Sarah Johnson', department: 'Engineering', priority: 'high', dueDate: '2024-12-20', status: 'in-progress', progress: 65 },
    { id: 2, taskTitle: 'Design landing page mockups', assignedTo: 'Maria Garcia', assignedBy: 'Emily Davis', department: 'Design', priority: 'medium', dueDate: '2024-12-22', status: 'todo', progress: 0 },
    { id: 3, taskTitle: 'Create marketing campaign', assignedTo: 'Jessica Taylor', assignedBy: 'Lisa Chen', department: 'Marketing', priority: 'high', dueDate: '2024-12-18', status: 'in-progress', progress: 80 },
    { id: 4, taskTitle: 'Setup CI/CD pipeline', assignedTo: 'Kevin Martinez', assignedBy: 'Sarah Johnson', department: 'Engineering', priority: 'medium', dueDate: '2024-12-25', status: 'todo', progress: 0 },
    { id: 5, taskTitle: 'Write API documentation', assignedTo: 'Amanda White', assignedBy: 'Emily Davis', department: 'Documentation', priority: 'low', dueDate: '2024-12-30', status: 'todo', progress: 0 },
    { id: 6, taskTitle: 'Conduct user interviews', assignedTo: 'David Wilson', assignedBy: 'Jennifer Lopez', department: 'Research', priority: 'medium', dueDate: '2024-12-19', status: 'completed', progress: 100 }
  ]);

  // Form state
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskDepartment, setTaskDepartment] = useState('');
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAssignTask = () => {
    if (!selectedEmployee || !taskTitle || !taskDescription || !taskPriority || !taskDueDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    const employee = availableEmployees.find(emp => emp.id === selectedEmployee);
    const newAssignment = {
      id: assignments.length + 1,
      taskTitle,
      assignedTo: employee?.name || '',
      assignedBy: userData?.name || 'Admin',
      department: taskDepartment || employee?.department || '',
      priority: taskPriority,
      dueDate: taskDueDate,
      status: 'todo' as const,
      progress: 0
    };

    setAssignments([newAssignment, ...assignments]);
    toast.success(`Task "${taskTitle}" assigned to ${employee?.name}`);
    
    // Reset form
    setSelectedEmployee('');
    setTaskTitle('');
    setTaskDescription('');
    setTaskPriority('');
    setTaskDueDate('');
    setTaskDepartment('');
    setIsAssignDialogOpen(false);
  };

  // Filter assignments
  const filteredAssignments = assignments.filter(assignment => {
    const matchesDepartment = filterDepartment === 'all' || assignment.department.toLowerCase() === filterDepartment;
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus;
    const matchesSearch = assignment.taskTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesStatus && matchesSearch;
  });

  // Filter employees
  const filteredEmployees = availableEmployees.filter(emp => {
    const matchesDepartment = filterDepartment === 'all' || emp.department.toLowerCase() === filterDepartment;
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.position.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  const getWorkloadColor = (workload: number) => {
    if (workload >= 8) return 'text-red-600 bg-red-50';
    if (workload >= 6) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'todo': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (userRole !== 'admin') {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Access Restricted</h3>
          <p className="text-gray-600">Work assignment features are only available to admin users.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Work Assignment</h1>
          <p className="text-gray-600">Assign and manage tasks across your team</p>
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{assignments.length}</p>
            <p className="text-sm text-gray-600">Total Assignments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <CheckSquare className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-green-600">
              {assignments.filter(a => a.status === 'completed').length}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-orange-600">
              {assignments.filter(a => a.status === 'in-progress').length}
            </p>
            <p className="text-sm text-gray-600">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-purple-600">{availableEmployees.length}</p>
            <p className="text-sm text-gray-600">Team Members</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="assignments" className="space-y-6">
        <TabsList>
          <TabsTrigger value="assignments">Task Assignments</TabsTrigger>
          <TabsTrigger value="employees">Team Overview</TabsTrigger>
          <TabsTrigger value="admins">Admin Team</TabsTrigger>
        </TabsList>

        <TabsContent value="assignments" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Search tasks or employees..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="todo">To Do</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Assignments List */}
          <div className="space-y-4">
            {filteredAssignments.map((assignment) => (
              <Card key={assignment.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-3 h-3 rounded-full ${
                        assignment.priority === 'high' ? 'bg-red-500' :
                        assignment.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{assignment.taskTitle}</h3>
                        <p className="text-sm text-gray-600">
                          Assigned to <span className="font-medium">{assignment.assignedTo}</span> by{' '}
                          <span className="font-medium">{assignment.assignedBy}</span>
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <Badge className={getStatusColor(assignment.status)} variant="secondary">
                            {assignment.status.replace('-', ' ')}
                          </Badge>
                          <Badge className={getPriorityColor(assignment.priority)} variant="secondary">
                            {assignment.priority}
                          </Badge>
                          <span className="text-xs text-gray-500">{assignment.department}</span>
                          <span className="text-xs text-gray-500">Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                        </div>
                        {assignment.status === 'in-progress' && (
                          <div className="mt-3">
                            <div className="flex justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{assignment.progress}%</span>
                            </div>
                            <Progress value={assignment.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="employees" className="space-y-6">
          {/* Employee Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEmployees.map((employee) => (
              <Card key={employee.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={employee.avatar} alt={employee.name} />
                      <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{employee.name}</h3>
                      <p className="text-sm text-gray-600">{employee.position}</p>
                      <p className="text-xs text-gray-500">{employee.department}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Workload</span>
                      <Badge className={getWorkloadColor(employee.workload)} variant="secondary">
                        {employee.workload}/10
                      </Badge>
                    </div>
                    <Progress value={employee.workload * 10} className="h-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Status</span>
                      <Badge variant={employee.status === 'available' ? 'secondary' : 'outline'}>
                        {employee.status}
                      </Badge>
                    </div>
                  </div>
                  <Button 
                    className="w-full mt-4" 
                    variant="outline"
                    onClick={() => {
                      setSelectedEmployee(employee.id);
                      setTaskDepartment(employee.department.toLowerCase());
                      setIsAssignDialogOpen(true);
                    }}
                  >
                    <Target className="h-3 w-3 mr-1" />
                    Assign Task
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="admins" className="space-y-6">
          {/* Admin Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {adminMembers.map((admin) => (
              <Card key={admin.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={admin.avatar} alt={admin.name} />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {admin.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{admin.name}</h3>
                      <p className="text-sm text-gray-600">{admin.position}</p>
                      <p className="text-xs text-gray-500">{admin.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Tasks Assigned:</span>
                      <span className="font-medium">{admin.assignedTasks}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Permissions:</span>
                      <Badge variant={admin.permissions === 'full' ? 'default' : 'secondary'}>
                        {admin.permissions}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <User className="h-3 w-3 mr-1" />
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}