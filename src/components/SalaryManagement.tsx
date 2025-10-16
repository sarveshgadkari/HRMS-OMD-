import { useState } from 'react';
import { 
  DollarSign, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Edit,
  Eye,
  Calendar,
  User,
  CreditCard
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface SalaryManagementProps {
  userData: any;
}

export function SalaryManagement({ userData }: SalaryManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('2025-01');
  const [isProcessingSalary, setIsProcessingSalary] = useState(false);

  // Mock salary data
  const salaryData = [
    {
      id: 'EMP-001',
      name: 'John Smith',
      position: 'Software Engineer',
      department: 'Engineering',
      basicSalary: 75000,
      allowances: 15000,
      deductions: 8500,
      netSalary: 81500,
      status: 'processed',
      processedDate: '2025-01-01'
    },
    {
      id: 'EMP-002',
      name: 'Sarah Johnson',
      position: 'UI/UX Designer',
      department: 'Design',
      basicSalary: 65000,
      allowances: 12000,
      deductions: 7200,
      netSalary: 69800,
      status: 'processed',
      processedDate: '2025-01-01'
    },
    {
      id: 'EMP-003',
      name: 'Mike Chen',
      position: 'Backend Developer',
      department: 'Engineering',
      basicSalary: 80000,
      allowances: 16000,
      deductions: 9600,
      netSalary: 86400,
      status: 'pending',
      processedDate: null
    },
    {
      id: 'EMP-004',
      name: 'Emily Davis',
      position: 'Product Manager',
      department: 'Product',
      basicSalary: 95000,
      allowances: 20000,
      deductions: 12000,
      netSalary: 103000,
      status: 'processed',
      processedDate: '2025-01-01'
    },
    {
      id: 'EMP-005',
      name: 'Lisa Wang',
      position: 'Mobile Developer',
      department: 'Engineering',
      basicSalary: 72000,
      allowances: 14000,
      deductions: 8000,
      netSalary: 78000,
      status: 'pending',
      processedDate: null
    }
  ];

  const salaryBreakdown = {
    totalBasicSalary: 387000,
    totalAllowances: 77000,
    totalDeductions: 45300,
    totalNetSalary: 418700,
    employeesProcessed: 3,
    employeesPending: 2
  };

  const filteredData = salaryData.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProcessSalary = (employeeId: string) => {
    setIsProcessingSalary(true);
    setTimeout(() => {
      setIsProcessingSalary(false);
      toast.success(`Salary processed successfully for ${employeeId}`);
    }, 2000);
  };

  const handleBulkProcess = () => {
    setIsProcessingSalary(true);
    setTimeout(() => {
      setIsProcessingSalary(false);
      toast.success('Bulk salary processing completed successfully!');
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processed': return 'default';
      case 'pending': return 'destructive';
      case 'reviewing': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
          <p className="text-gray-600 mt-1">Manage employee salaries and payroll processing</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Payroll
          </Button>
          <Button size="sm" onClick={handleBulkProcess} disabled={isProcessingSalary}>
            <CreditCard className="h-4 w-4 mr-2" />
            {isProcessingSalary ? 'Processing...' : 'Process All'}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">₹{salaryBreakdown.totalNetSalary.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Net Salary</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <User className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{salaryBreakdown.employeesProcessed}</p>
                <p className="text-sm text-gray-600">Processed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{salaryBreakdown.employeesPending}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">₹{salaryBreakdown.totalAllowances.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Allowances</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025-01">January 2025</SelectItem>
                <SelectItem value="2024-12">December 2024</SelectItem>
                <SelectItem value="2024-11">November 2024</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Salary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Employee Salary Details</CardTitle>
          <CardDescription>
            Manage and process employee salaries for {selectedMonth}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Basic Salary</TableHead>
                  <TableHead>Allowances</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{employee.name}</p>
                        <p className="text-sm text-gray-600">{employee.id}</p>
                      </div>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>₹{employee.basicSalary.toLocaleString()}</TableCell>
                    <TableCell>₹{employee.allowances.toLocaleString()}</TableCell>
                    <TableCell>₹{employee.deductions.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold">₹{employee.netSalary.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(employee.status)}>
                        {employee.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        {employee.status === 'pending' && (
                          <Button 
                            size="sm" 
                            onClick={() => handleProcessSalary(employee.id)}
                            disabled={isProcessingSalary}
                          >
                            Process
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Salary Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Payroll Summary</CardTitle>
          <CardDescription>Overall payroll breakdown for {selectedMonth}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Basic Salary</p>
              <p className="text-2xl font-bold text-blue-600">₹{salaryBreakdown.totalBasicSalary.toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Allowances</p>
              <p className="text-2xl font-bold text-green-600">₹{salaryBreakdown.totalAllowances.toLocaleString()}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Total Deductions</p>
              <p className="text-2xl font-bold text-red-600">₹{salaryBreakdown.totalDeductions.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Net Payroll Amount</span>
              <span className="text-3xl font-bold text-gray-900">₹{salaryBreakdown.totalNetSalary.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}