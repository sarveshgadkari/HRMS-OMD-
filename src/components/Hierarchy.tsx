import { useState } from 'react';
import { ChevronDown, ChevronRight, Users, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  phone?: string;
  image: string;
  joinDate: string;
  directReports?: Employee[];
  manager?: string;
  skills?: string[];
  location?: string;
  status: 'active' | 'on-leave' | 'remote';
}

export function Hierarchy() {
  const [expandedNodes, setExpandedNodes] = useState<number[]>([1, 2, 3]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const orgStructure: Employee = {
    id: 1,
    name: 'Nitin Sir',
    position: 'CEO & Founder',
    department: 'Executive',
    email: 'nitin@company.com',
    phone: '+1 (555) 123-4567',
    image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
    joinDate: '2020-01-15',
    location: 'New York, NY',
    status: 'active',
    skills: ['Leadership', 'Strategy', 'Business Development'],
    directReports: [
      {
        id: 2,
        name: 'Sarah Johnson',
        position: 'VP of Engineering',
        department: 'Engineering',
        email: 'sarah.johnson@company.com',
        image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
        joinDate: '2020-03-20',
        manager: 'Nitin Sir',
        location: 'San Francisco, CA',
        status: 'active',
        skills: ['Engineering Management', 'Software Architecture', 'Team Leadership'],
        directReports: [
          {
            id: 4,
            name: 'Mike Chen',
            position: 'Senior Backend Developer',
            department: 'Engineering',
            email: 'mike.chen@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2021-06-10',
            manager: 'Sarah Johnson',
            location: 'San Francisco, CA',
            status: 'active',
            skills: ['Node.js', 'Python', 'Database Design', 'API Development']
          },
          {
            id: 5,
            name: 'John Smith',
            position: 'Senior Frontend Developer',
            department: 'Engineering',
            email: 'john.smith@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2021-02-15',
            manager: 'Sarah Johnson',
            location: 'Remote',
            status: 'remote',
            skills: ['React', 'TypeScript', 'UI/UX', 'Frontend Architecture']
          },
          {
            id: 6,
            name: 'Lisa Wang',
            position: 'Mobile Developer',
            department: 'Engineering',
            email: 'lisa.wang@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2021-09-01',
            manager: 'Sarah Johnson',
            location: 'Austin, TX',
            status: 'active',
            skills: ['React Native', 'iOS', 'Android', 'Mobile UI/UX']
          }
        ]
      },
      {
        id: 3,
        name: 'Emily Davis',
        position: 'VP of Product',
        department: 'Product',
        email: 'emily.davis@company.com',
        image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
        joinDate: '2020-05-10',
        manager: 'Nitin Sir',
        location: 'New York, NY',
        status: 'active',
        skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Product Management'],
        directReports: [
          {
            id: 7,
            name: 'David Brown',
            position: 'Senior Product Manager',
            department: 'Product',
            email: 'david.brown@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2021-11-20',
            manager: 'Emily Davis',
            location: 'Chicago, IL',
            status: 'active',
            skills: ['Product Management', 'Agile', 'User Stories', 'Market Analysis']
          },
          {
            id: 8,
            name: 'Anna Martinez',
            position: 'UX Designer',
            department: 'Product',
            email: 'anna.martinez@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2022-01-15',
            manager: 'Emily Davis',
            location: 'Los Angeles, CA',
            status: 'on-leave',
            skills: ['User Experience', 'Prototyping', 'Design Systems', 'User Research']
          }
        ]
      },
      {
        id: 9,
        name: 'Robert Wilson',
        position: 'VP of Sales',
        department: 'Sales',
        email: 'robert.wilson@company.com',
        image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
        joinDate: '2020-08-01',
        manager: 'Nitin Sir',
        location: 'Boston, MA',
        status: 'active',
        skills: ['Sales Strategy', 'Client Relations', 'Business Development', 'Team Management'],
        directReports: [
          {
            id: 10,
            name: 'Jennifer Lee',
            position: 'Senior Sales Manager',
            department: 'Sales',
            email: 'jennifer.lee@company.com',
            image: 'https://images.unsplash.com/photo-1647973035166-2abf410c68b0?w=150',
            joinDate: '2021-07-12',
            manager: 'Robert Wilson',
            location: 'Boston, MA',
            status: 'active',
            skills: ['B2B Sales', 'Account Management', 'CRM', 'Lead Generation']
          }
        ]
      }
    ]
  };

  const toggleExpanded = (nodeId: number) => {
    setExpandedNodes(prev =>
      prev.includes(nodeId)
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'on-leave': return 'bg-yellow-100 text-yellow-800';
      case 'remote': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAllEmployees = (employee: Employee): Employee[] => {
    let employees = [employee];
    if (employee.directReports) {
      employee.directReports.forEach(report => {
        employees = employees.concat(getAllEmployees(report));
      });
    }
    return employees;
  };

  const allEmployees = getAllEmployees(orgStructure);
  const filteredEmployees = searchTerm
    ? allEmployees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const EmployeeNode = ({ employee, level = 0 }: { employee: Employee; level?: number }) => {
    const hasReports = employee.directReports && employee.directReports.length > 0;
    const isExpanded = expandedNodes.includes(employee.id);

    return (
      <div className="relative">
        <div className={`flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border-2 transition-all hover:shadow-md ${
          level === 0 ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50' :
          level === 1 ? 'border-green-400 bg-green-50' :
          'border-gray-200'
        }`}>
          {hasReports && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleExpanded(employee.id)}
              className="p-1 h-6 w-6"
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          )}
          
          <div className="relative">
            <Avatar className="h-12 w-12">
              <AvatarImage src={employee.image} alt={employee.name} />
              <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
              employee.status === 'active' ? 'bg-green-500' :
              employee.status === 'on-leave' ? 'bg-yellow-500' :
              employee.status === 'remote' ? 'bg-blue-500' : 'bg-gray-400'
            }`} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 truncate">{employee.name}</h3>
              <Badge className={getStatusColor(employee.status)} variant="secondary">
                {employee.status === 'on-leave' ? 'On Leave' : 
                 employee.status === 'remote' ? 'Remote' : 'Active'}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 truncate">{employee.position}</p>
            <p className="text-xs text-gray-500">{employee.department}</p>
          </div>

          <div className="flex items-center gap-2">
            {hasReports && (
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Users className="h-3 w-3" />
                <span>{employee.directReports?.length}</span>
              </div>
            )}
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedEmployee(employee)}
                >
                  View Details
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>

        {hasReports && isExpanded && (
          <div className="ml-8 mt-4 space-y-4">
            {/* Connection lines */}
            <div className="absolute left-4 top-16 w-4 border-l-2 border-gray-300" 
                 style={{ height: `${(employee.directReports?.length || 0) * 120 - 20}px` }} />
            
            {employee.directReports?.map((report, index) => (
              <div key={report.id} className="relative">
                <div className="absolute left-4 top-8 w-4 border-t-2 border-gray-300" />
                <EmployeeNode employee={report} level={level + 1} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const stats = {
    totalEmployees: allEmployees.length,
    departments: [...new Set(allEmployees.map(emp => emp.department))].length,
    activeEmployees: allEmployees.filter(emp => emp.status === 'active').length,
    remoteEmployees: allEmployees.filter(emp => emp.status === 'remote').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Organization Hierarchy</h1>
          <p className="text-gray-600">Interactive organizational chart and team structure</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{stats.totalEmployees}</p>
            <p className="text-sm text-gray-600">Total Employees</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-semibold">{stats.departments}</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{stats.departments}</p>
            <p className="text-sm text-gray-600">Departments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mb-4 mt-2" />
            <p className="text-2xl font-semibold text-green-600">{stats.activeEmployees}</p>
            <p className="text-sm text-gray-600">Active</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mb-4 mt-2" />
            <p className="text-2xl font-semibold text-blue-600">{stats.remoteEmployees}</p>
            <p className="text-sm text-gray-600">Remote</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <Input
            placeholder="Search employees by name, position, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          {searchTerm && filteredEmployees.length > 0 && (
            <div className="mt-4 space-y-2">
              <h3 className="font-medium text-gray-900">Search Results ({filteredEmployees.length})</h3>
              <div className="grid gap-2">
                {filteredEmployees.map(employee => (
                  <div key={employee.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={employee.image} alt={employee.name} />
                      <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{employee.name}</p>
                      <p className="text-sm text-gray-600">{employee.position} • {employee.department}</p>
                    </div>
                    <Badge className={getStatusColor(employee.status)} variant="secondary">
                      {employee.status === 'on-leave' ? 'On Leave' : 
                       employee.status === 'remote' ? 'Remote' : 'Active'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Organization Chart */}
      {!searchTerm && (
        <Card>
          <CardHeader>
            <CardTitle>Organization Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="min-w-max p-6">
                <EmployeeNode employee={orgStructure} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Employee Details Dialog */}
      <Dialog open={selectedEmployee !== null} onOpenChange={() => setSelectedEmployee(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Employee Details</DialogTitle>
          </DialogHeader>
          {selectedEmployee && (
            <div className="space-y-4">
              <div className="text-center">
                <Avatar className="h-20 w-20 mx-auto mb-4">
                  <AvatarImage src={selectedEmployee.image} alt={selectedEmployee.name} />
                  <AvatarFallback>{selectedEmployee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-semibold text-gray-900">{selectedEmployee.name}</h3>
                <p className="text-gray-600">{selectedEmployee.position}</p>
                <Badge className={getStatusColor(selectedEmployee.status)} variant="secondary">
                  {selectedEmployee.status === 'on-leave' ? 'On Leave' : 
                   selectedEmployee.status === 'remote' ? 'Remote' : 'Active'}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-700">{selectedEmployee.email}</span>
                </div>
                {selectedEmployee.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{selectedEmployee.phone}</span>
                  </div>
                )}
                {selectedEmployee.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{selectedEmployee.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-700">
                    Joined {new Date(selectedEmployee.joinDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {selectedEmployee.manager && (
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Reports to</p>
                  <p className="text-sm text-gray-600">{selectedEmployee.manager}</p>
                </div>
              )}

              {selectedEmployee.directReports && selectedEmployee.directReports.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Direct Reports</p>
                  <div className="space-y-1">
                    {selectedEmployee.directReports.map(report => (
                      <p key={report.id} className="text-sm text-gray-600">• {report.name}</p>
                    ))}
                  </div>
                </div>
              )}

              {selectedEmployee.skills && (
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedEmployee.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}