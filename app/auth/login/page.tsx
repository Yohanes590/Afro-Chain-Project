import { LogInIcon } from "lucide-react";
import Link from "next/link";

export default function Login_Render() {
      return <>
            <div className="login-page-container flex justify-center items-center w-[100%] h-screen">
                  
                  <div className="box-center bg-white w-[450px] h-[470px] rounded-[10px] shadow-[0px_0px_5px] shadow-[#e2e2e2]">
                        <div className="header text-center pt-[30px] font-bold">
                            <h1 className="text-[25px] text-[#686767]">Welcome Back</h1>  
                        </div>
                        <div className="input-box">
                              <div className="label-input pt-[30px] pl-[20px]">
                                    <label>Username</label><br/>
                              <input type="text" placeholder="Enter Your Username" className="mt-[10px] h-[50px] bg-[#F6F7F8] outline-1 pl-[20px] rounded-[10px] w-[95%] outline-[#dddcdc]"/>
                              </div>

                               <div className="label-input pt-[20px] pl-[20px]">
                                    <label>Password</label><br/>
                              <input type="password" placeholder="Enter Your Password" className="mt-[10px] h-[50px] bg-[#F6F7F8] outline-1 pl-[20px] rounded-[10px] w-[95%] outline-[#dddcdc]"/>
                              </div>

                              <div className="Remind-password flex justify-around items-center pt-[20px] ">
                                    <div className="check-box pt-[10px]">
                                          <input type="checkbox"/> <label>Remember Me</label>
                                    </div>
                                    <div className="forget-password pt-[10px]">
                                          <Link className="text-blue-600" href="#">Forgot Password </Link>
                                    </div>
                              </div>

                                    <div className="Login-button flex justify-center items-center pt-[40px]">
                                    <button className="w-[95%]  h-[50px] hover:bg-blue-600 transition-all duration-400 rounded-[10px] bg-blue-500 text-white cursor-pointer flex justify-center items-center gap-1">
                                          Login<LogInIcon/>
                                          
                                          </button>
                                    </div>
                        </div>
                  </div>

      </div>
      </>
}