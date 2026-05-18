import { createContext, useContext, useEffect, useState } from "react";

const Auth = createContext();

const initialState = { isAuth: false, user: null };

const AuthContext = ({ children }) => {

    const [state, setState] = useState(initialState);
    const [isAppLoading, setIsAppLoading] = useState(true);

    const readProfile = () => {

        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            setState({ isAuth: true, user });
        }

        setIsAppLoading(false);

    };

    useEffect(() => { readProfile() }, []);

    const handleLogout = () => {

        localStorage.removeItem("user");

        setState(initialState);

        window.toastify("Logout Successfully!", "success");

    };

    return (

        <Auth.Provider value={{ ...state, setState, isAppLoading, handleLogout }}>
            {children}
        </Auth.Provider>
    );
};

export default AuthContext;

export const useAuth = () => useContext(Auth);