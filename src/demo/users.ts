// Demo data only. Lives outside src/lib so it is not published with the package.
export const ROLES = ['user', 'admin', 'owner'] as const;
export type Role = (typeof ROLES)[number];

export type DemoUser = { id: string; name: string; role: Role; beta: boolean };

export const USERS: Record<string, DemoUser> = {
	'1': { id: '1', name: 'Alice', role: 'owner', beta: true },
	'2': { id: '2', name: 'Bob', role: 'admin', beta: false },
	'3': { id: '3', name: 'Carol', role: 'user', beta: true },
	'4': { id: '4', name: 'Dave', role: 'user', beta: false }
};

/** `owner` can do everything `admin` can, and `admin` everything `user` can. */
export const hasRole = (user: DemoUser | undefined, role: Role) =>
	!!user && ROLES.indexOf(user.role) >= ROLES.indexOf(role);

/** API tokens and what they may do. */
export const API_TOKENS: Record<string, 'read' | 'write'> = {
	'read-token': 'read',
	'write-token': 'write'
};

export const apiScope = (request: Request) =>
	API_TOKENS[request.headers.get('Authorization')?.replace(/^Bearer /, '') ?? ''];

/** Only same-site paths, so `?next=` can't send people to another site. */
export const safeNext = (next: string | null) =>
	next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
