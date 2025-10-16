import { supabase } from '../lib/supabaseClient';

// Sample data seeder for development/testing
export const seedSampleData = async () => {
  try {
    console.log('Seeding sample data...');

    // 1. Create sample departments
    const { data: departments } = await supabase
      .from('departments')
      .select('id, name')
      .in('name', ['Engineering', 'Human Resources', 'Design', 'Marketing', 'Sales']);

    const deptMap = new Map();
    departments?.forEach(dept => deptMap.set(dept.name, dept.id));

    // 2. Create sample projects
    const projects = [
      {
        name: 'HR Management System',
        description: 'Complete HR management solution',
        department_id: deptMap.get('Human Resources'),
        status: 'active',
        priority: 'high' as const,
        budget: 50000
      },
      {
        name: 'Mobile App Development',
        description: 'Cross-platform mobile application',
        department_id: deptMap.get('Engineering'),
        status: 'active',
        priority: 'medium' as const,
        budget: 75000
      },
      {
        name: 'Brand Redesign',
        description: 'Complete brand identity redesign',
        department_id: deptMap.get('Design'),
        status: 'planning',
        priority: 'low' as const,
        budget: 25000
      }
    ];

    const { data: createdProjects } = await supabase
      .from('projects')
      .insert(projects)
      .select('id');

    // 3. Create sample tasks
    const tasks = [
      {
        title: 'Implement user authentication',
        description: 'Set up secure user authentication system',
        status: 'in_progress' as const,
        priority: 'high' as const,
        progress: 75,
        tags: ['Backend', 'Security'],
        estimated_hours: 40,
        actual_hours: 30
      },
      {
        title: 'Design dashboard UI',
        description: 'Create modern and intuitive dashboard interface',
        status: 'todo' as const,
        priority: 'medium' as const,
        progress: 0,
        tags: ['Frontend', 'UI/UX'],
        estimated_hours: 24,
        actual_hours: 0
      },
      {
        title: 'Database optimization',
        description: 'Optimize database queries for better performance',
        status: 'completed' as const,
        priority: 'high' as const,
        progress: 100,
        tags: ['Database', 'Performance'],
        estimated_hours: 16,
        actual_hours: 18
      },
      {
        title: 'API documentation',
        description: 'Create comprehensive API documentation',
        status: 'in_progress' as const,
        priority: 'low' as const,
        progress: 40,
        tags: ['Documentation'],
        estimated_hours: 12,
        actual_hours: 5
      },
      {
        title: 'Mobile app testing',
        description: 'Comprehensive testing of mobile application',
        status: 'todo' as const,
        priority: 'medium' as const,
        progress: 0,
        tags: ['Testing', 'Mobile'],
        estimated_hours: 20,
        actual_hours: 0
      }
    ];

    await supabase.from('tasks').insert(tasks);

    // 4. Create sample attendance records for the last 7 days
    const today = new Date();
    const attendanceRecords = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Create 3-5 attendance records per day
      const numRecords = Math.floor(Math.random() * 3) + 3;
      
      for (let j = 0; j < numRecords; j++) {
        const clockIn = `09:${String(Math.floor(Math.random() * 30)).padStart(2, '0')}`;
        const clockOut = `17:${String(Math.floor(Math.random() * 30) + 30).padStart(2, '0')}`;
        const totalHours = 8 + Math.random() * 2; // 8-10 hours
        
        attendanceRecords.push({
          employee_id: '06b4b24a-1630-4626-a7b0-9e8b4f386187', // Use the logged-in user's ID
          date: dateStr,
          clock_in: clockIn,
          clock_out: clockOut,
          total_hours: totalHours,
          overtime_hours: Math.max(0, totalHours - 8),
          status: 'present' as const,
          location: 'Office'
        });
      }
    }

    await supabase.from('attendance').insert(attendanceRecords);

    // 5. Create sample chat channels
    const channels = [
      {
        name: 'General',
        description: 'General company discussions',
        is_private: false,
        created_by: '06b4b24a-1630-4626-a7b0-9e8b4f386187'
      },
      {
        name: 'Engineering',
        description: 'Engineering team discussions',
        is_private: false,
        created_by: '06b4b24a-1630-4626-a7b0-9e8b4f386187'
      },
      {
        name: 'HR Updates',
        description: 'HR announcements and updates',
        is_private: false,
        created_by: '06b4b24a-1630-4626-a7b0-9e8b4f386187'
      }
    ];

    const { data: createdChannels } = await supabase
      .from('chat_channels')
      .insert(channels)
      .select('id');

    // 6. Create sample chat messages
    if (createdChannels && createdChannels.length > 0) {
      const messages = [
        {
          channel_id: createdChannels[0].id,
          user_id: '06b4b24a-1630-4626-a7b0-9e8b4f386187',
          message: 'Welcome to the HR Management System!',
          message_type: 'text'
        },
        {
          channel_id: createdChannels[0].id,
          user_id: '06b4b24a-1630-4626-a7b0-9e8b4f386187',
          message: 'Please feel free to ask any questions about the system.',
          message_type: 'text'
        },
        {
          channel_id: createdChannels[1].id,
          user_id: '06b4b24a-1630-4626-a7b0-9e8b4f386187',
          message: 'The new authentication system is working great!',
          message_type: 'text'
        }
      ];

      await supabase.from('chat_messages').insert(messages);
    }

    console.log('Sample data seeded successfully!');
    return true;
  } catch (error) {
    console.error('Error seeding sample data:', error);
    return false;
  }
};

// Function to check if sample data exists
export const checkSampleDataExists = async (): Promise<boolean> => {
  try {
    const { data: tasks } = await supabase
      .from('tasks')
      .select('id')
      .limit(1);
    
    return (tasks && tasks.length > 0);
  } catch (error) {
    console.error('Error checking sample data:', error);
    return false;
  }
};

