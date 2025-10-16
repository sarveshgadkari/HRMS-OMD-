import { BarChart3, TrendingUp, Download, Calendar, Users, Clock, CheckSquare, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function Reports() {
  const attendanceData = {
    totalEmployees: 47,
    presentToday: 42,
    onLeave: 3,
    remote: 8,
    attendanceRate: 89.4,
    avgWorkingHours: 7.8
  };

  const taskData = {
    totalTasks: 156,
    completed: 124,
    inProgress: 23,
    overdue: 9,
    completionRate: 79.5,
    avgCompletionTime: 3.2
  };

  const productivityData = {
    teamProductivity: 85,
    individualTop: [
      { name: 'Sarah Johnson', score: 92, department: 'Engineering' },
      { name: 'Mike Chen', score: 89, department: 'Engineering' },
      { name: 'Emily Davis', score: 87, department: 'Product' }
    ]
  };

  const monthlyStats = [
    { month: 'Jan', attendance: 88, tasks: 145, productivity: 82 },
    { month: 'Feb', attendance: 91, tasks: 162, productivity: 85 },
    { month: 'Mar', attendance: 87, tasks: 178, productivity: 83 },
    { month: 'Apr', attendance: 90, tasks: 156, productivity: 87 },
    { month: 'May', attendance: 89, tasks: 189, productivity: 86 },
    { month: 'Jun', attendance: 92, tasks: 201, productivity: 89 }
  ];

  const departmentData = [
    { name: 'Engineering', employees: 15, attendance: 91, productivity: 87, tasks: 89 },
    { name: 'Product', employees: 8, attendance: 89, productivity: 85, tasks: 92 },
    { name: 'Sales', employees: 12, attendance: 88, productivity: 83, tasks: 76 },
    { name: 'Marketing', employees: 7, attendance: 90, productivity: 86, tasks: 81 },
    { name: 'HR', employees: 5, attendance: 94, productivity: 88, tasks: 85 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Comprehensive insights into team performance and productivity</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{attendanceData.totalEmployees}</p>
            <p className="text-sm text-gray-600">Total Employees</p>
            <p className="text-xs text-green-600 mt-1">+3 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-green-600">{attendanceData.attendanceRate}%</p>
            <p className="text-sm text-gray-600">Attendance Rate</p>
            <p className="text-xs text-green-600 mt-1">+2.3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <CheckSquare className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-purple-600">{taskData.completionRate}%</p>
            <p className="text-sm text-gray-600">Task Completion</p>
            <p className="text-xs text-green-600 mt-1">+5.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-orange-600">{productivityData.teamProductivity}%</p>
            <p className="text-sm text-gray-600">Team Productivity</p>
            <p className="text-xs text-green-600 mt-1">+3.2% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="attendance" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="productivity">Productivity</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
          </TabsList>
          <Select defaultValue="6months">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="attendance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Monthly Attendance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyStats.map((month, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 bg-gray-200 rounded-full h-3">
                            <div 
                              className="h-3 rounded-full bg-green-500"
                              style={{ width: `${month.attendance}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-12 text-right">{month.attendance}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today's Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Present</span>
                    <span className="font-medium text-green-600">{attendanceData.presentToday}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">On Leave</span>
                    <span className="font-medium text-yellow-600">{attendanceData.onLeave}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Remote</span>
                    <span className="font-medium text-blue-600">{attendanceData.remote}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Absent</span>
                    <span className="font-medium text-red-600">2</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-semibold text-green-600">{attendanceData.avgWorkingHours}h</p>
                    <p className="text-sm text-gray-600">Avg. Working Hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Task Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="text-sm">Completed</span>
                    </div>
                    <span className="font-medium">{taskData.completed}</span>
                  </div>
                  <Progress value={(taskData.completed / taskData.totalTasks) * 100} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span className="text-sm">In Progress</span>
                    </div>
                    <span className="font-medium">{taskData.inProgress}</span>
                  </div>
                  <Progress value={(taskData.inProgress / taskData.totalTasks) * 100} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span className="text-sm">Overdue</span>
                    </div>
                    <span className="font-medium">{taskData.overdue}</span>
                  </div>
                  <Progress value={(taskData.overdue / taskData.totalTasks) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Task Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-semibold text-green-600">{taskData.completionRate}%</p>
                  <p className="text-sm text-gray-600">Completion Rate</p>
                </div>
                
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-2xl font-semibold text-blue-600">{taskData.avgCompletionTime}</p>
                  <p className="text-sm text-gray-600">Avg. Days to Complete</p>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">This Month</h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>New Tasks Created</span>
                      <span className="font-medium">34</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tasks Completed</span>
                      <span className="font-medium">41</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Response Time</span>
                      <span className="font-medium">2.1 hours</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="productivity" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Overall Productivity Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {productivityData.teamProductivity}%
                  </div>
                  <Progress value={productivityData.teamProductivity} className="mb-4" />
                  <p className="text-sm text-gray-600">Team Average</p>
                  <p className="text-xs text-green-600 mt-1">Excellent Performance</p>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {productivityData.individualTop.map((person, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{person.name}</p>
                        <p className="text-sm text-gray-600">{person.department}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{person.score}%</p>
                        <Badge variant="secondary" className="text-xs">
                          #{index + 1}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Productivity Trends (Last 6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyStats.map((month, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 text-sm font-medium text-gray-600">{month.month}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div 
                            className="h-3 rounded-full bg-purple-500"
                            style={{ width: `${month.productivity}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-12 text-right">{month.productivity}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <div className="grid gap-4">
            {departmentData.map((dept, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                      <p className="text-sm text-gray-600">{dept.employees} employees</p>
                    </div>
                    <Badge variant="outline">{dept.name}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Attendance</span>
                        <span>{dept.attendance}%</span>
                      </div>
                      <Progress value={dept.attendance} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Productivity</span>
                        <span>{dept.productivity}%</span>
                      </div>
                      <Progress value={dept.productivity} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Task Completion</span>
                        <span>{dept.tasks}%</span>
                      </div>
                      <Progress value={dept.tasks} className="h-2" />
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