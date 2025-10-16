import { useState } from 'react';
import { 
  Wallet, 
  Search, 
  Plus, 
  Download, 
  Eye,
  Edit,
  TrendingUp,
  TrendingDown,
  Calendar,
  User,
  Receipt,
  DollarSign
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface PettyCashManagementProps {
  userData: any;
}

export function PettyCashManagement({ userData }: PettyCashManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [transactionType, setTransactionType] = useState<'expense' | 'refill'>('expense');
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    requestedBy: '',
    receipt: false
  });

  // Mock petty cash data
  const pettyCashTransactions = [
    {
      id: 'PC-001',
      type: 'expense',
      amount: 500,
      category: 'Office Supplies',
      description: 'Printer paper and pens',
      requestedBy: 'John Smith',
      approvedBy: 'Jennifer Lopez',
      date: '2025-01-03',
      receipt: true,
      status: 'approved'
    },
    {
      id: 'PC-002',
      type: 'expense',
      amount: 1200,
      category: 'Meals',
      description: 'Team lunch meeting',
      requestedBy: 'Sarah Johnson',
      approvedBy: 'Jennifer Lopez',
      date: '2025-01-02',
      receipt: true,
      status: 'approved'
    },
    {
      id: 'PC-003',
      type: 'refill',
      amount: 10000,
      category: 'Cash Refill',
      description: 'Monthly petty cash refill',
      requestedBy: 'Jennifer Lopez',
      approvedBy: 'Nitin Sir',
      date: '2025-01-01',
      receipt: false,
      status: 'approved'
    },
    {
      id: 'PC-004',
      type: 'expense',
      amount: 300,
      category: 'Transportation',
      description: 'Taxi for client meeting',
      requestedBy: 'Mike Chen',
      approvedBy: 'Jennifer Lopez',
      date: '2024-12-30',
      receipt: true,
      status: 'approved'
    },
    {
      id: 'PC-005',
      type: 'expense',
      amount: 750,
      category: 'Maintenance',
      description: 'Office cleaning supplies',
      requestedBy: 'Emily Davis',
      approvedBy: null,
      date: '2025-01-03',
      receipt: false,
      status: 'pending'
    }
  ];

  const pettyCashStats = {
    currentBalance: 15750,
    totalExpenses: pettyCashTransactions.filter(t => t.type === 'expense' && t.status === 'approved').reduce((sum, t) => sum + t.amount, 0),
    totalRefills: pettyCashTransactions.filter(t => t.type === 'refill' && t.status === 'approved').reduce((sum, t) => sum + t.amount, 0),
    pendingAmount: pettyCashTransactions.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0),
    thisMonthExpenses: pettyCashTransactions.filter(t => t.type === 'expense' && t.date.startsWith('2025-01')).reduce((sum, t) => sum + t.amount, 0),
    transactionsCount: pettyCashTransactions.length
  };

  const categories = [
    'Office Supplies',
    'Meals',
    'Transportation',
    'Maintenance',
    'Utilities',
    'Miscellaneous',
    'Emergency'
  ];

  const filteredTransactions = pettyCashTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTransaction = () => {
    setShowAddDialog(false);
    toast.success(`${transactionType === 'expense' ? 'Expense' : 'Refill'} record added successfully!`);
    // Reset form
    setFormData({
      amount: '',
      category: '',
      description: '',
      requestedBy: '',
      receipt: false
    });
  };

  const handleApproveTransaction = (transactionId: string) => {
    toast.success(`Transaction ${transactionId} approved successfully!`);
  };

  const getTransactionColor = (type: string) => {
    return type === 'expense' ? 'destructive' : 'default';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Petty Cash Management</h1>
          <p className="text-gray-600 mt-1">Track office expenses and cash flow</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add Petty Cash Transaction</DialogTitle>
                <DialogDescription>
                  Record a new expense or cash refill transaction
                </DialogDescription>
              </DialogHeader>
              
              <Tabs value={transactionType} onValueChange={(value) => setTransactionType(value as 'expense' | 'refill')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="expense">Expense</TabsTrigger>
                  <TabsTrigger value="refill">Cash Refill</TabsTrigger>
                </TabsList>
                
                <TabsContent value="expense" className="space-y-4 mt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount (₹)</Label>
                      <Input
                        id="amount"
                        type="number"
                        value={formData.amount}
                        onChange={(e) => handleInputChange('amount', e.target.value)}
                        placeholder="Enter expense amount"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe the expense"
                      rows={3}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="requestedBy">Requested By</Label>
                    <Input
                      id="requestedBy"
                      value={formData.requestedBy}
                      onChange={(e) => handleInputChange('requestedBy', e.target.value)}
                      placeholder="Employee name"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="receipt"
                      checked={formData.receipt}
                      onChange={(e) => handleInputChange('receipt', e.target.checked)}
                      className="h-4 w-4"
                    />
                    <Label htmlFor="receipt">Receipt available</Label>
                  </div>
                </TabsContent>
                
                <TabsContent value="refill" className="space-y-4 mt-6">
                  <div className="space-y-2">
                    <Label htmlFor="refillAmount">Refill Amount (₹)</Label>
                    <Input
                      id="refillAmount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => handleInputChange('amount', e.target.value)}
                      placeholder="Enter refill amount"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="refillDescription">Description</Label>
                    <Textarea
                      id="refillDescription"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Reason for cash refill"
                      rows={3}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="refillRequestedBy">Requested By</Label>
                    <Input
                      id="refillRequestedBy"
                      value={formData.requestedBy}
                      onChange={(e) => handleInputChange('requestedBy', e.target.value)}
                      placeholder="Employee name"
                    />
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddTransaction}>
                  Add {transactionType === 'expense' ? 'Expense' : 'Refill'}
                </Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Wallet className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">₹{pettyCashStats.currentBalance.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Current Balance</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold">₹{pettyCashStats.totalExpenses.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Expenses</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">₹{pettyCashStats.totalRefills.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total Refills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">₹{pettyCashStats.thisMonthExpenses.toLocaleString()}</p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Balance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Cash Flow Overview</CardTitle>
          <CardDescription>Current petty cash status and flow</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600">Available Balance</p>
              <p className="text-3xl font-bold text-green-600">₹{pettyCashStats.currentBalance.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Pending Approval</p>
              <p className="text-3xl font-bold text-orange-600">₹{pettyCashStats.pendingAmount.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Transactions</p>
              <p className="text-3xl font-bold text-blue-600">{pettyCashStats.transactionsCount}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="expense">Expenses Only</SelectItem>
                <SelectItem value="refill">Refills Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>All petty cash transactions and approvals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Requested By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-mono">{transaction.id}</TableCell>
                    <TableCell>
                      <Badge variant={getTransactionColor(transaction.type)}>
                        {transaction.type === 'expense' ? (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        )}
                        {transaction.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {transaction.type === 'expense' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        {transaction.receipt && (
                          <Badge variant="outline" className="text-xs mt-1">
                            <Receipt className="h-3 w-3 mr-1" />
                            Receipt
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{transaction.requestedBy}</TableCell>
                    <TableCell>{transaction.date}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {transaction.status === 'pending' && (
                          <Button 
                            size="sm"
                            onClick={() => handleApproveTransaction(transaction.id)}
                          >
                            Approve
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