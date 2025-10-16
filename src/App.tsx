import { useState, useEffect, Suspense, lazy } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Attendance } from './components/Attendance';
import { Tasks } from './components/Tasks';
import { Chat } from './components/Chat';
import { Hierarchy } from './components/Hierarchy';
import { Profile } from './components/Profile';
import { AdminPanel } from './components/AdminPanel';
import { Reports } from './components/Reports';
import { WorkAssignment } from './components/WorkAssignment';
import { HRManagement } from './components/HRManagement';
import { SalaryManagement } from './components/SalaryManagement';
import { AppointmentLetters } from './components/AppointmentLetters';
import { SalarySlips } from './components/SalarySlips';
import { InvoiceManagement } from './components/InvoiceManagement';
import { PettyCashManagement } from './components/PettyCashManagement';
import { Login } from './components/Login';
import { Register } from './components/Register';
// import { AuthCallback } from './components/AuthCallback';
const AuthCallback = lazy(() => import('./components/AuthCallback').then(m => ({ default: m.AuthCallback })));
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { clearSession, RegisteredUser, UserRole } from './utils/auth';
import { supabase } from './lib/supabaseClient';

export default function App() {
	const [activeSection, setActiveSection] = useState('dashboard');
	const [userRole, setUserRole] = useState<UserRole>('employee');
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [userData, setUserData] = useState<any>(null);
	const [authView, setAuthView] = useState<'login' | 'register'>('login');
	const [isLoading, setIsLoading] = useState(true);

	// Check if we're on auth callback route
	const isAuthCallback = window.location.pathname === '/auth/callback';

	// Helper: fetch profile; if missing, upsert then re-fetch with retries
	const fetchOrCreateProfile = async (userId: string, email: string | null | undefined) => {
		console.log('[Profile] Starting fetchOrCreateProfile for user:', userId);
		const maxAttempts = 3; // Reduced from 5 to 3
		for (let attempt = 1; attempt <= maxAttempts; attempt++) {
			try {
				console.log(`[Profile] Attempt ${attempt}: Fetching profile`);
				const { data: profile, error } = await supabase
					.from('profiles')
					.select('name,role,position,department')
					.eq('id', userId)
					.single();
				
				if (profile) {
					console.log('[Profile] Profile found:', profile);
					return { profile };
				}
				
				if (error) {
					console.log('[Profile] Profile fetch error:', error);
				}
				
				if (attempt === 1) {
					console.log('[Profile] Profile not found, creating new one');
					const { error: upsertError } = await supabase
						.from('profiles')
						.upsert({
							id: userId,
							name: email?.split('@')[0] || 'User',
							email: email || '',
							role: 'employee',
						}, { onConflict: 'id' });
					
					if (upsertError) {
						console.error('[Profile] Upsert error:', upsertError);
					} else {
						console.log('[Profile] Profile created successfully');
					}
				}
				
				if (attempt < maxAttempts) {
					await new Promise(r => setTimeout(r, 200)); // Reduced delay
				}
			} catch (err) {
				console.error(`[Profile] Attempt ${attempt} failed:`, err);
				if (attempt === maxAttempts) {
					console.error('[Profile] All attempts failed, returning null');
					return { profile: null };
				}
			}
		}
		console.log('[Profile] Max attempts reached, returning null');
		return { profile: null };
	};

	// Supabase session listener
	useEffect(() => {
		let loadingTimeout: NodeJS.Timeout;
		
		const handleAuth = async (event: string, session: any) => {
			console.log('[Auth] State change:', event, session?.user?.id);
			
			if (event === 'SIGNED_IN' && session?.user) {
				try {
					// Add timeout to profile creation
					const profilePromise = fetchOrCreateProfile(session.user.id, session.user.email);
					const timeoutPromise = new Promise((resolve) => 
						setTimeout(() => resolve({ profile: null }), 2000)
					);
					
					const { profile } = await Promise.race([profilePromise, timeoutPromise]) as { profile: any };
					if (profile) {
						const role = (profile?.role ?? 'employee') as UserRole;
						setIsAuthenticated(true);
						setUserRole(role);
						setUserData({
							id: session.user.id,
							email: session.user.email,
							name: profile?.name ?? session.user.email?.split('@')[0],
							position: profile?.position,
							department: profile?.department,
						});
						toast.success(`Welcome back!`);
					} else {
						// If profile creation fails, still allow login with basic info
						const role = 'employee' as UserRole;
						setIsAuthenticated(true);
						setUserRole(role);
						setUserData({
							id: session.user.id,
							email: session.user.email,
							name: session.user.email?.split('@')[0] || 'User',
							position: null,
							department: null,
						});
						toast.success(`Welcome!`);
					}
				} catch (error) {
					console.error('[Auth] Error handling sign in:', error);
					// Still allow login even if profile creation fails
					const role = 'employee' as UserRole;
					setIsAuthenticated(true);
					setUserRole(role);
					setUserData({
						id: session.user.id,
						email: session.user.email,
						name: session.user.email?.split('@')[0] || 'User',
						position: null,
						department: null,
					});
					toast.success(`Welcome!`);
				}
			} else if (event === 'SIGNED_OUT') {
				setIsAuthenticated(false);
				setUserData(null);
				setUserRole('employee');
			}
			
			// Always clear loading after handling auth
			clearTimeout(loadingTimeout);
			setIsLoading(false);
		};

		const init = async () => {
			try {
				const urlOk = Boolean((import.meta as any).env?.VITE_SUPABASE_URL);
				const keyOk = Boolean((import.meta as any).env?.VITE_SUPABASE_ANON_KEY);
				if (!urlOk || !keyOk) {
					console.error('Missing Supabase env vars. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
					toast.error('Missing Supabase configuration. Please set env vars.');
					setIsLoading(false);
					return;
				}

				const { data: { session } } = await supabase.auth.getSession();
				if (session?.user) {
					await handleAuth('SIGNED_IN', session);
				} else {
					setIsLoading(false);
				}
			} catch (error) {
				console.error('Auth initialization error:', error);
				setIsLoading(false);
			}
		};
		
		// Hard stop so UI never hangs indefinitely
		loadingTimeout = setTimeout(() => {
			console.warn('Auth init timeout hit. Showing UI.');
			setIsLoading(false);
		}, 3000);
		
		init();
		
		const { data: listener } = supabase.auth.onAuthStateChange(handleAuth);
		
		return () => {
			listener.subscription.unsubscribe();
			clearTimeout(loadingTimeout);
		};
	}, []);

	const handleLogin = (role: UserRole, user: any) => {
		setIsAuthenticated(true);
		setUserRole(role);
		setUserData(user);
		toast.success(`Welcome to LSU HRMS, ${user.name}!`);
	};

	const handleRegistered = (role: UserRole, user: RegisteredUser) => {
		setIsAuthenticated(true);
		setUserRole(role);
		setUserData({
			id: user.id,
			email: user.email,
			name: user.name,
		});
		toast.success(`Account created! Welcome, ${user.name}.`);
	};

	const handleLogout = async () => {
		setIsAuthenticated(false);
		setUserRole('employee');
		setUserData(null);
		setActiveSection('dashboard');
		clearSession();
		await supabase.auth.signOut();
		toast.success('Successfully logged out');
	};

	const renderContent = () => {
		switch (activeSection) {
			case 'dashboard':
				return <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'attendance':
				return <Attendance />;
			case 'tasks':
				return <Tasks />;
			case 'chat':
				return <Chat />;
			case 'hierarchy':
				return <Hierarchy />;
			case 'profile':
				return <Profile userData={userData} userRole={userRole} />;
			case 'admin':
				return userRole === 'admin' ? <AdminPanel /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'reports':
				return userRole === 'admin' ? <Reports /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'workassignment':
				return <WorkAssignment userRole={userRole} userData={userData} />;
			case 'hrmanagement':
				return userRole === 'hr' ? <HRManagement userData={userData} /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'salarymanagement':
				return userRole === 'hr' ? <SalaryManagement /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'appointmentletters':
				return userRole === 'hr' ? <AppointmentLetters /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'salaryslips':
				return userRole === 'hr' ? <SalarySlips /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'invoicemanagement':
				return userRole === 'hr' ? <InvoiceManagement /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			case 'pettycash':
				return userRole === 'hr' ? <PettyCashManagement /> : <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
			default:
				return <Dashboard userRole={userRole as any} userData={userData} onSectionChange={setActiveSection} />;
		}
	};

	// Show loading spinner while checking auth
	if (isLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
					<p className="text-gray-600">Loading...</p>
				</div>
			</div>
		);
	}

	// Show auth callback component
	if (isAuthCallback) {
		return (
			<Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading…</div>}>
				<AuthCallback />
			</Suspense>
		);
	}

	// Show auth views if not authenticated
	if (!isAuthenticated) {
		return authView === 'login' ? (
			<Login onLogin={handleLogin} onShowRegister={() => setAuthView('register')} />
		) : (
			<Register onRegistered={handleRegistered} onBackToLogin={() => setAuthView('login')} />
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Navigation Sidebar */}
			<Navigation 
				activeSection={activeSection} 
				onSectionChange={setActiveSection}
				userRole={userRole}
				userData={userData}
				onLogout={handleLogout}
			/>

			{/* Main Content Area */}
			<div className="lg:ml-64 min-h-screen">
				<div className="p-6 lg:p-8">
					{renderContent()}
				</div>
			</div>

			{/* Toast Notifications */}
			<Toaster />
		</div>
	);
}