import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/userAuth";

function ProtectedRoute({ children }){
    const {user} = useAuth();
    if(user === undefined) return <div>Loading..</div>
    if(user === null) return <Navigate to="/login" replace/>
    return children
}

function GuestRoute({ children }){
    const { user } = useAuth();
    if(user === undefined) return <div>Loading...</div>
    if(user !== null) return <Navigate to="/" replace/>
    return children
}

export {
    ProtectedRoute,
    GuestRoute
}