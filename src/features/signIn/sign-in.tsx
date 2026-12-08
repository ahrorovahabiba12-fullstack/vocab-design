import { useState } from "react";
import { axiosClient } from "../api/axios";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router";

export default function SignIn() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { setIsAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const login = () => {
        axiosClient.post("/auth/signin", {
            username: username,
            password: password
        })
            .then((res) => {
                console.log(res.data);
                setIsAuthenticated(true);
                localStorage.setItem("isAuthenticated", "true");
                navigate("/words");
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-[#F5F5ED]">
            <div className="bg-[#FFFFFF] w-140 h-117.5 rounded-2xl border border-[#E3DFD3]">

                <div className="mt-7.5 mx-7">
                    <h2 className="text-[30px] font-semibold text-[#1B1F23]"> Sign In </h2>
                    <p className="text-[#4A4F55] font-normal text-[15px]"> Welcome back. </p>
                </div>

                <div className="mx-7 mt-7">
                    <p className="text-[#4A4F55] font-semibold text-[13px]"> Username </p>
                    <input className="bg-white border border-[#E3DFD3] rounded-xl w-116 h-12.5 text-black px-3"
                        type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>

                <div className="mx-7 mt-7">
                    <p className="text-[#4A4F55] font-semibold text-[13px]"> Password </p>
                    <input className="bg-white border border-[#E3DFD3] rounded-xl w-116 h-12.5 text-black px-3"
                        type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>

                <div className="m-7.5">
                    <button onClick={login} className="text-[14px] text-white bg-[#1F6F5C] w-116 h-11.5 rounded-[23px]" >
                        Sign In
                    </button>
                </div>

            </div>
        </div>
    );
}