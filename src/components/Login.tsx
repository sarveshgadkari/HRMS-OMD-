import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import exampleImage from 'figma:asset/dbe2d21eda65239e8fd9df81338590ff04491f3f.png';
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';

interface LoginProps {
	onLogin: (userRole: 'admin' | 'employee' | 'hr', userData: any) => void;
	onShowRegister?: () => void;
}

export function Login({ onLogin, onShowRegister }: LoginProps) {
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [formData, setFormData] = useState({
		email: '',
		password: ''
	});

	const handleInputChange = (field: string, value: string) => {
		setFormData(prev => ({ ...prev, [field]: value }));
	};

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		console.log('[Login] Submit clicked');

		try {
			const email = formData.email.trim();
			const password = formData.password;
			console.log('[Login] Calling signInWithPassword for', email);

			const { data, error } = await supabase.auth.signInWithPassword({ email, password });
			console.log('[Login] signInWithPassword result', { hasUser: !!data?.user, hasError: !!error });
			if (error) {
				if (error.message?.toLowerCase().includes('email') && error.message?.toLowerCase().includes('confirm')) {
					toast.error('Please verify your email before signing in.');
				} else {
					toast.error(error.message || 'Login failed');
				}
				return;
			}

			const user = data.user;
			if (!user) {
				toast.error('No user returned from sign-in.');
				return;
			}

			// Ensure session is available immediately; if not, set it explicitly
			const sessionResp = await supabase.auth.getSession();
			console.log('[Login] getSession immediately after sign-in', sessionResp);
			if (!sessionResp.data.session && data.session?.access_token && data.session?.refresh_token) {
				console.log('[Login] Forcing setSession with returned tokens');
				await supabase.auth.setSession({
					access_token: data.session.access_token,
					refresh_token: data.session.refresh_token,
				});
			}

			let finalProfile: any = null;
			try {
				console.log('[Login] Fetching profile');
				const { data: profile, error: profileError, status } = await supabase
					.from('profiles')
					.select('name,role,position,department')
					.eq('id', user.id)
					.single();
				console.log('[Login] Profile fetch result', { status, hasError: !!profileError, hasProfile: !!profile });

				if ((!profile && (status === 406 || (profileError && (profileError as any).code === 'PGRST116')))) {
					console.log('[Login] Profile not found, upserting');
					await supabase
						.from('profiles')
						.upsert({
							id: user.id,
							name: user.user_metadata?.name || user.email?.split('@')[0],
							email: user.email,
							role: (user.user_metadata?.role as any) || 'employee',
						}, { onConflict: 'id' });
					finalProfile = (await supabase
						.from('profiles')
						.select('name,role,position,department')
						.eq('id', user.id)
						.single()).data;
				} else {
					finalProfile = profile;
				}
			} catch (profileErr) {
				console.warn('[Login] Profile lookup failed, proceeding with defaults.', profileErr);
			}

			// Let the auth state change listener handle the login state
			// The session is already set, so the listener will pick it up
			console.log('[Login] Login successful, waiting for auth state change');
			toast.success('Signed in successfully');
		} catch (err: any) {
			console.error('Login error:', err);
			toast.error(err?.message ?? 'Login failed');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-4">
			<div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
				{/* Left Side - Branding */}
				<div className="text-center lg:text-left space-y-6">
					<div className="flex items-center justify-center lg:justify-start gap-4">
						<img 
							src={exampleImage} 
							alt="Life & Startup Universe"
							className="h-16 w-auto"
						/>
					</div>
					
					<div className="space-y-4">
						<h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
							Welcome to
							<span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
								LSU HRMS
							</span>
						</h1>
						<p className="text-lg text-gray-600 max-w-md mx-auto lg:mx-0">
							Your comprehensive Human Resource Management System for streamlined workforce management and collaboration.
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
						<div className="text-center p-4 bg-white rounded-lg shadow-sm">
							<p className="text-sm font-medium text-gray-900">47+ Employees</p>
						</div>
						<div className="text-center p-4 bg-white rounded-lg shadow-sm">
							<p className="text-sm font-medium text-gray-900">5 Departments</p>
						</div>
						<div className="text-center p-4 bg-white rounded-lg shadow-sm">
							<p className="text-sm font-medium text-gray-900">Secure & Reliable</p>
						</div>
					</div>
				</div>

				{/* Right Side - Simple Login Form */}
				<Card className="w-full max-w-md mx-auto shadow-xl">
					<CardHeader className="text-center pb-2">
						<CardTitle className="text-2xl">Sign In</CardTitle>
						<p className="text-gray-600">Access your HRMS dashboard</p>
					</CardHeader>
					
					<CardContent className="space-y-6">
						<form onSubmit={handleLogin} className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="email">Email</Label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
									<Input
										id="email"
										type="email"
										placeholder="jane@lsu.com"
										value={formData.email}
										onChange={(e) => handleInputChange('email', e.target.value)}
										className="pl-10"
										required
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="password">Password</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
									<Input
										id="password"
										type={showPassword ? 'text' : 'password'}
										placeholder="Enter your password"
										value={formData.password}
										onChange={(e) => handleInputChange('password', e.target.value)}
										className="pl-10 pr-10"
										required
									/>
									<button
										type="button"
										onClick={() => setShowPassword(!showPassword)}
										className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
									>
										{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
									</button>
								</div>
							</div>

							<Button type="submit" className="w-full" disabled={isLoading}>
								{isLoading ? 'Signing In...' : 'Sign In'}
							</Button>
						</form>

						<div className="text-center text-sm text-gray-600">
							Don't have an account?{' '}
							<button type="button" className="text-blue-600 hover:underline" onClick={onShowRegister}>Create one</button>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}