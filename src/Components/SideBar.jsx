// import { useState } from "react";
import mainLogo from "../assets/Images/mainLogo.png"
import dashboardIcon from '../assets/Images/dashboardIcon.svg'
import peopleIcon from '../assets/Images/peopleIcon.svg'
import envelopeIcon from '../assets/Images/envelopeIcon.png'
import attendance from '../assets/Images/attendance.png'
import requestsIcon from '../assets/Images/requestIcon.png'
import assesmentIcon from '../assets/Images/assesmentIcon.svg'
import recruitmentIcon from '../assets/Images/recruitmentIcon.svg'
import trainingIcon from '../assets/Images/trainingIcon.svg'
import reportsIcon from '../assets/Images/reportsIcon.svg'
import settingsIcon from '../assets/Images/settingsIcon.svg'

function SideBar({Text,setText,showSecondarySideBar,setshowSecondarySideBar}) {
    return(
        <> 
         <div className="flex justify-center items-center">
           <img className="h-[50px] w-[50px]" src={mainLogo} alt="#" />
           </div>
           <div className="flex flex-col gap-[0px] mt-[20px] justify-center items-center">
            <div className="flex justify-center items-center flex-col p-[5px] bg-purple-200 border-1 border-purple-200 rounded-xl">
              <img className="h-[20px] w-[20px]" src={dashboardIcon} alt="#" />
              <p className="text-[10px] " >Dashboard</p>
            </div>
            {/* 2 */}
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("People");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[20px] w-[40px]" src={peopleIcon} alt="#" />
              <p className="text-[10px] ">People</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("Payroll");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[30px] w-[40px]" src={envelopeIcon} alt="#" />
              <p className="text-[10px] ">Payroll</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Attendance");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[30px] w-[43px]" src={attendance} alt="#" />
              <p className="text-[10px] ">Attendance</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[16px]" onClick={() => {setText("Requests");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[30px] w-[40px]" src={requestsIcon} alt="#" />
              <p className="text-[10px] ">Requests</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[10px]" onClick={() => {setText("Assesment");
              setshowSecondarySideBar(!showSecondarySideBar);
             }}>
              <img className="h-[30px] w-[50px]" src={assesmentIcon} alt="#" />
              <p className="text-[10px] ">Assessment</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Recruitment");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[30px] w-[40px]" src={recruitmentIcon} alt="#" />
              <p className="text-[10px] ">Recruitment</p>
            </div>
             <div  className="flex justify-center items-center flex-col hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Training");
              setshowSecondarySideBar(!showSecondarySideBar)
             }}>
              <img className="h-[25px] w-[35px]" src={trainingIcon} alt="#" />
              <p className="text-[10px] text-center leading-3 whitespace-wrap">Training & Development</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("Reports");
              setshowSecondarySideBar(!showSecondarySideBar);
             }}>
              <img className="h-[30px] w-[40px]" src={reportsIcon} alt="#" />
              <p className="text-[10px] ">Reports</p>
            </div>
             <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Settings"); setshowSecondarySideBar(!showSecondarySideBar)}}>
              <img className="h-[30px] w-[40px]" src={settingsIcon} alt="#" />
              <p className="text-[10px] text-center">System Settings</p>
            </div>
           </div>
        </>
    );
}
export default SideBar;
//  <div className="flex justify-center items-center">
//            <img className="h-[50px] w-[50px]" src={mainLogo} alt="#" />
//            </div>
//            <div className="flex flex-col gap-[0px] mt-[20px] justify-center items-center">
//             <div className="flex justify-center items-center flex-col p-[5px] bg-purple-200 border-1 border-purple-200 rounded-xl">
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] " >Dashboard</p>
//             </div>
//             {/* 2 */}
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("People");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">People</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("Payroll");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Payroll</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Attendance");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Attendance</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[16px]" onClick={() => {setText("Requests");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Requests</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[10px]" onClick={() => {setText("Assesment");
//               setshowSecondarySideBar(!showSecondarySideBar);
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Assessment</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Recruitment");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Recruitment</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Training");
//               setshowSecondarySideBar(!showSecondarySideBar)
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] text-center">Training & Development</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl hover:px-[20px]" onClick={() => {setText("Reports");
//               setshowSecondarySideBar(!showSecondarySideBar);
//              }}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] ">Reports</p>
//             </div>
//              <div  className="flex justify-center items-center flex-col p-[5px] hover:bg-purple-200 hover:border-1 hover:border-purple-200 hover:rounded-xl" onClick={() => {setText("Settings"); setshowSecondarySideBar(!showSecondarySideBar)}}>
//               <img className="h-[30px] w-[30px]" src={mainLogo} alt="#" />
//               <p className="text-[10px] text-center">System Settings</p>
//             </div>
//            </div>