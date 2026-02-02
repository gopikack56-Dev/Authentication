import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState('');

    return (
        <AuthContext.Provider value={{ userName, setUserName, password, setPassword, token, setToken }}>

            {children}

        </AuthContext.Provider>
    );


}
