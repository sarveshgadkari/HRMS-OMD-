export type UserRole = 'admin' | 'employee' | 'hr';

export interface RegisteredUser {
	id: string;
	email: string;
	password: string;
	name: string;
	role: UserRole;
	position?: string;
	department?: string;
}

const USERS_KEY = 'lsu_hrms_users';
const SESSION_KEY = 'lsu_hrms_session';

export function getRegisteredUsers(): RegisteredUser[] {
	try {
		const raw = localStorage.getItem(USERS_KEY);
		return raw ? (JSON.parse(raw) as RegisteredUser[]) : [];
	} catch {
		return [];
	}
}

export function saveRegisteredUsers(users: RegisteredUser[]): void {
	localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function addRegisteredUser(user: RegisteredUser): void {
	const users = getRegisteredUsers();
	users.push(user);
	saveRegisteredUsers(users);
}

export function findUserByEmailOrId(value: string, role?: UserRole): RegisteredUser | undefined {
	const users = getRegisteredUsers();
	return users.find((u) => (role ? u.role === role : true) && (u.email === value || u.id === value));
}

export function emailExists(email: string): boolean {
	return !!getRegisteredUsers().find((u) => u.email === email);
}

export function generateUserId(role: UserRole, existingUsers?: RegisteredUser[]): string {
	const users = existingUsers ?? getRegisteredUsers();
	const prefix = role === 'employee' ? 'EMP' : role === 'admin' ? 'ADM' : 'HR';
	const existingOfRole = users.filter((u) => u.role === role);
	const nextNum = existingOfRole.length + 1;
	return `${prefix}-${String(nextNum).padStart(3, '0')}`;
}

export function createSession(user: RegisteredUser) {
	const session = {
		role: user.role,
		userData: {
			id: user.id,
			email: user.email,
			name: user.name,
			position: user.position ?? (user.role === 'admin' ? 'Administrator' : user.role === 'hr' ? 'HR' : 'Employee'),
			department: user.department ?? (user.role === 'admin' ? 'Executive' : user.role === 'hr' ? 'Human Resources' : 'General'),
		},
		loginTime: new Date().toISOString(),
	};
	localStorage.setItem(SESSION_KEY, JSON.stringify(session));
	return session;
}

export function clearSession() {
	localStorage.removeItem(SESSION_KEY);
}

