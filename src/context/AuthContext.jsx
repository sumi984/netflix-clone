import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthContextProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('netflix_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('netflix_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('netflix_user');
        }
    }, [user]);

    function signUp(email, password) {
        // Mock Signup: Store credentials in "Database" (localStorage)
        const existingUsers = JSON.parse(localStorage.getItem('netflix_users_db') || '{}');

        if (existingUsers[email]) {
            return Promise.reject(new Error('User already exists'));
        }

        existingUsers[email] = { password }; // In a real app, never store passwords plain text!
        localStorage.setItem('netflix_users_db', JSON.stringify(existingUsers));

        // Do NOT log them in automatically.
        return Promise.resolve();
    }

    function logIn(email, password) {
        // Mock Login: Verify credentials against "Database"
        const existingUsers = JSON.parse(localStorage.getItem('netflix_users_db') || '{}');
        const userRecord = existingUsers[email];

        if (!userRecord) {
            return Promise.reject(new Error('User not found. Please Sign Up.'));
        }

        if (userRecord.password !== password) {
            return Promise.reject(new Error('Wrong password.'));
        }

        // Success!
        const newUser = { email };
        setUser(newUser);
        return Promise.resolve();
    }

    function logOut() {
        setUser(null);
        return Promise.resolve();
    }

    return (
        <AuthContext.Provider value={{ user, signUp, logIn, logOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function UserAuth() {
    return useContext(AuthContext);
}
