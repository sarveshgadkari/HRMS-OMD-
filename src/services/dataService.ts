import { supabase } from '../lib/supabaseClient';

// =====================================================
// TYPES
// =====================================================

export interface Profile {
  id: string;
  employee_id?: string;
  name: string;
  email: string;
  role: 'admin' | 'employee' | 'hr';
  position?: string;
  department?: string;
  manager_id?: string;
  phone?: string;
  address?: string;
  date_of_birth?: string;
  hire_date: string;
  salary?: number;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  project_id?: string;
  assigned_to?: string;
  assigned_by?: string;
  status: 'todo' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  due_date?: string;
  estimated_hours?: number;
  actual_hours?: number;
  progress: number;
  tags?: string[];
  attachments?: string[];
  created_at: string;
  updated_at: string;
  // Joined data
  assignee_name?: string;
  assignee_avatar?: string;
  assigner_name?: string;
}

export interface Attendance {
  id: string;
  employee_id: string;
  date: string;
  clock_in?: string;
  clock_out?: string;
  total_hours?: number;
  overtime_hours?: number;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'sick_leave' | 'annual_leave';
  notes?: string;
  location?: string;
  created_at: string;
  updated_at: string;
  // Joined data
  employee_name?: string;
  employee_position?: string;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
  manager_id?: string;
  budget?: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  // Joined data
  manager_name?: string;
  employee_count?: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  department_id?: string;
  manager_id?: string;
  start_date?: string;
  end_date?: string;
  status: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  budget?: number;
  created_at: string;
  updated_at: string;
  // Joined data
  manager_name?: string;
  department_name?: string;
}

export interface Salary {
  id: string;
  employee_id: string;
  month: number;
  year: number;
  basic_salary: number;
  allowances: number;
  deductions: number;
  net_salary: number;
  status: 'draft' | 'processed' | 'paid' | 'cancelled';
  processed_at?: string;
  processed_by?: string;
  created_at: string;
  updated_at: string;
  // Joined data
  employee_name?: string;
  employee_position?: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  vendor_name: string;
  vendor_email?: string;
  amount: number;
  description?: string;
  invoice_date: string;
  due_date?: string;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  approved_by?: string;
  approved_at?: string;
  payment_date?: string;
  created_at: string;
  updated_at: string;
  // Joined data
  approver_name?: string;
}

export interface PettyCash {
  id: string;
  amount: number;
  description: string;
  category?: string;
  employee_id?: string;
  approved_by?: string;
  status: string;
  receipt_url?: string;
  created_at: string;
  updated_at: string;
  // Joined data
  employee_name?: string;
  approver_name?: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  description?: string;
  is_private: boolean;
  created_by: string;
  created_at: string;
  // Joined data
  creator_name?: string;
  message_count?: number;
  last_message?: string;
  last_message_time?: string;
}

export interface ChatMessage {
  id: string;
  channel_id: string;
  user_id: string;
  message: string;
  message_type: string;
  file_url?: string;
  created_at: string;
  // Joined data
  user_name?: string;
  user_avatar?: string;
}

// =====================================================
// PROFILE SERVICES
// =====================================================

export const profileService = {
  // Get all profiles
  async getAllProfiles(): Promise<Profile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        manager:profiles!manager_id(name),
        department:departments(name)
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Get profile by ID
  async getProfileById(id: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        manager:profiles!manager_id(name),
        department:departments(name)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  // Get profiles by role
  async getProfilesByRole(role: string): Promise<Profile[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        manager:profiles!manager_id(name),
        department:departments(name)
      `)
      .eq('role', role)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Update profile
  async updateProfile(id: string, updates: Partial<Profile>): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Get dashboard stats
  async getDashboardStats() {
    const [totalEmployees, presentToday, pendingTasks, activeProjects] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact' }).eq('is_active', true),
      supabase.from('attendance').select('id', { count: 'exact' }).eq('date', new Date().toISOString().split('T')[0]).eq('status', 'present'),
      supabase.from('tasks').select('id', { count: 'exact' }).in('status', ['todo', 'in_progress']),
      supabase.from('projects').select('id', { count: 'exact' }).eq('status', 'active')
    ]);

    return {
      totalEmployees: totalEmployees.count || 0,
      presentToday: presentToday.count || 0,
      pendingTasks: pendingTasks.count || 0,
      activeProjects: activeProjects.count || 0
    };
  }
};

// =====================================================
// TASK SERVICES
// =====================================================

export const taskService = {
  // Get all tasks
  async getAllTasks(): Promise<Task[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        assignee:profiles!assigned_to(name, avatar_url),
        assigner:profiles!assigned_by(name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(task => ({
      ...task,
      assignee_name: task.assignee?.name,
      assignee_avatar: task.assignee?.avatar_url,
      assigner_name: task.assigner?.name
    })) || [];
  },

  // Get tasks by user
  async getTasksByUser(userId: string): Promise<Task[]> {
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        assignee:profiles!assigned_to(name, avatar_url),
        assigner:profiles!assigned_by(name)
      `)
      .eq('assigned_to', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(task => ({
      ...task,
      assignee_name: task.assignee?.name,
      assignee_avatar: task.assignee?.avatar_url,
      assigner_name: task.assigner?.name
    })) || [];
  },

  // Create task
  async createTask(task: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task> {
    const { data, error } = await supabase
      .from('tasks')
      .insert(task)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update task
  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete task
  async deleteTask(id: string): Promise<void> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// =====================================================
// ATTENDANCE SERVICES
// =====================================================

export const attendanceService = {
  // Get all attendance records
  async getAllAttendance(): Promise<Attendance[]> {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        employee:profiles!employee_id(name, position)
      `)
      .order('date', { ascending: false });

    if (error) throw error;
    return data?.map(attendance => ({
      ...attendance,
      employee_name: attendance.employee?.name,
      employee_position: attendance.employee?.position
    })) || [];
  },

  // Get attendance by user
  async getAttendanceByUser(userId: string): Promise<Attendance[]> {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        employee:profiles!employee_id(name, position)
      `)
      .eq('employee_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data?.map(attendance => ({
      ...attendance,
      employee_name: attendance.employee?.name,
      employee_position: attendance.employee?.position
    })) || [];
  },

  // Get today's attendance
  async getTodayAttendance(userId: string): Promise<Attendance | null> {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        employee:profiles!employee_id(name, position)
      `)
      .eq('employee_id', userId)
      .eq('date', today)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data ? {
      ...data,
      employee_name: data.employee?.name,
      employee_position: data.employee?.position
    } : null;
  },

  // Clock in
  async clockIn(userId: string, location?: string): Promise<Attendance> {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().split(' ')[0];

    const { data, error } = await supabase
      .from('attendance')
      .upsert({
        employee_id: userId,
        date: today,
        clock_in: now,
        status: 'present',
        location: location || 'Office'
      }, { onConflict: 'employee_id,date' })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Clock out
  async clockOut(userId: string): Promise<Attendance> {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().split(' ')[0];

    // Get current attendance record
    const { data: currentRecord } = await supabase
      .from('attendance')
      .select('*')
      .eq('employee_id', userId)
      .eq('date', today)
      .single();

    if (!currentRecord) throw new Error('No clock-in record found');

    // Calculate total hours
    const clockInTime = new Date(`${today}T${currentRecord.clock_in}`);
    const clockOutTime = new Date(`${today}T${now}`);
    const totalHours = (clockOutTime.getTime() - clockInTime.getTime()) / (1000 * 60 * 60);
    const overtimeHours = Math.max(0, totalHours - 8);

    const { data, error } = await supabase
      .from('attendance')
      .update({
        clock_out: now,
        total_hours: totalHours,
        overtime_hours: overtimeHours
      })
      .eq('id', currentRecord.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// =====================================================
// DEPARTMENT SERVICES
// =====================================================

export const departmentService = {
  // Get all departments
  async getAllDepartments(): Promise<Department[]> {
    const { data, error } = await supabase
      .from('departments')
      .select(`
        *,
        manager:profiles!manager_id(name)
      `)
      .eq('is_active', true)
      .order('name');

    if (error) throw error;
    return data?.map(dept => ({
      ...dept,
      manager_name: dept.manager?.name
    })) || [];
  },

  // Create department
  async createDepartment(department: Omit<Department, 'id' | 'created_at' | 'updated_at'>): Promise<Department> {
    const { data, error } = await supabase
      .from('departments')
      .insert(department)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update department
  async updateDepartment(id: string, updates: Partial<Department>): Promise<Department> {
    const { data, error } = await supabase
      .from('departments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// =====================================================
// PROJECT SERVICES
// =====================================================

export const projectService = {
  // Get all projects
  async getAllProjects(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        manager:profiles!manager_id(name),
        department:departments(name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(project => ({
      ...project,
      manager_name: project.manager?.name,
      department_name: project.department?.name
    })) || [];
  },

  // Create project
  async createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// =====================================================
// SALARY SERVICES
// =====================================================

export const salaryService = {
  // Get all salaries
  async getAllSalaries(): Promise<Salary[]> {
    const { data, error } = await supabase
      .from('salaries')
      .select(`
        *,
        employee:profiles!employee_id(name, position),
        processor:profiles!processed_by(name)
      `)
      .order('year', { ascending: false })
      .order('month', { ascending: false });

    if (error) throw error;
    return data?.map(salary => ({
      ...salary,
      employee_name: salary.employee?.name,
      employee_position: salary.employee?.position,
      processor_name: salary.processor?.name
    })) || [];
  },

  // Get salaries by user
  async getSalariesByUser(userId: string): Promise<Salary[]> {
    const { data, error } = await supabase
      .from('salaries')
      .select(`
        *,
        employee:profiles!employee_id(name, position),
        processor:profiles!processed_by(name)
      `)
      .eq('employee_id', userId)
      .order('year', { ascending: false })
      .order('month', { ascending: false });

    if (error) throw error;
    return data?.map(salary => ({
      ...salary,
      employee_name: salary.employee?.name,
      employee_position: salary.employee?.position,
      processor_name: salary.processor?.name
    })) || [];
  }
};

// =====================================================
// INVOICE SERVICES
// =====================================================

export const invoiceService = {
  // Get all invoices
  async getAllInvoices(): Promise<Invoice[]> {
    const { data, error } = await supabase
      .from('invoices')
      .select(`
        *,
        approver:profiles!approved_by(name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(invoice => ({
      ...invoice,
      approver_name: invoice.approver?.name
    })) || [];
  },

  // Create invoice
  async createInvoice(invoice: Omit<Invoice, 'id' | 'created_at' | 'updated_at'>): Promise<Invoice> {
    const { data, error } = await supabase
      .from('invoices')
      .insert(invoice)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// =====================================================
// PETTY CASH SERVICES
// =====================================================

export const pettyCashService = {
  // Get all petty cash records
  async getAllPettyCash(): Promise<PettyCash[]> {
    const { data, error } = await supabase
      .from('petty_cash')
      .select(`
        *,
        employee:profiles!employee_id(name),
        approver:profiles!approved_by(name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(record => ({
      ...record,
      employee_name: record.employee?.name,
      approver_name: record.approver?.name
    })) || [];
  },

  // Create petty cash record
  async createPettyCash(record: Omit<PettyCash, 'id' | 'created_at' | 'updated_at'>): Promise<PettyCash> {
    const { data, error } = await supabase
      .from('petty_cash')
      .insert(record)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// =====================================================
// CHAT SERVICES
// =====================================================

export const chatService = {
  // Get all channels
  async getAllChannels(): Promise<ChatChannel[]> {
    const { data, error } = await supabase
      .from('chat_channels')
      .select(`
        *,
        creator:profiles!created_by(name)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(channel => ({
      ...channel,
      creator_name: channel.creator?.name
    })) || [];
  },

  // Get messages for channel
  async getChannelMessages(channelId: string): Promise<ChatMessage[]> {
    const { data, error } = await supabase
      .from('chat_messages')
      .select(`
        *,
        user:profiles!user_id(name, avatar_url)
      `)
      .eq('channel_id', channelId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data?.map(message => ({
      ...message,
      user_name: message.user?.name,
      user_avatar: message.user?.avatar_url
    })) || [];
  },

  // Send message
  async sendMessage(message: Omit<ChatMessage, 'id' | 'created_at'>): Promise<ChatMessage> {
    const { data, error } = await supabase
      .from('chat_messages')
      .insert(message)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

