import React, { createContext, useState, useEffect, useContext } from "react";
import api from '../lib/api';

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async() => {
        try {
            
            const {data} = await api.get("/auth/me");
            setUser(data);
        } catch{
            setUser(null)
        }finally{
          setLoading(false);
        }
    }

    useEffect(() =>{
    fetchUser();
    }, []);

    const logout = async() => {
        await api.post("/auth/logout");
        setUser(null);
    }

    return(
        <AuthContext value={{user, setUser, logout, loading}}>
            {children}
        </AuthContext>
    )

}

export const useAuth = () => useContext(AuthContext);