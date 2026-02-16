import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {


    const [name, setName] = useState('');
    const [userName, setUserName] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState('');





    return (
        <AuthContext.Provider value={{ name, setName, userName, setUserName, phone, setPhone, role, setRole }}>

            {children}

        </AuthContext.Provider>
    );


}
