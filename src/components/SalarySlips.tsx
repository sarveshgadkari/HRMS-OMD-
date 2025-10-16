import { useState } from 'react';
import { 
  Receipt, 
  Search, 
  Download, 
  Eye,
  Calendar,
  User,
  DollarSign,
  FileText,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner';

interface SalarySlipsProps {
  userData: any;
}

export function SalarySlips({ userData }: SalarySlipsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('2025-01');
  const [selectedEmployee, setSelectedEmployee] = useState('');

  // Mock salary slip data
  const salarySlips = [
    {
      id: 'SS-001-2501',
      employeeId: 'EMP-001',
      employeeName: 'John Smith',
      month: '2025-01',
      basicSalary: 75000,
      allowances: {
        hra: 10000,
        transport: 3000,
        medical: 2000
      },
      deductions: {
        pf: 5000,
        tax: 3000,
        insurance: 500
      },
      netSalary: 81500,
      generatedDate: '2025-01-01',
      status: 'generated'
    },
    {
      id: 'SS-002-2501',
      employeeId: 'EMP-002',
      employeeName: 'Sarah Johnson',
      month: '2025-01',
      basicSalary: 65000,
      allowances: {
        hra: 8000,
        transport: 2500,
        medical: 1500
      },
      deductions: {
        pf: 4200,
        tax: 2500,
        insurance: 500
      },
      netSalary: 69800,
      generatedDate: '2025-01-01',
      status: 'generated'
    },
    {
      id: 'SS-004-2501',
      employeeId: 'EMP-004',
      employeeName: 'Emily Davis',
      month: '2025-01',
      basicSalary: 95000,
      allowances: {
        hra: 12000,
        transport: 4000,
        medical: 4000
      },
      deductions: {
        pf: 7000,
        tax: 4500,
        insurance: 500
      },
      netSalary: 103000,
      generatedDate: '2025-01-01',
      status: 'generated'
    }
  ];

  const slipStats = {
    totalSlips: salarySlips.length,
    totalAmount: salarySlips.reduce((sum, slip) => sum + slip.netSalary, 0),
    avgSalary: Math.round(salarySlips.reduce((sum, slip) => sum + slip.netSalary, 0) / salarySlips.length),
    slipsThisMonth: salarySlips.filter(slip => slip.month === selectedMonth).length
  };

  const filteredSlips = salarySlips.filter(slip => {
    const matchesSearch = slip.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         slip.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = selectedMonth === 'all' || slip.month === selectedMonth;
    const matchesEmployee = selectedEmployee === 'all' || selectedEmployee === '' || slip.employeeId === selectedEmployee;
    
    return matchesSearch && matchesMonth && matchesEmployee;
  });

  const handleGenerateBulkSlips = () => {
    toast.success('Bulk salary slips generation started...');
  };

  const handleDownloadSlip = (slipId: string) => {
    toast.success(`Downloading salary slip ${slipId}...`);
  };

  const handleViewSlip = (slip: any) => {
    toast.info(`Viewing salary slip for ${slip.employeeName}`);
  };

  const SalarySlipPreview = ({ slip }: { slip: any }) => {
    const totalAllowances = Object.values(slip.allowances).reduce((sum: number, val: any) => sum + val, 0);
    const totalDeductions = Object.values(slip.deductions).reduce((sum: number, val: any) => sum + val, 0);
    
    return (
      <div className="bg-white p-8 rounded-lg border max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">LIFE & STARTUP UNIVERSE</h2>
          <p className="text-gray-600">Salary Slip</p>
          <p className="text-sm text-gray-500">Month: {slip.month}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p><strong>Employee ID:</strong> {slip.employeeId}</p>
            <p><strong>Employee Name:</strong> {slip.employeeName}</p>
          </div>
          <div>
            <p><strong>Slip ID:</strong> {slip.id}</p>
            <p><strong>Generated Date:</strong> {slip.generatedDate}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-green-700 mb-3">EARNINGS</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Basic Salary</span>
                <span>₹{slip.basicSalary.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>HRA</span>
                <span>₹{slip.allowances.hra.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Transport</span>
                <span>₹{slip.allowances.transport.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Medical</span>
                <span>₹{slip.allowances.medical.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 font-semibold flex justify-between">
                <span>Total Earnings</span>
                <span>₹{(slip.basicSalary + totalAllowances).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-red-700 mb-3">DEDUCTIONS</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>PF</span>
                <span>₹{slip.deductions.pf.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>₹{slip.deductions.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Insurance</span>
                <span>₹{slip.deductions.insurance.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 font-semibold flex justify-between">
                <span>Total Deductions</span>
                <span>₹{totalDeductions.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t">
          <div className="flex justify-between items-center text-lg font-bold">
            <span>NET SALARY</span>
            <span className="text-2xl text-green-600">₹{slip.netSalary.toLocaleString()}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Salary Slips</h1>
          <p className="text-gray-600 mt-1">Generate and manage employee salary slips</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Bulk Download
          </Button>
          <Button size="sm" onClick={handleGenerateBulkSlips}>
            <Receipt className="h-4 w-4 mr-2" />
            Generate Bulk
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Receipt className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{slipStats.totalSlips}</p>
                <p className="text-sm text-gray-600">Total Slips</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">₹{slipStats.totalAmount.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Amount</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <User className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">₹{slipStats.avgSalary.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Average Salary</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{slipStats.slipsThisMonth}</p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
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
                <SelectItem value="all">All Months</SelectItem>
                <SelectItem value="2025-01">January 2025</SelectItem>
                <SelectItem value="2024-12">December 2024</SelectItem>
                <SelectItem value="2024-11">November 2024</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All employees" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Employees</SelectItem>
                <SelectItem value="EMP-001">John Smith</SelectItem>
                <SelectItem value="EMP-002">Sarah Johnson</SelectItem>
                <SelectItem value="EMP-004">Emily Davis</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Salary Slips Table */}
      <Card>
        <CardHeader>
          <CardTitle>Salary Slips</CardTitle>
          <CardDescription>View and manage employee salary slips</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Slip ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Month</TableHead>
                  <TableHead>Basic Salary</TableHead>
                  <TableHead>Allowances</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSlips.map((slip) => {
                  const totalAllowances = Object.values(slip.allowances).reduce((sum: number, val: any) => sum + val, 0);
                  const totalDeductions = Object.values(slip.deductions).reduce((sum: number, val: any) => sum + val, 0);
                  
                  return (
                    <TableRow key={slip.id}>
                      <TableCell className="font-mono">{slip.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{slip.employeeName}</p>
                          <p className="text-sm text-gray-600">{slip.employeeId}</p>
                        </div>
                      </TableCell>
                      <TableCell>{slip.month}</TableCell>
                      <TableCell>₹{slip.basicSalary.toLocaleString()}</TableCell>
                      <TableCell>₹{totalAllowances.toLocaleString()}</TableCell>
                      <TableCell>₹{totalDeductions.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">₹{slip.netSalary.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="default">
                          {slip.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl">
                              <DialogHeader>
                                <DialogTitle>Salary Slip Preview</DialogTitle>
                                <DialogDescription>
                                  Salary slip for {slip.employeeName} - {slip.month}
                                </DialogDescription>
                              </DialogHeader>
                              <SalarySlipPreview slip={slip} />
                            </DialogContent>
                          </Dialog>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDownloadSlip(slip.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}