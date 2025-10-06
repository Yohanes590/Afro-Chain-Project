"use client"
import { Award, SearchIcon, User2 } from 'lucide-react';
import { BarChart2Icon, CheckCheckIcon, GraduationCap, LayoutDashboard, LogOutIcon, Settings2, ShieldCheckIcon, UserCog, Users } from "lucide-react"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function SUPER_ADMIN_SIDE_NAV() {
      const pathName = usePathname()
      return <>
            
            <div className="top-nav-section bg-white w-[82%] flex justify-between items-center h-[80px] ml-[350px] pl-[50px] fixed">
                  <div className="text-content font-bold text-[25px]">
                        Dashboard
                  </div>

                  <div className="search-box">
                        <div className="search-box-container ml-[-200px] flex items-center rounded-[10px] bg-[#f8f8f8] w-[400px] h-[50px] ">
                              <SearchIcon  className='text-[18px] pl-[10px] text-blue-600'/>
                              <input type='search' placeholder='Search' className='outline-none bg-none w-[350px] m-[10px] h-[50px]'/>
                        </div>
                  </div>

                  <div className="profile-section flex items-center gap-5 cursor-pointer w-[200px] mr-[20px]">
                        <div className="user-icon">
                              <User2 size={35}/>
                        </div>
                        <div className="user-name-shower font-bold">
                              Yohanes
                              <div className='Role text-[14px] font-normal'>ADMIN</div>
                        </div>
                  </div>

                  </div>
            
            <div className="side-nav-container w-[350px] h-[100%] shadow-[0px_0px_10px] shadow-[#e9e8e8] bg-white fixed">
                  <div className="logo-container flex  items-center gap-5">
                              <div className="logo bg-blue-500 text-white h-[50px] w-[50px] flex justify-center items-center font-bold text-[18px] rounded-[10px] mt-[20px] ml-[10px] cursor-default">ED</div>
                              <div className="text pt-[20px] font-bold">EDU CHAIN</div>
                  </div>
                  <div className="hover-parts mt-[50px]">
                            <Link href="/admin/super-admin/">

                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                                    <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer text-black flex items-center gap-3 pl-[10px] ${
                                          pathName === "/admin/super-admin" ? "bg-blue-500 text-white " :"text-black"
                                    }`}> <LayoutDashboard/> Dashboard</div>
                              </div>
                              </Link>
                            <Link href="/admin/super-admin/management-section">
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${
                                          pathName === "/admin/super-admin/management-section" ? "bg-blue-500 text-white " :"text-black"
                                    }`}> <GraduationCap/>Management section </div>
                        </div>
                        </Link>
                              <Link href="/admin/super-admin/student-overview">
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${
                                          pathName === "/admin/super-admin/student-overview" ? "bg-blue-500 text-white " :"text-black"
                                    }`}> <Users/> Students OverView </div>
                        </div>

                        </Link>      
                                    
                        <Link href="/admin/super-admin/certificates">
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${
                                          pathName === "/admin/super-admin/certificates" ? "bg-blue-500 text-white " :"text-black"
                                    }`}> <Award/>  Certificates </div>
                              </div>
                        </Link>

                        <Link href="/admin/super-admin/user-role">
                        
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${pathName === "/admin/super-admin/user-role" ? "bg-blue-500 text-white " :"text-black"}`}> <UserCog/>  Users Role </div>
                              </div>  
                              </Link>

                              <Link href="/admin/super-admin/verifications">
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${pathName === "/admin/super-admin/verifications" ? "bg-blue-500 text-white " :"text-black"}`}> <CheckCheckIcon/>  Verifications </div>
                              </div> 
                              </Link>

                              <Link href="/admin/super-admin/analysis">
                        
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className={`each-button w-[90%] h-[55px] rounded-[10px]  cursor-pointer  flex items-center gap-3 pl-[10px] ${pathName === "/admin/super-admin/analysis" ? "bg-blue-500 text-white " :"text-black"}`}> <BarChart2Icon/>  Analysis & Reports </div>
                        </div> 
                              </Link>

                        
                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className="each-button w-[90%] h-[55px] rounded-[10px] hover:bg-[#eaf1ff] transition-all duration-500 cursor-pointer text-[#4d4d4d] flex items-center gap-3 pl-[10px]"> <Settings2/>  Settings </div>
                        </div> 

                        <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className="each-button w-[90%] h-[55px] rounded-[10px] hover:bg-[#eaf1ff] transition-all duration-500 cursor-pointer text-[#4d4d4d] flex items-center gap-3 pl-[10px]"> <ShieldCheckIcon/>  Security % Privacy </div>
                        </div> 


                         <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                              <div className="each-button w-[90%] h-[55px] rounded-[10px] hover:bg-red-400 hover:text-white transition-all duration-500 cursor-pointer text-red-400 flex items-center gap-3 pl-[10px] absolute bottom-[70px]"> <LogOutIcon/>  Logout</div>
                        </div> 
                  </div>
      </div>
      </>
}