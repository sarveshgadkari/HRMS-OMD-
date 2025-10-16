import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export function AuthCallback() {
	const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
	const [message, setMessage] = useState('');

	useEffect(() => {
		const handleAuthCallback = async () => {
			try {
				const { data, error } = await supabase.auth.getSession();
				
				if (error) {
					setStatus('error');
					setMessage('Authentication failed. Please try again.');
					return;
				}

				if (data.session?.user) {
					// Check if profile exists
					const { data: profile, error: profileError } = await supabase
						.from('profiles')
						.select('*')
						.eq('id', data.session.user.id)
						.single();

					// If it's not the "row not found" error and it's still an error, bail
					if (profileError && profileError.code !== 'PGRST116') {
						setStatus('error');
						setMessage('Profile lookup failed. Please contact support.');
						return;
					}

					if (!profile) {
						// Upsert profile to avoid duplicate key race when triggers also run
						const { error: upsertError } = await supabase
							.from('profiles')
							.upsert(
								{
									id: data.session.user.id,
									name: data.session.user.user_metadata?.name || data.session.user.email?.split('@')[0],
									email: data.session.user.email,
									role: (data.session.user.user_metadata?.role as any) || 'employee',
								},
								{ onConflict: 'id' }
							);

						if (upsertError) {
							setStatus('error');
							setMessage('Profile creation failed. Please contact support.');
							return;
						}
					}

					setStatus('success');
					setMessage('Email verified successfully! Redirecting to dashboard...');
					
					// Redirect to main app after 2 seconds
					setTimeout(() => {
						window.location.href = '/';
					}, 2000);
				} else {
					setStatus('error');
					setMessage('No active session found. Please try logging in again.');
				}
			} catch (err) {
				setStatus('error');
				setMessage('An unexpected error occurred. Please try again.');
			}
		};

		handleAuthCallback();
	}, []);

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-4">
			<Card className="w-full max-w-md mx-auto shadow-xl">
				<CardHeader className="text-center pb-2">
					<CardTitle className="text-2xl">
						{status === 'loading' && 'Verifying Email...'}
						{status === 'success' && 'Email Verified!'}
						{status === 'error' && 'Verification Failed'}
					</CardTitle>
				</CardHeader>
				<CardContent className="text-center">
					{status === 'loading' && (
						<div className="space-y-4">
							<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
							<p className="text-gray-600">Please wait while we verify your email...</p>
						</div>
					)}
					
					{status === 'success' && (
						<div className="space-y-4">
							<div className="text-green-600 text-4xl">✓</div>
							<p className="text-gray-600">{message}</p>
						</div>
					)}
					
					{status === 'error' && (
						<div className="space-y-4">
							<div className="text-red-600 text-4xl">✗</div>
							<p className="text-gray-600">{message}</p>
							<Button 
								onClick={() => window.location.href = '/'} 
								className="w-full"
							>
								Go to Login
							</Button>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
