import { useState, useEffect } from 'react';
import { Plus, Filter, Search, Calendar, User, Flag, Clock, MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { taskService, Task } from '../services/dataService';
import { toast } from 'sonner';

export function Tasks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from database
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        const tasksData = await taskService.getAllTasks();
        setTasks(tasksData);
      } catch (error) {
        console.error('Error loading tasks:', error);
        toast.error('Failed to load tasks');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const mockTasks: Task[] = [
    {
      id: 1,
      title: 'Update user authentication system',
      description: 'Implement OAuth 2.0 and improve security measures',
      status: 'in-progress',
      priority: 'high',
      assignee: 'John Smith',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-20',
      tags: ['Backend', 'Security'],
      attachments: 3
    },
    {
      id: 2,
      title: 'Design new dashboard layout',
      description: 'Create wireframes and mockups for the new dashboard',
      status: 'pending',
      priority: 'medium',
      assignee: 'Sarah Johnson',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-22',
      tags: ['Design', 'UI/UX']
    },
    {
      id: 3,
      title: 'Code review and testing',
      description: 'Review pull requests and perform integration testing',
      status: 'completed',
      priority: 'low',
      assignee: 'Mike Chen',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-18',
      tags: ['Testing', 'QA']
    },
    {
      id: 4,
      title: 'API documentation update',
      description: 'Update API documentation with new endpoints',
      status: 'pending',
      priority: 'medium',
      assignee: 'Emily Davis',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-25',
      tags: ['Documentation']
    },
    {
      id: 5,
      title: 'Database optimization',
      description: 'Optimize database queries for better performance',
      status: 'in-progress',
      priority: 'high',
      assignee: 'John Smith',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-21',
      tags: ['Database', 'Performance']
    },
    {
      id: 6,
      title: 'Mobile app bug fixes',
      description: 'Fix reported bugs in the mobile application',
      status: 'completed',
      priority: 'high',
      assignee: 'Lisa Wang',
      assigneeImage: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
      dueDate: '2024-12-19',
      tags: ['Mobile', 'Bug Fix']
    }
  ];

  const filteredTasks = mockTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter(task => task.status === status);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const TaskCard = ({ task }: { task: Task }) => (
    <Card className="mb-3 hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 mb-1">{task.title}</h4>
              <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Edit Task</DropdownMenuItem>
                <DropdownMenuItem>Assign to</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">Delete Task</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex flex-wrap gap-1">
            {task.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={task.assigneeImage} alt={task.assignee} />
                <AvatarFallback>{task.assignee.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <span className="text-xs text-gray-600">{task.assignee}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                <Flag className="h-3 w-3 mr-1" />
                {task.priority}
              </Badge>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(task.dueDate).toLocaleDateString()}
            </div>
            {task.attachments && (
              <div className="flex items-center gap-1">
                📎 {task.attachments}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const taskStats = {
    total: mockTasks.length,
    pending: getTasksByStatus('pending').length,
    inProgress: getTasksByStatus('in-progress').length,
    completed: getTasksByStatus('completed').length,
    overdue: mockTasks.filter(task => new Date(task.dueDate) < new Date() && task.status !== 'completed').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Task Management</h1>
          <p className="text-gray-600">Track and manage your team's tasks</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Task
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-gray-900">{taskStats.total}</p>
            <p className="text-sm text-gray-600">Total Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-gray-600">{taskStats.pending}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-blue-600">{taskStats.inProgress}</p>
            <p className="text-sm text-gray-600">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-green-600">{taskStats.completed}</p>
            <p className="text-sm text-gray-600">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-red-600">{taskStats.overdue}</p>
            <p className="text-sm text-gray-600">Overdue</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="board" className="space-y-4">
        <TabsList>
          <TabsTrigger value="board">Board View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pending Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-gray-400" />
                <h3 className="font-semibold text-gray-700">Pending</h3>
                <Badge variant="secondary">{getTasksByStatus('pending').length}</Badge>
              </div>
              <div className="space-y-3">
                {getTasksByStatus('pending').map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>

            {/* In Progress Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <h3 className="font-semibold text-gray-700">In Progress</h3>
                <Badge variant="secondary">{getTasksByStatus('in-progress').length}</Badge>
              </div>
              <div className="space-y-3">
                {getTasksByStatus('in-progress').map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>

            {/* Completed Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <h3 className="font-semibold text-gray-700">Completed</h3>
                <Badge variant="secondary">{getTasksByStatus('completed').length}</Badge>
              </div>
              <div className="space-y-3">
                {getTasksByStatus('completed').map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <div className="space-y-3">
            {filteredTasks.map(task => (
              <Card key={task.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium text-gray-900">{task.title}</h4>
                        <Badge className={getStatusColor(task.status)}>
                          {task.status.replace('-', ' ')}
                        </Badge>
                        <Badge className={`${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {task.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={task.assigneeImage} alt={task.assignee} />
                          <AvatarFallback>{task.assignee.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600">{task.assignee}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}