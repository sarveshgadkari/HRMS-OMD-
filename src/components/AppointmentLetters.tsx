import { useState } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Download, 
  Eye,
  Edit,
  Send,
  Calendar,
  User,
  Building
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

interface AppointmentLettersProps {
  userData: any;
}

export function AppointmentLetters({ userData }: AppointmentLettersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [formData, setFormData] = useState({
    employeeName: '',
    position: '',
    department: '',
    salary: '',
    startDate: '',
    reportingManager: '',
    employmentType: 'full-time',
    probationPeriod: '3',
    specialConditions: ''
  });

  // Mock appointment letters data
  const appointmentLetters = [
    {
      id: 'AL-001',
      employeeName: 'Alex Thompson',
      position: 'Senior Developer',
      department: 'Engineering',
      salary: 85000,
      startDate: '2025-01-15',
      status: 'draft',
      createdDate: '2025-01-03',
      reportingManager: 'John Smith'
    },
    {
      id: 'AL-002',
      employeeName: 'Maria Garcia',
      position: 'Product Designer',
      department: 'Design',
      salary: 70000,
      startDate: '2025-01-20',
      status: 'sent',
      createdDate: '2025-01-02',
      reportingManager: 'Sarah Johnson'
    },
    {
      id: 'AL-003',
      employeeName: 'David Kumar',
      position: 'Marketing Manager',
      department: 'Marketing',
      salary: 90000,
      startDate: '2025-01-10',
      status: 'signed',
      createdDate: '2024-12-28',
      reportingManager: 'Emily Davis'
    },
    {
      id: 'AL-004',
      employeeName: 'Jennifer Lee',
      position: 'HR Specialist',
      department: 'Human Resources',
      salary: 65000,
      startDate: '2025-02-01',
      status: 'draft',
      createdDate: '2025-01-03',
      reportingManager: 'Jennifer Lopez'
    }
  ];

  const letterStats = {
    totalLetters: appointmentLetters.length,
    drafts: appointmentLetters.filter(l => l.status === 'draft').length,
    sent: appointmentLetters.filter(l => l.status === 'sent').length,
    signed: appointmentLetters.filter(l => l.status === 'signed').length
  };

  const filteredLetters = appointmentLetters.filter(letter =>
    letter.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    letter.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    letter.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateLetter = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowCreateDialog(false);
      toast.success('Appointment letter generated successfully!');
      // Reset form
      setFormData({
        employeeName: '',
        position: '',
        department: '',
        salary: '',
        startDate: '',
        reportingManager: '',
        employmentType: 'full-time',
        probationPeriod: '3',
        specialConditions: ''
      });
    }, 2000);
  };

  const handleSendLetter = (letterId: string) => {
    toast.success(`Appointment letter ${letterId} sent successfully!`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'secondary';
      case 'sent': return 'default';
      case 'signed': return 'default';
      default: return 'secondary';
    }
  };

  const generateLetterPreview = () => {
    return `
Dear ${formData.employeeName},

We are pleased to offer you the position of ${formData.position} at Life & Startup Universe (LSU).

Position Details:
- Position: ${formData.position}
- Department: ${formData.department}
- Start Date: ${formData.startDate}
- Reporting Manager: ${formData.reportingManager}
- Employment Type: ${formData.employmentType}
- Probation Period: ${formData.probationPeriod} months

Compensation:
- Annual Salary: ₹${formData.salary}

${formData.specialConditions ? `Special Conditions:\n${formData.specialConditions}` : ''}

We look forward to welcoming you to our team.

Best regards,
HR Department
Life & Startup Universe
    `.trim();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointment Letters</h1>
          <p className="text-gray-600 mt-1">Generate and manage employee appointment letters</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Letters
          </Button>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Create Letter
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Appointment Letter</DialogTitle>
                <DialogDescription>
                  Generate a new appointment letter for an employee
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Form */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="employeeName">Employee Name</Label>
                    <Input
                      id="employeeName"
                      value={formData.employeeName}
                      onChange={(e) => handleInputChange('employeeName', e.target.value)}
                      placeholder="Enter employee name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="position">Position</Label>
                    <Input
                      id="position"
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                      placeholder="Enter position title"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Product">Product</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Human Resources">Human Resources</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="salary">Annual Salary (₹)</Label>
                    <Input
                      id="salary"
                      type="number"
                      value={formData.salary}
                      onChange={(e) => handleInputChange('salary', e.target.value)}
                      placeholder="Enter annual salary"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="reportingManager">Reporting Manager</Label>
                    <Input
                      id="reportingManager"
                      value={formData.reportingManager}
                      onChange={(e) => handleInputChange('reportingManager', e.target.value)}
                      placeholder="Enter reporting manager name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="employmentType">Employment Type</Label>
                    <Select value={formData.employmentType} onValueChange={(value) => handleInputChange('employmentType', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="intern">Intern</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="probationPeriod">Probation Period (months)</Label>
                    <Select value={formData.probationPeriod} onValueChange={(value) => handleInputChange('probationPeriod', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No Probation</SelectItem>
                        <SelectItem value="3">3 months</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                        <SelectItem value="12">12 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="specialConditions">Special Conditions (Optional)</Label>
                    <Textarea
                      id="specialConditions"
                      value={formData.specialConditions}
                      onChange={(e) => handleInputChange('specialConditions', e.target.value)}
                      placeholder="Enter any special conditions or terms"
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleCreateLetter} disabled={isGenerating}>
                      {isGenerating ? 'Generating...' : 'Generate Letter'}
                    </Button>
                    <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
                
                {/* Preview */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Letter Preview</h3>
                  <div className="bg-gray-50 p-4 rounded-lg text-sm whitespace-pre-line min-h-[400px] border">
                    {formData.employeeName ? generateLetterPreview() : 'Fill in the form to see the letter preview...'}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{letterStats.totalLetters}</p>
                <p className="text-sm text-gray-600">Total Letters</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Edit className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">{letterStats.drafts}</p>
                <p className="text-sm text-gray-600">Drafts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Send className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{letterStats.sent}</p>
                <p className="text-sm text-gray-600">Sent</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <User className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{letterStats.signed}</p>
                <p className="text-sm text-gray-600">Signed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search appointment letters..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Letters Table */}
      <Card>
        <CardHeader>
          <CardTitle>Appointment Letters</CardTitle>
          <CardDescription>Manage all employee appointment letters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Letter ID</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Salary</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLetters.map((letter) => (
                  <TableRow key={letter.id}>
                    <TableCell className="font-mono">{letter.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{letter.employeeName}</p>
                        <p className="text-sm text-gray-600">Created: {letter.createdDate}</p>
                      </div>
                    </TableCell>
                    <TableCell>{letter.position}</TableCell>
                    <TableCell>{letter.department}</TableCell>
                    <TableCell>₹{letter.salary.toLocaleString()}</TableCell>
                    <TableCell>{letter.startDate}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(letter.status)}>
                        {letter.status}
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
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                        {letter.status === 'draft' && (
                          <Button 
                            size="sm" 
                            onClick={() => handleSendLetter(letter.id)}
                          >
                            <Send className="h-4 w-4" />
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
    </div>
  );
}