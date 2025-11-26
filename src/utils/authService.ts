// Mock Auth Service for demo purposes
export type User = {
  name: string;
  email: string;
  password: string;
};

const USERS_KEY = 'tms_users';
const SESSION_KEY = 'tms_session';

function getUsers(): User[] {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup(name: string, email: string, password: string): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      if (users.find(u => u.email === email)) {
        reject(new Error('Email already registered'));
        return;
      }
      const user = { name, email, password };
      users.push(user);
      saveUsers(users);
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      resolve(user);
    }, 500);
  });
}

export function login(email: string, password: string): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) {
        reject(new Error('Invalid email or password'));
        return;
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      resolve(user);
    }, 500);
  });
}

export function getCurrentUser(): User | null {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
} 