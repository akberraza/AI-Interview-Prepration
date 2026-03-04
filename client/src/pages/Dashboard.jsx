import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    return(
        
        <div className="p-10">
        <h1 className="text-3xl font-bold">
            Welcome, {user?.name}
        </h1>

        <Button className="mt-6" onClick={logout}> 
            logout
        </Button>

        <Button className="mt-4" onClick={() => navigate("/start")}>
            Start Interview
        </Button>

    </div>
    )
}

export default Dashboard;
