"use client"

import { BadgeCheck, Building2Icon, CheckCircleIcon, Users2 } from "lucide-react"
import Link from "next/link"
import SchoolStatsChart from "../charts/super-admin-chart/Stacked-Chart"
import SchoolBarChart from "../charts/super-admin-chart/bar-chart"

export default function SUPER_ADMIN() {
      return <>
            <div className="Dashboard-container ml-[370px] pt-[120px]">

                  <div className="card-content">
                        <div className="text-content">
                              <h3 className="font-bold text-[20px] text-[#474646]">Welcome Back 👋</h3>
                              <p>Yohanes</p>
                        </div>

                        <div className="flex-card flex gap-5">


                        <div className="cards bg-white flex items-center justify-between rounded-[20px] w-[370px] h-[200px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                              <div className="card-info-container pl-[40px]">
                              <h1 className="text-[20px] ">Total Certificates</h1>
                                    <h4 className="text-[18px]">Issued</h4>
                                    <h1 className="mt-[10px] text-[35px] font-bold">788</h1>
                                    <Link className="mt-[5px] text-blue-600 text-[14px]" href="#">View More</Link>
                              </div>
                              <div className="card-icon">
                                    <div className="icon-background rounded-[10px] w-[80px] h-[80px] flex justify-center items-center mr-[20px] bg-blue-100">
                                    <BadgeCheck className="text-blue-500" size={60}/>
                                    </div>
                              </div>
                              </div>
                              
                              
                                    <div className="cards bg-white flex items-center justify-between rounded-[20px] w-[370px] h-[200px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                              <div className="card-info-container pl-[40px]">
                              <h1 className="text-[20px] ">Total Schools</h1>
                                    <h4 className="text-[18px]">Onboarded</h4>
                                    <h1 className="mt-[10px] text-[35px] font-bold">987</h1>
                                    <Link className="mt-[5px] text-blue-600 text-[14px]" href="#">View More</Link>
                              </div>
                              <div className="card-icon">
                                    <div className="icon-background rounded-[10px] w-[80px] h-[80px] flex justify-center items-center mr-[20px] bg-yellow-100">
                                    <Building2Icon className="text-yellow-500" size={60}/>
                                    </div>
                              </div>
                              </div>

                              
                        <div className="cards bg-white flex items-center justify-between rounded-[20px] w-[370px] h-[200px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                              <div className="card-info-container pl-[40px]">
                              <h1 className="text-[20px] ">Total Students </h1>
                                    <h4 className="text-[18px]">Registered</h4>
                                    <h1 className="mt-[10px] text-[35px] font-bold">897</h1>
                                    <Link className="mt-[5px] text-blue-600 text-[14px]" href="#">View More</Link>
                              </div>
                              <div className="card-icon">
                                    <div className="icon-background rounded-[10px] w-[80px] h-[80px] flex justify-center items-center mr-[20px] bg-green-100">
                                    <Users2 className="text-green-500" size={60}/>
                                    </div>
                              </div>
                              </div>
                              
                        <div className="cards bg-white flex items-center justify-between rounded-[20px] w-[370px] h-[200px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                              <div className="card-info-container pl-[40px]">
                              <h1 className="text-[20px] ">Employer  </h1>
                                    <h4 className="text-[18px]">Verifications</h4>
                                    <h1 className="mt-[10px] text-[35px] font-bold">90</h1>
                                    <Link className="mt-[5px] text-blue-600 text-[14px]" href="#">View More</Link>
                              </div>
                              <div className="card-icon">
                                    <div className="icon-background rounded-[10px] w-[80px] h-[80px] flex justify-center items-center mr-[20px] bg-orange-100">
                                    <CheckCircleIcon className="text-orange-500" size={60}/>
                                    </div>
                              </div>
                              </div>
                              

                              </div>
                        
           
                        <div className="chart-place flex gap-5">

                        <div className="analysis-card bg-white flex items-center justify-between rounded-[20px] w-[50%] h-[400px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                                    <SchoolStatsChart/>
                              </div>
                              
                              <div className="analysis-card bg-white flex items-center justify-between rounded-[20px] w-[50%] h-[400px] mt-[40px] shadow-[0px_0px_6px] shadow-[#e6e6e6]">
                                    <SchoolBarChart/>
                              </div>

                        </div>


                        
                        

                  </div>
       

            </div>
      </>
}
