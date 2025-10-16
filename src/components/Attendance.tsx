import { useState, useEffect } from 'react';
import { Clock, Calendar, TrendingUp, MapPin, Coffee, Timer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { attendanceService, Attendance } from '../services/dataService';
import { toast } from 'sonner';

export function Attendance() {
  const [isClocked, setIsClocked] = useState(false);
  const [clockInTime, setClockInTime] = useState<Date | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [attendanceRecords, setAttendanceRecords] = useState<Attendance[]>([]);
  const [todayAttendance, setTodayAttendance] = useState<Attendance | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load attendance data
  useEffect(() => {
    const loadAttendanceData = async () => {
      try {
        setIsLoading(true);
        // For now, we'll load all attendance records
        // In a real app, you'd get the current user ID from context
        const records = await attendanceService.getAllAttendance();
        setAttendanceRecords(records);
        
        // Get today's attendance (you'd use actual user ID in real app)
        const today = await attendanceService.getTodayAttendance('current-user-id');
        setTodayAttendance(today);
        
        if (today && today.clock_in) {
          setIsClocked(true);
          setClockInTime(new Date(`${today.date}T${today.clock_in}`));
        }
      } catch (error) {
        console.error('Error loading attendance data:', error);
        toast.error('Failed to load attendance data');
      } finally {
        setIsLoading(false);
      }
    };

    loadAttendanceData();
  }, []);

  const handleClockToggle = async () => {
    try {
      if (!isClocked) {
        // Clock in
        const currentUser = 'current-user-id'; // In real app, get from auth context
        await attendanceService.clockIn(currentUser);
        setClockInTime(new Date());
        setIsClocked(true);
        toast.success('Clocked in successfully!');
      } else {
        // Clock out
        const currentUser = 'current-user-id'; // In real app, get from auth context
        await attendanceService.clockOut(currentUser);
        setIsClocked(false);
        setClockInTime(null);
        toast.success('Clocked out successfully!');
      }
    } catch (error) {
      console.error('Error toggling clock:', error);
      toast.error('Failed to update attendance');
    }
  };

  const getWorkingHours = () => {
    if (!clockInTime) return '0:00';
    const now = new Date();
    const diff = now.getTime() - clockInTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}:${minutes.toString().padStart(2, '0')}`;
  };

  const todayStats = {
    clockIn: isClocked ? clockInTime?.toLocaleTimeString() : '--:--',
    clockOut: '--:--',
    totalHours: isClocked ? getWorkingHours() : '0:00',
    breaks: '0:30',
    status: isClocked ? 'Working' : 'Not Clocked In'
  };

  const weeklyData = [
    { day: 'Mon', hours: 8.5, status: 'present' },
    { day: 'Tue', hours: 8.0, status: 'present' },
    { day: 'Wed', hours: 7.5, status: 'present' },
    { day: 'Thu', hours: 8.2, status: 'present' },
    { day: 'Fri', hours: isClocked ? parseFloat(getWorkingHours().replace(':', '.')) : 0, status: isClocked ? 'working' : 'absent' },
    { day: 'Sat', hours: 0, status: 'weekend' },
    { day: 'Sun', hours: 0, status: 'weekend' }
  ];

  const monthlyStats = {
    totalWorkingDays: 22,
    presentDays: 18,
    absentDays: 1,
    lateDays: 3,
    totalHours: 156.5,
    averageHours: 8.7
  };

  const leaveRequests = [
    { id: 1, type: 'Annual Leave', dates: 'Dec 23-25', status: 'approved', days: 3 },
    { id: 2, type: 'Sick Leave', dates: 'Dec 18', status: 'pending', days: 1 },
    { id: 3, type: 'Personal Leave', dates: 'Dec 30', status: 'approved', days: 1 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Attendance Management</h1>
          <p className="text-gray-600">Track your time and manage attendance</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Today's Date</p>
          <p className="text-lg font-medium">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Clock In/Out Section */}
      <Card className="bg-gradient-to-br from-blue-50 to-green-50">
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-lg">
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Current Time: {new Date().toLocaleTimeString()}
              </h2>
              <p className="text-gray-600">
                Status: <Badge variant={isClocked ? "default" : "secondary"}>{todayStats.status}</Badge>
              </p>
            </div>

            {isClocked && (
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <p className="text-sm text-gray-600">Working for</p>
                <p className="text-3xl font-bold text-green-600">{getWorkingHours()}</p>
                <p className="text-sm text-gray-500">Started at {clockInTime?.toLocaleTimeString()}</p>
              </div>
            )}

            <Button 
              size="lg" 
              className={`px-8 py-4 text-lg ${isClocked ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
              onClick={handleClockToggle}
            >
              {isClocked ? (
                <>
                  <Timer className="h-5 w-5 mr-2" />
                  Clock Out
                </>
              ) : (
                <>
                  <Clock className="h-5 w-5 mr-2" />
                  Clock In
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              Office Location Detected
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Clock In</p>
            <p className="text-xl font-semibold">{todayStats.clockIn}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Timer className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Total Hours</p>
            <p className="text-xl font-semibold">{todayStats.totalHours}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Coffee className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Break Time</p>
            <p className="text-xl font-semibold">{todayStats.breaks}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Productivity</p>
            <p className="text-xl font-semibold">85%</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reports" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="leave">Leave Requests</TabsTrigger>
          </TabsList>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Hours Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Weekly Hours Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyData.map((day, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                day.status === 'working' ? 'bg-blue-500' :
                                day.status === 'present' ? 'bg-green-500' :
                                day.status === 'weekend' ? 'bg-gray-400' : 'bg-red-500'
                              }`}
                              style={{ width: `${(day.hours / 8) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-12 text-right">{day.hours}h</span>
                        </div>
                        <Badge 
                          variant="outline" 
                          size="sm"
                          className={
                            day.status === 'working' ? 'border-blue-500 text-blue-700' :
                            day.status === 'present' ? 'border-green-500 text-green-700' :
                            day.status === 'weekend' ? 'border-gray-500 text-gray-700' : 'border-red-500 text-red-700'
                          }
                        >
                          {day.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Monthly Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Working Days</span>
                    <span className="font-medium">{monthlyStats.totalWorkingDays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Present Days</span>
                    <span className="font-medium text-green-600">{monthlyStats.presentDays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Absent Days</span>
                    <span className="font-medium text-red-600">{monthlyStats.absentDays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Late Days</span>
                    <span className="font-medium text-orange-600">{monthlyStats.lateDays}</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Hours</span>
                      <span className="font-medium">{monthlyStats.totalHours}h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Average/Day</span>
                      <span className="font-medium">{monthlyStats.averageHours}h</span>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Attendance Rate</span>
                      <span>{Math.round((monthlyStats.presentDays / monthlyStats.totalWorkingDays) * 100)}%</span>
                    </div>
                    <Progress value={(monthlyStats.presentDays / monthlyStats.totalWorkingDays) * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="leave" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Leave Requests</h3>
            <Button>Request Leave</Button>
          </div>
          
          <div className="grid gap-4">
            {leaveRequests.map((request) => (
              <Card key={request.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Calendar className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="font-medium">{request.type}</p>
                        <p className="text-sm text-gray-600">{request.dates} ({request.days} day{request.days > 1 ? 's' : ''})</p>
                      </div>
                    </div>
                    <Badge 
                      variant={request.status === 'approved' ? 'default' : request.status === 'pending' ? 'secondary' : 'destructive'}
                    >
                      {request.status}
                    </Badge>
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