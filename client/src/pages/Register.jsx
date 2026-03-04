import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => 
        setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async(e) => {
        e.preventDefault();
        await api.post("/auth/register", form);
        navigate("/login");
    };

    return(
        <div className="flex justify-center items-center min-h-screen bg-slate-100">
            <Card className="w-[400px] p-6">
                <CardContent>
                    <h2 className="text-2xl font-bold mb-4" >Register</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input name="name" placeholder="Name" onChange={handleChange} />
                        <Input name="email" placeholder="Email" onChange={handleChange} />
                        <Input name="password" type="password" placeholder="Password" onChange={handleChange}  />
                        <Button type="submit" className="w-full">
                            Register 
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

export default Register;