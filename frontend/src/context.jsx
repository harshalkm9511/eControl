import { createContext, useState, useEffect } from "react";
import axios from "axios"

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const getUser = async () => {
        const response = await axios.get("http://localhost:3000/api/auth/authMe", {
            withCredentials: true
        });

        const newUser = {
            name: response.data.name,
            role: response.data.role,
            tempId: response.data.tempId
        }

       setUser(newUser);
    }

    useEffect(() => {
        getUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}
