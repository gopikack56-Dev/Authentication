import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');


    return (
        <AuthContext.Provider value={{ userName, setUserName, password, setPassword }}>

            {children}

        </AuthContext.Provider>
    );


}
