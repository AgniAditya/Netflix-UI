import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/userAuth";

export default function ProtectedRoute({ children }){
    const {user} = useAuth();
    if(user === undefined) return <div>Loading..</div>
    if(user === null) return <Navigate to="/login" replace/>
    return children
}