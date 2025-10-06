"use client"
import { Award, User2 } from 'lucide-react';
import { LayoutDashboard, GraduationCap, LogOutIcon } from "lucide-react"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SchoolSideNav() {
    const pathName = usePathname();

    return <>
        <div className="top-nav-section bg-white w-[82%] flex justify-between items-center h-[80px] ml-[350px] pl-[50px] fixed">
            <div className="text-content font-bold text-[25px]">Dashboard</div>

            <div className="search-box">
                <div className="search-box-container ml-[-200px] flex items-center rounded-[10px] bg-[#f8f8f8] w-[400px] h-[50px]">
                    <User2 className='text-[18px] pl-[10px] text-blue-600'/>
                    <input type='search' placeholder='Search' className='outline-none bg-none w-[350px] m-[10px] h-[50px]'/>
                </div>
            </div>

            <div className="profile-section flex items-center gap-5 cursor-pointer w-[200px] mr-[20px]">
                <div className="user-icon"><User2 size={35}/></div>
                <div className="user-name-shower font-bold">
                    Yohanes
                    <div className='Role text-[14px] font-normal'>ADMIN</div>
                </div>
            </div>
        </div>

        {/* Side Nav */}
        <div className="side-nav-container w-[350px] h-[100%] shadow-[0px_0px_10px] shadow-[#e9e8e8] bg-white fixed">
            <div className="logo-container flex items-center gap-5">
                <div className="logo bg-blue-500 text-white h-[50px] w-[50px] flex justify-center items-center font-bold text-[18px] rounded-[10px] mt-[20px] ml-[10px] cursor-default">ED</div>
                <div className="text pt-[20px] font-bold">EDU CHAIN</div>
            </div>

            <div className="hover-parts mt-[50px]">
                {/* Dashboard */}
                <Link href="/admin/school-admin">
                    <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                        <div className={`each-button w-[90%] h-[55px] rounded-[10px] cursor-pointer flex items-center gap-3 pl-[10px] ${
                            pathName === "/admin/school-admin" ? "bg-blue-500 text-white" : "text-black"
                        }`}>
                            <LayoutDashboard/> Dashboard
                        </div>
                    </div>
                </Link>

                {/* Student Management */}
                <Link href="/admin/school-admin/student-managment">
                    <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                        <div className={`each-button w-[90%] h-[55px] rounded-[10px] cursor-pointer flex items-center gap-3 pl-[10px] ${
                            pathName === "/admin/school-admin/student-managment" ? "bg-blue-500 text-white" : "text-black"
                        }`}>
                            <GraduationCap/> Student Management
                        </div>
                    </div>
                </Link>

                {/* Mint Certificate */}
                <Link href="/admin/school-admin/mint-certificate">
                    <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                        <div className={`each-button w-[90%] h-[55px] rounded-[10px] cursor-pointer flex items-center gap-3 pl-[10px] ${
                            pathName === "/admin/school-admin/mint-certificate" ? "bg-blue-500 text-white" : "text-black"
                        }`}>
                            <Award/> Mint Certificate
                        </div>
                    </div>
                </Link>

                {/* Certificate Management */}
                <Link href="/admin/school-admin/certificate-management">
                    <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                        <div className={`each-button w-[90%] h-[55px] rounded-[10px] cursor-pointer flex items-center gap-3 pl-[10px] ${
                            pathName === "/admin/school-admin/certificate-management" ? "bg-blue-500 text-white" : "text-black"
                        }`}>
                            <Award/> Certificate Management
                        </div>
                    </div>
                </Link>

                {/* School Profile */}
                <Link href="/admin/school-admin/school-profile">
                    <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                        <div className={`each-button w-[90%] h-[55px] rounded-[10px] cursor-pointer flex items-center gap-3 pl-[10px] ${
                            pathName === "/admin/school-admin/school-profile" ? "bg-blue-500 text-white" : "text-black"
                        }`}>
                            <User2/> School Profile
                        </div>
                    </div>
                </Link>

                {/* Logout */}
                <div className="centered-button w-[100%] flex items-center mt-[10px] justify-center">
                    <div className="each-button w-[90%] h-[55px] rounded-[10px] hover:bg-red-400 hover:text-white transition-all duration-500 cursor-pointer text-red-400 flex items-center gap-3 pl-[10px] absolute bottom-[70px]">
                        <LogOutIcon/> Logout
                    </div>
                </div>
            </div>
        </div>
    </>
}
