import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Login = () => {
    const navigate = useNavigate();
    const {setUser} = useAuth();

    const [form, setForm] = useState({
        email : "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        const {data} = await api.post("/auth/login", form);
        setUser(data.user);
        navigate("/dashboard");
    }

    return(
        <div className="flex justify-center items-center min-h-screen bg-slate-100">
            <Card className="w-[400px] p-6">
                <CardContent>
                    <h2 className="text-2xl font-bold md-4">Login</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input name="email" placeholder="Email" onChange={handleChange} />
                        <Input name="password" type="password" placeholder="Password" onChange={handleChange} />
                        <Button type="submit" className="w-full">
                            Login 
                        </Button>
                    </form>
                </CardContent>
            </Card>

        </div>
    )
    
}

export default Login;