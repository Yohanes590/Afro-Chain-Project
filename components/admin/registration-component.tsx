"use client"

import { Shield, X } from "lucide-react"
import { useState ,useRef } from "react";

export default function RegisterSchool() {

  const [passwordShow, setPasswordShow] = useState<boolean>(false)
  const closeDiv = () => {
    const regContainer = document.querySelector(".register-container") as HTMLElement;
    regContainer.style.display = "none"
  }

  const PasswordRef = useRef<HTMLInputElement>(null)

  const passwordSHOW = () => {
    setPasswordShow(prev => {
      if (PasswordRef.current) {
        PasswordRef.current.type = !prev ? "text" : "password"
      }
      return !prev
    })
  }

  return (
    <>
      <div className="register-container hidden justify-center items-center bg-[#0000008d] fixed w-[100%] h-[100%]">
        <div className="centered-box w-[750px] h-[730px] rounded-[10px] bg-white">
          <div className="header-section-adding pt-[40px] flex justify-between pl-[40px]">
            <div className="text-main-container">
              <h1 className="font-bold text-[22px]">Registration Form</h1>
              <p>insert necessary information</p>
            </div>
            <div onClick={closeDiv} className="close-button text-red-500 pr-[50px] cursor-pointer">
              <X/>
            </div>
          </div>

          <div className="input-contents">
            <div className="school-registration-content mt-[30px] ml-[20px]">
              <div className="inputs">
                <input type="text" className="w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="School Name"/>
              </div>

              <div className="inputs mt-[10px]">
                <input type="text" className="w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="School Location"/>
              </div>

              <div className="inputs mt-[10px]">
                <input type="date" className="w-[95%] cursor-pointer outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="School Name"/>
              </div>

              <div className="admin-register mt-[40px]">
                <div className="flex-item mt-[20px] flex justify-center items-center">
                  <div className="line w-[80%] h-[4px] bg-[#f0efef]"></div>
                </div>

                <div className="admin-header pl-[20px] mt-[20px]">
                  <h1 className="text-[20px]">Admin Registration</h1>
                  <p className="">Register Controller for School Admin</p>
                </div>

                <div className="each-admin-input">
                  <div className="inputs mt-[10px]">
                    <input type="text" className="w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="Admin Name"/>
                  </div>

                  <div className="inputs mt-[10px]">
                    <input type="email" className="w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="Admin Email"/>
                  </div>

                  <div className="inputs flex items-center gap-5 mt-[10px]">
                    <input ref={PasswordRef} type="password" className="password-show w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="Admin Password"/>
                   
                  </div>

                  <div className="inputs mt-[10px]">
                    <input type="password" className="w-[95%] outline-none pl-[20px] rounded-[10px] bg-[#efefef] h-[40px]" placeholder="Admin Phone Number"/>
                  </div>

                  <div className="inputs mt-[10px] flex justify-center items-center">
                    <button className="w-[88%] cursor-pointer flex items-center gap-2 justify-center rounded-[10px] h-[45px] mt-[20px] text-white bg-blue-500">
                      Register School
                      <Shield />
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
