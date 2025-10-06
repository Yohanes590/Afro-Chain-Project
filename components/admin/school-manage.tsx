"use client"
import RegisterSchool from "./registration-component"
import { PenBox, PlusCircleIcon, TrashIcon } from "lucide-react"
import { useState, useEffect } from "react"

type SchoolType = {
  school_id: string,
  school_name: string,
  wallet: string,
  total_certificate: string,
  register_on: string,
  admin: {
    admin_name: string,
    admin_password: string,
    admin_email: string,
    admin_phone: string
  }
}


export default function SchoolManagerComponent() {
  const [mapData, setMapData] = useState<SchoolType[]>([]);

      const [ filterByName , setName ] = useState<string>("")
      
      
  useEffect(() => {
    const MocData: SchoolType[] = [
     { school_id: "0987464", school_name: "Addis Abeba School", wallet: "0.0.89997748", total_certificate: "226", register_on: "20/05/2025",
    admin: { admin_name: "Yohanes Mulugeta", admin_password: "Admin@12345", admin_email: "admin@addisschool.com", admin_phone: "+251911223344" } },
  { school_id: "0987465", school_name: "Bahir Dar Academy", wallet: "0.0.89997749", total_certificate: "312", register_on: "21/05/2025",
    admin: { admin_name: "Sara Getachew", admin_password: "Secure@2025", admin_email: "admin@bahirdaracademy.com", admin_phone: "+251922334455" } },
  { school_id: "0987466", school_name: "Hawassa High School", wallet: "0.0.89997750", total_certificate: "189", register_on: "22/05/2025",
    admin: { admin_name: "Marta Alemu", admin_password: "Hawassa#2025", admin_email: "admin@hawassahigh.com", admin_phone: "+251933445566" } },
  { school_id: "0987467", school_name: "Dire Dawa Model School", wallet: "0.0.89997751", total_certificate: "401", register_on: "23/05/2025",
    admin: { admin_name: "Kebede Teshome", admin_password: "Dire@Model", admin_email: "admin@diredawa.com", admin_phone: "+251944556677" } },
  { school_id: "0987468", school_name: "Mekelle Bright Academy", wallet: "0.0.89997752", total_certificate: "278", register_on: "24/05/2025",
    admin: { admin_name: "Selam Fikru", admin_password: "Bright@2025", admin_email: "admin@mekellebright.com", admin_phone: "+251955667788" } },
  { school_id: "0987469", school_name: "Adama Preparatory", wallet: "0.0.89997753", total_certificate: "356", register_on: "25/05/2025",
    admin: { admin_name: "Hana Degu", admin_password: "AdamaPrep123", admin_email: "admin@adamaprep.com", admin_phone: "+251966778899" } },
  { school_id: "0987470", school_name: "Gondar Future School", wallet: "0.0.89997754", total_certificate: "422", register_on: "26/05/2025",
    admin: { admin_name: "Mesfin Ayele", admin_password: "Future@422", admin_email: "admin@gondarfuture.com", admin_phone: "+251977889900" } },
  { school_id: "0987471", school_name: "Jimma Excellence Academy", wallet: "0.0.89997755", total_certificate: "143", register_on: "27/05/2025",
    admin: { admin_name: "Rediet Haile", admin_password: "Excellence@143", admin_email: "admin@jimmaexcellence.com", admin_phone: "+251988990011" } },
  { school_id: "0987472", school_name: "Harar Knowledge School", wallet: "0.0.89997756", total_certificate: "367", register_on: "28/05/2025",
    admin: { admin_name: "Daniel Bekele", admin_password: "HararKnow#2025", admin_email: "admin@hararknowledge.com", admin_phone: "+251911223355" } },
  { school_id: "0987473", school_name: "Shashamane Vision School", wallet: "0.0.89997757", total_certificate: "295", register_on: "29/05/2025",
    admin: { admin_name: "Almaz Worku", admin_password: "Vision@295", admin_email: "admin@shashavision.com", admin_phone: "+251922334466" } },
  { school_id: "0987474", school_name: "Wolkite Leadership Academy", wallet: "0.0.89997758", total_certificate: "188", register_on: "30/05/2025",
    admin: { admin_name: "Fitsum Girma", admin_password: "Leader@188", admin_email: "admin@wolkiteleadership.com", admin_phone: "+251933445577" } },
  { school_id: "0987475", school_name: "Debre Birhan Model School", wallet: "0.0.89997759", total_certificate: "340", register_on: "31/05/2025",
    admin: { admin_name: "Yordanos Mekonnen", admin_password: "Debre@340", admin_email: "admin@debrebirhan.com", admin_phone: "+251944556688" } },
  { school_id: "0987476", school_name: "Sodo Wisdom School", wallet: "0.0.89997760", total_certificate: "254", register_on: "01/06/2025",
    admin: { admin_name: "Biruk Samuel", admin_password: "Wisdom@254", admin_email: "admin@sodowisdom.com", admin_phone: "+251955667799" } },
  { school_id: "0987477", school_name: "Arba Minch Academy", wallet: "0.0.89997761", total_certificate: "389", register_on: "02/06/2025",
    admin: { admin_name: "Eyerusalem Tadele", admin_password: "Arba@389", admin_email: "admin@arbaminchacademy.com", admin_phone: "+251966778800" } },
  { school_id: "0987478", school_name: "Asella Innovation School", wallet: "0.0.89997762", total_certificate: "210", register_on: "03/06/2025",
    admin: { admin_name: "Henok Abate", admin_password: "Inno@210", admin_email: "admin@asellainno.com", admin_phone: "+251977889911" } }
    ];

    setMapData(MocData);
  }, []);

      
      const RegisterPageOn = () => {
            const mainContainer = document.querySelector(".register-container") as HTMLElement;
            mainContainer.style.display="flex"
      }

      return <>
            <RegisterSchool/>
            <div className="school-manage-container ml-[400px] pt-[120px]">
                  <div className="header-container flex justify-between items-center pr-[50px]">
                        <div className="text-content">
                        <h1 className="text-[22px] font-bold">Management section </h1>
                        <p>Manage all registered schools and their activities</p>
                        </div>

                        <div className="button-content">
                              <button onClick={RegisterPageOn} className="w-[200px] h-[40px] bg-blue-500 text-white flex gap-2 items-center justify-center cursor-pointer rounded-[8px]">Add New School <PlusCircleIcon/></button>
                        </div>
                  
                  </div>
                  <div className="search-school-container mt-[40px] flex items-center gap-5">
                        <input type="text" onChange={(e)=>{setName(e.target.value)}} value={filterByName || ""} className="shadow-[#d4d4d4] rounded-[10px] w-[500px] shadow-[0px_0px_10px] outline-none pl-[20px] h-[45px]"  placeholder="Find by  , wallet Number ,school of name ,school id "/>
                  </div>


                  <div className="table-content mt-[40px]">
                        <table className="w-[90%] text-center cursor-default">
                              <tbody>
                                    <tr className="bg-[#ededed] h-[50px]">
                                    <th>School ID</th>
                                    <th>School School </th>
                                    <th>Wallet</th>
                                    <th>total certificate</th>
                                    <th>Register on</th>
                                    <th>Action</th>
                                    </tr>
                              </tbody>

                              <tbody>
                                    {
                                          mapData.filter((school) => {
                                                return (
                                                      school.school_name.toLowerCase().includes(filterByName.toLocaleLowerCase()) ||
                                                      school.school_id.toLowerCase().includes(filterByName.toLocaleLowerCase()) ||
                                                      school.wallet.toLowerCase().includes(filterByName.toLocaleLowerCase())
                                                )
                                          }).map((mapedData, index) => {
                                                return (
                                                <tr  key={index} className="h-[50px] cursor-pointer bg-blue-100">
                                          <td>{mapedData.school_id}</td>
                                          <td>{mapedData.school_name}</td>
                                          <td>{mapedData.wallet}</td>
                                          <td>{mapedData.total_certificate}</td>
                                          <td>{mapedData.register_on}</td>
                                          <td>
                                                <div className="flex-action-center flex items-center gap-5 justify-center">
                                                <div className="action-data cursor-pointer bg-red-400 w-[40px] h-[40px] flex items-center text-white justify-center rounded-[10px]"><TrashIcon size={18}/></div>
                                                <div className="action-data cursor-pointer bg-blue-400 w-[40px] h-[40px] flex items-center text-white justify-center rounded-[10px]"><PenBox size={18}/></div>
                                                </div>
                                          </td>
                              </tr>
                                                
                                                 )  
                                          })
                                    }
                                    
                              </tbody>

                        </table>
                  </div>

            </div>
      </>
}