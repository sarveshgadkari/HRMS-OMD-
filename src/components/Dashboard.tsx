import { Clock, CheckSquare, MessageSquare, Users, TrendingUp, Calendar, Bell, FileSpreadsheet, Download, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import exampleImage from 'figma:asset/dbe2d21eda65239e8fd9df81338590ff04491f3f.png';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';
import { profileService, taskService, attendanceService } from '../services/dataService';
import { seedSampleData, checkSampleDataExists } from '../services/sampleData';

interface DashboardProps {
	userRole: 'admin' | 'employee' | 'hr';
	userData: any;
	onSectionChange: (section: string) => void;
}

export function Dashboard({ userRole, userData, onSectionChange }: DashboardProps) {
	const currentTime = new Date().toLocaleString();
	const isWorking = new Date().getHours() >= 9 && new Date().getHours() < 18;
	
	// State for real data
	const [dashboardStats, setDashboardStats] = useState({
		totalEmployees: 0,
		presentToday: 0,
		pendingTasks: 0,
		activeProjects: 0
	});
	const [recentTasks, setRecentTasks] = useState([]);
	const [recentAttendance, setRecentAttendance] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [hasSampleData, setHasSampleData] = useState(false);

	// Load dashboard data
	useEffect(() => {
		const loadDashboardData = async () => {
			try {
				setIsLoading(true);
				
				// Check if sample data exists
				const sampleDataExists = await checkSampleDataExists();
				setHasSampleData(sampleDataExists);
				
				const [stats, tasks, attendance] = await Promise.all([
					profileService.getDashboardStats(),
					taskService.getAllTasks(),
					attendanceService.getAllAttendance()
				]);
				
				setDashboardStats(stats);
				setRecentTasks(tasks.slice(0, 5)); // Show only 5 recent tasks
				setRecentAttendance(attendance.slice(0, 5)); // Show only 5 recent attendance records
			} catch (error) {
				console.error('Error loading dashboard data:', error);
				toast.error('Failed to load dashboard data');
			} finally {
				setIsLoading(false);
			}
		};

		loadDashboardData();
	}, []);

	// Function to seed sample data
	const handleSeedData = async () => {
		try {
			toast.info('Seeding sample data...');
			const success = await seedSampleData();
			if (success) {
				toast.success('Sample data seeded successfully!');
				setHasSampleData(true);
				// Reload dashboard data
				window.location.reload();
			} else {
				toast.error('Failed to seed sample data');
			}
		} catch (error) {
			console.error('Error seeding data:', error);
			toast.error('Failed to seed sample data');
		}
	};

	// Quick export function for admin users
	const quickExportData = async () => {
		if (userRole !== 'admin') return;
		
		try {
			toast.success('Exporting data to Google Sheets format...');
			
			const summaryData = [
				{ metric: 'Total Employees', value: dashboardStats.totalEmployees, date: new Date().toLocaleDateString() },
				{ metric: 'Present Today', value: dashboardStats.presentToday, date: new Date().toLocaleDateString() },
				{ metric: 'Pending Tasks', value: dashboardStats.pendingTasks, date: new Date().toLocaleDateString() },
				{ metric: 'Active Projects', value: dashboardStats.activeProjects, date: new Date().toLocaleDateString() },
				{ metric: 'System Health', value: 98, date: new Date().toLocaleDateString() }
			];

		const csvContent = [
			'Metric,Value,Date',
			...summaryData.map(row => `${row.metric},${row.value},${row.date}`)
		].join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
		const link = document.createElement('a');
		link.href = URL.createObjectURL(blob);
		link.download = `LSU_Dashboard_Summary_${new Date().toISOString().split('T')[0]}.csv`;
		link.style.display = 'none';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		
		setTimeout(() => {
			toast.success('Dashboard summary exported! Ready for Google Sheets');
		}, 1000);
		} catch (error) {
			console.error('Export error:', error);
			toast.error('Failed to export dashboard summary');
		}
	};

	const quickStats = userRole === 'admin' 
		? [
				{ title: 'Total Employees', value: dashboardStats.totalEmployees.toString(), change: '+3', icon: Users, color: 'text-blue-600' },
				{ title: 'Present Today', value: dashboardStats.presentToday.toString(), change: `${Math.round((dashboardStats.presentToday / dashboardStats.totalEmployees) * 100)}%`, icon: Clock, color: 'text-green-600' },
				{ title: 'Pending Tasks', value: dashboardStats.pendingTasks.toString(), change: '-5', icon: CheckSquare, color: 'text-orange-600' },
				{ title: 'Active Projects', value: dashboardStats.activeProjects.toString(), change: '+7', icon: MessageSquare, color: 'text-purple-600' }
			]
		: [
				{ title: 'Work Hours', value: '6.5h', change: 'Today', icon: Clock, color: 'text-blue-600' },
				{ title: 'Tasks Done', value: '8/12', change: '67%', icon: CheckSquare, color: 'text-green-600' },
				{ title: 'Messages', value: '14', change: 'Unread', icon: MessageSquare, color: 'text-orange-600' },
				{ title: 'Team Size', value: '12', change: 'Members', icon: Users, color: 'text-purple-600' }
			];

	const recentNotifications = [
		{ id: 1, type: 'task', title: 'New task assigned: Update user dashboard', time: '2 min ago', priority: 'high' },
		{ id: 2, type: 'message', title: 'Sarah sent you a message', time: '15 min ago', priority: 'medium' },
		{ id: 3, type: 'system', title: 'Weekly report is ready', time: '1 hour ago', priority: 'low' },
		{ id: 4, type: 'leave', title: 'Leave request approved', time: '2 hours ago', priority: 'medium' }
	];

	const upcomingTasks = [
		{ id: 1, title: 'Complete project documentation', deadline: 'Today, 6:00 PM', priority: 'high' },
		{ id: 2, title: 'Review pull request #234', deadline: 'Tomorrow, 10:00 AM', priority: 'medium' },
		{ id: 3, title: 'Team meeting preparation', deadline: 'Tomorrow, 2:00 PM', priority: 'low' }
	];

	return (
		<div className="space-y-6">
			{/* Welcome Header */}
			<div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-6 text-white relative overflow-hidden">
				{/* Logo watermark */}
				<div className="absolute top-4 right-4 opacity-20">
					<img 
						src={exampleImage} 
						alt="LSU Logo"
						className="h-12 w-auto filter brightness-200"
					/>
				</div>
				
				<div className="flex items-center justify-between relative z-10">
					<div>
						<h1 className="text-2xl font-semibold mb-1">
							Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {userData?.name?.split(' ')[0] || 'User'}!
						</h1>
						<p className="text-blue-100">
							{userRole === 'admin' 
								? "Here's what's happening at Life & Startup Universe today." 
								: "Ready to tackle your tasks for today?"
							}
						</p>
						<p className="text-blue-200 text-sm mt-1">
							{userData?.position} • {userData?.department}
						</p>
					</div>
					<div className="text-right">
						<p className="text-blue-100 text-sm">Current Time</p>
						<p className="text-lg font-medium">{currentTime.split(',')[1]}</p>
						<Badge variant={isWorking ? "secondary" : "outline"} className="mt-1 bg-white/20 text-white border-white/30">
							{isWorking ? 'Working Hours' : 'Off Hours'}
						</Badge>
						{!hasSampleData && (
							<Button 
								onClick={handleSeedData}
								className="mt-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
								size="sm"
							>
								Seed Sample Data
							</Button>
						)}
					</div>
				</div>
			</div>

			{/* Quick Stats */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
				{quickStats.map((stat, index) => {
					const Icon = stat.icon;
					return (
						<Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
							<CardContent className="p-6">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm text-gray-600 mb-1">{stat.title}</p>
										<p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
										<p className="text-sm text-gray-500">{stat.change}</p>
									</div>
									<div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
										<Icon className="h-6 w-6" />
									</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Quick Actions */}
				<Card className="lg:col-span-1">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<TrendingUp className="h-5 w-5 text-blue-600" />
							Quick Actions
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3">
						<Button 
							className="w-full justify-start gap-2"
							variant="outline"
							onClick={() => onSectionChange('attendance')}
						>
							<Clock className="h-4 w-4" />
							{isWorking ? 'Clock Out' : 'Clock In'}
						</Button>
						<Button 
							className="w-full justify-start gap-2"
							variant="outline"
							onClick={() => onSectionChange('tasks')}
						>
							<CheckSquare className="h-4 w-4" />
							View Tasks
						</Button>
						<Button 
							className="w-full justify-start gap-2"
							variant="outline"
							onClick={() => onSectionChange('chat')}
						>
							<MessageSquare className="h-4 w-4" />
							Open Chat
						</Button>
						<Button 
							className="w-full justify-start gap-2"
							variant="outline"
							onClick={() => onSectionChange('hierarchy')}
						>
							<Users className="h-4 w-4" />
							View Team
						</Button>
					</CardContent>
				</Card>

				{/* Recent Notifications */}
				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle className="flex items:center gap-2">
							<Bell className="h-5 w-5 text-orange-600" />
							Recent Notifications
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							{recentNotifications.map((notification) => (
								<div key={notification.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
									<div className={`w-2 h-2 rounded-full ${
										notification.priority === 'high' ? 'bg-red-500' :
										notification.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
									}`} />
									<div className="flex-1 min-w-0">
										<p className="text-sm font-medium text-gray-900 truncate">{notification.title}</p>
										<p className="text-xs text-gray-500">{notification.time}</p>
									</div>
									<Badge variant="outline" size="sm">
										{notification.type}
									</Badge>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Upcoming Tasks and Progress */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Calendar className="h-5 w-5 text-green-600" />
							Upcoming Tasks
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							{upcomingTasks.map((task) => (
								<div key={task.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100">
									<div className={`w-3 h-3 rounded-full ${
										task.priority === 'high' ? 'bg-red-500' :
										task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
									}`} />
									<div className="flex-1 min-w-0">
										<p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
										<p className="text-xs text-gray-500">{task.deadline}</p>
									</div>
								</div>
							))}
						</div>
						<Button 
							className="w-full mt-4" 
							variant="outline"
							onClick={() => onSectionChange('tasks')}
						>
							View All Tasks
						</Button>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Today's Progress</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div>
							<div className="flex justify-between text-sm mb-2">
								<span>Tasks Completed</span>
								<span>8/12</span>
							</div>
							<Progress value={67} className="h-2" />
						</div>
						<div>
							<div className="flex justify-between text-sm mb-2">
								<span>Work Hours</span>
								<span>6.5/8</span>
							</div>
							<Progress value={81} className="h-2" />
						</div>
						<div>
							<div className="flex justify-between text-sm mb-2">
								<span>Messages Replied</span>
								<span>12/14</span>
							</div>
							<Progress value={86} className="h-2" />
						</div>
						<div className="pt-4 border-t">
							<p className="text-sm text-gray-600">Overall Productivity</p>
							<p className="text-2xl font-semibold text-green-600">78%</p>
							<p className="text-xs text-gray-500">Great job today!</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}