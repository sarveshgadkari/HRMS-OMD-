import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RegisteredUser, UserRole } from '@/utils/auth';
import { supabase } from '@/lib/supabaseClient';

interface RegisterProps {
	onRegistered: (role: UserRole, user: RegisteredUser) => void;
	onBackToLogin: () => void;
}

export function Register({ onRegistered, onBackToLogin }: RegisterProps) {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [role, setRole] = useState<UserRole>('employee');
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setIsLoading(true);

		if (!name || !email || !password) {
			setError('Please fill all required fields.');
			setIsLoading(false);
			return;
		}

		try {
			const { data, error: signUpError } = await supabase.auth.signUp({
				email,
				password,
				options: { 
					data: { name, role },
					emailRedirectTo: `${window.location.origin}/auth/callback`
				},
			});
			if (signUpError) throw signUpError;

			// Show success message about email verification
			setError(null);
			alert(`Registration successful! Please check your email (${email}) and click the verification link to complete your account setup.`);
			
			// Go back to login after showing the message
			setTimeout(() => {
				onBackToLogin();
			}, 2000);

		} catch (err: any) {
			setError(err.message ?? 'Failed to register.');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-4">
			<Card className="w-full max-w-md mx-auto shadow-xl">
				<CardHeader className="text-center pb-2">
					<CardTitle className="text-2xl">Create Account</CardTitle>
					<p className="text-gray-600">Register to access LSU HRMS</p>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="name">Full Name</Label>
							<Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required />
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@lsu.com" required />
						</div>

						<div className="space-y-2">
							<Label htmlFor="password">Password</Label>
							<Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
						</div>

						<div className="space-y-2">
							<Label>Role</Label>
							<Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
								<SelectTrigger>
									<SelectValue placeholder="Select role" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="employee">Employee</SelectItem>
									<SelectItem value="admin">Admin</SelectItem>
									<SelectItem value="hr">HR</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{error && <p className="text-sm text-red-600">{error}</p>}

						<div className="flex gap-2">
							<Button type="button" variant="outline" className="w-1/3" onClick={onBackToLogin}>Back</Button>
							<Button type="submit" className="flex-1" disabled={isLoading}>{isLoading ? 'Creating...' : 'Create Account'}</Button>
						</div>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
