import { Calendar, Mail, Phone, MapPin, Edit, Camera, Award, TrendingUp, Shield, Users, Settings, FileText, DollarSign, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ProfileProps {
  userData?: any;
  userRole?: 'admin' | 'employee' | 'hr';
}

export function Profile({ userData, userRole = 'employee' }: ProfileProps) {
  // Role-specific default user data
  const getDefaultUserData = (role: string) => {
    switch (role) {
      case 'admin':
        return {
          name: 'Alex Rodriguez',
          position: 'System Administrator',
          department: 'IT Management',
          email: 'alex.rodriguez@lsu.com',
          phone: '+1 (555) 123-4567',
          location: 'New York Office',
          joinDate: '2020-01-15',
          employeeId: 'ADM-2020-001',
          manager: 'CEO - Nitin Sir',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
          skills: ['System Administration', 'Cloud Management', 'Team Leadership', 'Security', 'DevOps', 'Infrastructure'],
          bio: 'Experienced system administrator with expertise in managing enterprise-level HRMS systems and leading technical teams.',
          adminLevel: 'Super Admin',
          permissions: ['User Management', 'System Configuration', 'Data Export', 'Security Settings'],
          teamSize: 25
        };
      case 'hr':
        return {
          name: 'Sarah Chen',
          position: 'HR Manager',
          department: 'Human Resources',
          email: 'sarah.chen@lsu.com',
          phone: '+1 (555) 789-0123',
          location: 'Main Office',
          joinDate: '2019-03-10',
          employeeId: 'HR-2019-001',
          manager: 'Director - HR',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150',
          skills: ['Employee Relations', 'Payroll Management', 'Recruitment', 'Policy Development', 'Training', 'Compliance'],
          bio: 'Dedicated HR professional with 8+ years of experience in talent management, payroll systems, and employee development.',
          hrLevel: 'Senior HR Manager',
          certifications: ['SHRM-CP', 'PHR', 'Payroll Certified'],
          departmentSize: 150
        };
      default: // employee
        return {
          name: 'John Smith',
          position: 'Senior Software Engineer',
          department: 'Engineering',
          email: 'john.smith@lsu.com',
          phone: '+1 (555) 987-6543',
          location: 'Remote - San Francisco, CA',
          joinDate: '2021-02-15',
          employeeId: 'EMP-2024-001',
          manager: 'Sarah Johnson',
          image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
          skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker'],
          bio: 'Passionate software engineer with 5+ years of experience building scalable web applications. Love working with React and modern JavaScript technologies.',
        };
    }
  };

  const user = userData || getDefaultUserData(userRole);

  // Role-specific performance and document data
  const getRoleSpecificData = (role: string) => {
    switch (role) {
      case 'admin':
        return {
          performanceData: {
            overallScore: 92,
            goals: [
              { title: 'Implement new security protocols', progress: 85, deadline: '2024-12-15' },
              { title: 'Upgrade system infrastructure', progress: 100, deadline: '2024-11-30' },
              { title: 'Train new admin team members', progress: 70, deadline: '2024-12-31' }
            ],
            achievements: [
              { title: 'Security Excellence Award', date: '2024-09-01', description: 'Implemented advanced security measures' },
              { title: 'System Optimization', date: '2024-07-20', description: 'Reduced system downtime by 95%' }
            ]
          },
          documents: [
            { name: 'Admin Access Agreement', type: 'PDF', size: '2.1 MB', date: '2020-01-15' },
            { name: 'Security Clearance Certificate', type: 'PDF', size: '1.5 MB', date: '2024-01-01' },
            { name: 'System Configuration Manual', type: 'PDF', size: '3.2 MB', date: '2024-06-15' },
            { name: 'Annual Admin Review 2024', type: 'PDF', size: '2.0 MB', date: '2024-01-15' }
          ]
        };
      case 'hr':
        return {
          performanceData: {
            overallScore: 88,
            goals: [
              { title: 'Complete payroll system upgrade', progress: 90, deadline: '2024-12-10' },
              { title: 'Implement new onboarding process', progress: 100, deadline: '2024-11-25' },
              { title: 'Develop employee wellness program', progress: 65, deadline: '2024-12-31' }
            ],
            achievements: [
              { title: 'HR Excellence Award', date: '2024-08-01', description: 'Outstanding employee satisfaction scores' },
              { title: 'Process Innovation', date: '2024-06-15', description: 'Streamlined recruitment process by 40%' }
            ]
          },
          documents: [
            { name: 'HR Policy Manual', type: 'PDF', size: '4.2 MB', date: '2024-01-01' },
            { name: 'Payroll Certification', type: 'PDF', size: '1.8 MB', date: '2024-03-15' },
            { name: 'Employee Handbook Template', type: 'DOCX', size: '2.5 MB', date: '2024-08-01' },
            { name: 'Compliance Training Certificate', type: 'PDF', size: '1.2 MB', date: '2024-05-20' }
          ]
        };
      default: // employee
        return {
          performanceData: {
            overallScore: 85,
            goals: [
              { title: 'Complete React certification', progress: 75, deadline: '2024-12-30' },
              { title: 'Lead team project', progress: 100, deadline: '2024-11-15' },
              { title: 'Mentor junior developers', progress: 60, deadline: '2024-12-31' }
            ],
            achievements: [
              { title: 'Employee of the Month', date: '2024-10-01', description: 'Outstanding performance in Q3' },
              { title: 'Innovation Award', date: '2024-08-15', description: 'Led development of new dashboard feature' }
            ]
          },
          documents: [
            { name: 'Employment Contract', type: 'PDF', size: '2.4 MB', date: '2021-02-15' },
            { name: 'Performance Review 2024', type: 'PDF', size: '1.8 MB', date: '2024-01-15' },
            { name: 'Tax Documents', type: 'ZIP', size: '1.2 MB', date: '2024-01-31' }
          ]
        };
    }
  };

  const roleData = getRoleSpecificData(userRole);
  const performanceData = roleData?.performanceData || { overallScore: 0, goals: [], achievements: [] };
  const documents = roleData?.documents || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {userRole === 'admin' ? 'Admin Profile' : userRole === 'hr' ? 'HR Profile' : 'Employee Profile'}
          </h1>
          <p className="text-gray-600">
            {userRole === 'admin' 
              ? 'Manage your administrative settings and system access' 
              : userRole === 'hr' 
              ? 'Manage your HR credentials and department information'
              : 'Manage your personal information and settings'
            }
          </p>
        </div>
        <Button>
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="text-center md:text-left">
              <div className="relative inline-block">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={user.image} alt={user.name} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <Button size="sm" variant="outline" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0">
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-2xl font-semibold text-gray-900">{user.name}</h2>
                  {userRole === 'admin' && (
                    <Badge variant="default" className="bg-blue-600">
                      <Shield className="h-3 w-3 mr-1" />
                      Admin
                    </Badge>
                  )}
                  {userRole === 'hr' && (
                    <Badge variant="destructive" className="bg-green-600">
                      <Users className="h-3 w-3 mr-1" />
                      HR
                    </Badge>
                  )}
                </div>
                <p className="text-lg text-gray-600">{user.position}</p>
                <p className="text-sm text-gray-500">
                  {user.department} • {userRole === 'admin' ? 'Admin ID' : userRole === 'hr' ? 'HR ID' : 'Employee ID'}: {user.employeeId}
                </p>
                {userRole === 'admin' && user.adminLevel && (
                  <p className="text-sm text-blue-600 font-medium">Access Level: {user.adminLevel}</p>
                )}
                {userRole === 'hr' && user.hrLevel && (
                  <p className="text-sm text-green-600 font-medium">HR Level: {user.hrLevel}</p>
                )}
              </div>
              
              <p className="text-gray-700 max-w-2xl">{user.bio}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="skills">{userRole === 'admin' ? 'Permissions' : userRole === 'hr' ? 'Certifications' : 'Skills'}</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          {userRole === 'admin' && <TabsTrigger value="system">System Access</TabsTrigger>}
          {userRole === 'hr' && <TabsTrigger value="hr-tools">HR Tools</TabsTrigger>}
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Overall Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Overall Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {performanceData?.overallScore || 0}%
                  </div>
                  <Progress value={performanceData?.overallScore || 0} className="mb-2" />
                  <p className="text-sm text-gray-600">Excellent Performance</p>
                </div>
              </CardContent>
            </Card>

            {/* Goals Progress */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Current Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {(performanceData?.goals || []).map((goal, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-gray-900">{goal.title}</p>
                        <span className="text-sm text-gray-500">Due: {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'TBD'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={goal.progress} className="flex-1" />
                        <span className="text-sm font-medium">{goal.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-600" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(performanceData?.achievements || []).map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <Award className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{achievement.date ? new Date(achievement.date).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          {userRole === 'admin' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    Admin Permissions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(user.permissions || []).map((permission, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg border border-blue-200">
                        <Shield className="h-4 w-4 text-blue-600" />
                        <span className="font-medium text-gray-900">{permission}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Technical Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {(user.skills || []).map((skill, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="pt-4 space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>System Administration</span>
                        <span>Expert</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Security Management</span>
                        <span>Expert</span>
                      </div>
                      <Progress value={90} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Team Leadership</span>
                        <span>Advanced</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : userRole === 'hr' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-green-600" />
                    HR Certifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {(user.certifications || []).map((cert, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                        <Award className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-gray-900">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>HR Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(user.skills || []).map((skill, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Employee Relations</span>
                        <span>Expert</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Payroll Management</span>
                        <span>Expert</span>
                      </div>
                      <Progress value={88} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Compliance</span>
                        <span>Advanced</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Technical Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Current Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {(user.skills || []).map((skill, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Skill Development</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Frontend Development</span>
                          <span>Expert</span>
                        </div>
                        <Progress value={90} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Backend Development</span>
                          <span>Advanced</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Cloud Technologies</span>
                          <span>Intermediate</span>
                        </div>
                        <Progress value={60} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                {userRole === 'admin' ? 'Administrative Documents' : userRole === 'hr' ? 'HR Documents' : 'Personal Documents'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(documents || []).map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        userRole === 'admin' ? 'bg-blue-100' : userRole === 'hr' ? 'bg-green-100' : 'bg-blue-100'
                      }`}>
                        <span className={`font-medium text-xs ${
                          userRole === 'admin' ? 'text-blue-600' : userRole === 'hr' ? 'text-green-600' : 'text-blue-600'
                        }`}>
                          {doc.type}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{doc.name}</p>
                        <p className="text-sm text-gray-500">{doc.size} • {new Date(doc.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {userRole === 'admin' && (
          <TabsContent value="system" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-600" />
                    System Access
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium text-gray-900">Database Access</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium text-gray-900">Admin Panel</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <span className="font-medium text-gray-900">System Configuration</span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <span className="font-medium text-gray-900">Server Management</span>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Limited</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Team Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-1">{user.teamSize || 25}</div>
                      <p className="text-sm text-gray-600">Team Members</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Active Users</span>
                        <span className="text-sm font-medium">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Admin Users</span>
                        <span className="text-sm font-medium">6</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">HR Users</span>
                        <span className="text-sm font-medium">3</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        {userRole === 'hr' && (
          <TabsContent value="hr-tools" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    HR Management Access
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900">Salary Management</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                      <FileText className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900">Appointment Letters</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                      <FileText className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900">Salary Slips</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                      <Building2 className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900">Invoice Management</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-200">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-gray-900">Petty Cash Management</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    Department Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-1">{user.departmentSize || 150}</div>
                      <p className="text-sm text-gray-600">Employees Managed</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Active Employees</span>
                        <span className="text-sm font-medium">142</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">New Hires (This Month)</span>
                        <span className="text-sm font-medium">8</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Pending Reviews</span>
                        <span className="text-sm font-medium">12</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}

        <TabsContent value="settings" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Email notifications for task assignments</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Push notifications for messages</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Weekly performance reports</span>
                  </label>
                  
                  {userRole === 'admin' && (
                    <>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">System alerts and security notifications</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">User activity reports</span>
                      </label>
                    </>
                  )}
                  
                  {userRole === 'hr' && (
                    <>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Payroll processing notifications</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">Employee milestone alerts</span>
                      </label>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Show online status to team members</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Allow direct messages from team</span>
                  </label>
                  
                  {userRole === 'admin' && (
                    <>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Two-factor authentication</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">Session timeout after 30 minutes</span>
                      </label>
                    </>
                  )}
                  
                  {userRole === 'hr' && (
                    <>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Secure document access logging</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">Salary data encryption</span>
                      </label>
                    </>
                  )}
                </div>
                
                <div className="pt-4 border-t space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    Change Password
                  </Button>
                  {userRole !== 'employee' && (
                    <Button variant="outline" size="sm" className="w-full">
                      {userRole === 'admin' ? 'Download Admin Activity Log' : 'Download HR Activity Log'}
                    </Button>
                  )}
                  <Button variant="destructive" size="sm" className="w-full">
                    {userRole === 'admin' ? 'Deactivate Admin Account' : userRole === 'hr' ? 'Deactivate HR Account' : 'Delete Account'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}