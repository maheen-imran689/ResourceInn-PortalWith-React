import { useState, useRef } from "react";
import NavBar from "../Components/Nav.jsx";
import mainLogo from "../assets/Images/mainLogo.png";
import SecondarySideBar from "../Components/SecondarySideBar.jsx";
import SideBar from "../Components/SideBar.jsx";
import book from "../assets/Images/notifications.svg";
import flag from "../assets/Images/Flag.svg";
// import RecordNotFound from "../assets/Images/RecordNotFound.svg";
// import icon1 from "../assets/Images/icon1.svg";
// import icon2 from "../assets/Images/icon2.svg";
// import icon3 from "../assets/Images/icon3.svg";
// import icon4 from "../assets/Images/icon4.svg";
import AttendancePolicies from "../Components/Policies.jsx";
import EmployeeInfo from "../Components/EmployeeInfo.jsx";
import EmploymentInfo from "../Components/EmploymentInfo.jsx";
import SalaryBenefits from "../Components/SalaryBenefitsInfo.jsx";
import UserAccountInfo from "../Components/UserAccountInfo.jsx";
import ContactInfo from "../Components/ContactInfo.jsx";
import Assets from "../Components/Assets.jsx";
import Relatives from "../Components/Relatives.jsx";
import Documents from "../Components/MyDocuments.jsx";
import AreaChart from "../Components/AreaChartForDashBoard.jsx";
import Card from "../Components/noRecordAndProgressBarCard.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHourglassHalf,
  faEnvelope,
  faPhone,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import Qualifications from "../Components/Qualifications.jsx";
function Profile() {
  let [Text, setText] = useState("");
  let [showSecondarySideBar, setshowSecondarySideBar] = useState(false);
  function ShowValue() {
    console.log(Text);
  }
  const [OpenSection, setOpenSection] = useState("Employee Info");
  return (
    <>
      <NavBar />
      <div
        className={`grid gap-1 ${showSecondarySideBar ? "grid-cols-[100px_300px_1fr]" : "grid-cols-[100px_minmax(10px,1fr)]"}`}
      >
        <div className="fixed left-0 translate-y-[25px] border-1 border-dashed border-[#E5E8EB] w-[100px] border-b-0 border-t-0 border-l-0 h-full">
          <SideBar
            Text={Text}
            setText={setText}
            showSecondarySideBar={showSecondarySideBar}
            setshowSecondarySideBar={setshowSecondarySideBar}
          />
        </div>
        {showSecondarySideBar && (
          <div className="fixed left-[110px] translate-y-[25px] overflow-y-auto p-[10px] border-1 border-dashed border-[#E5E8EB] border-b-0 border-t-0 border-l-0 w-[300px] h-screen">
            {Text && showSecondarySideBar ? (
              <SecondarySideBar option={Text} text={Text} setText={setText} />
            ) : (
              <></>
            )}
          </div>
        )}
        <main
          className={`overflow-x-auto ${showSecondarySideBar ? "col-start-3" : "col-start-2"} translate-y-[40px]`}
        >
          {/* main top Bar /  search bar */}
          <div className="border-l-1 border-r-1 border-b-1 border-t-0 border-dashed border-[#E5E8EB] flex justify-center gap-[15px] items-center flex-col sm:flex-row sm:justify-between sm:items-end sm:h-[50px] h-[150px] p-[10px] pt-[40px]">
            <div className="border border-2 border-[#E5E8EB] p-[10px] rounded-xl text-gray-400 h-[40px] w-[280px] flex items-center justify-between">
              <p className="text-[18px]">
                <FontAwesomeIcon icon={faSearch} /> Search
              </p>
              <p className="text-[18px]">Ctrl/+E</p>
            </div>
            <div className="flex gap-3 items-center">
              <img className="h-[25px] w-[25px]" src={flag} alt="#" />
              <img className="h-[25px] w-[25px]" src={book} alt="#" />
              <div className="text-white bg-[#B51C7F] h-[40px] w-[40px] rounded-[50%] text-[12px] flex items-center justify-center">
                LM
              </div>
            </div>
          </div>
          {/* profile card */}
          <div className="bg-[#F4EFFC] h-auto sm:h-[200px] p-[10px] rounded-lg mt-[10px] flex items-center flex-col sm:flex-row justify-between">
            <div className="flex flex-col sm:flex-row w-[50%] justify-evenly items-center">
              {/* <div>   */}
              {/* name Circle */}
              <div className="shadow-sm border rounded-[50%] h-[140px] w-[140px] bg-[#B51C7F] border-4 border-white flex justify-center items-center relative">
                <div className="text-white text-[45px]">LM</div>
                <div className="absolute h-[20px] flex justify-center items-center w-[100px] p-[10px] rounded-lg bg-[#8224E3] bottom-0">
                  <p className="text-white text-[10px]">25% Completed</p>
                </div>
              </div>
              <div>
                <p className="font-bold text-[13px]">Laiba Mir</p>
                <p className="text-gray text-[13px]">
                  CEO <br /> RI - 00007
                </p>
              </div>
              {/* <div>   */}
              <div className="hidden md:flex flex-col flex-wrap sm:flex-col gap-[10px]">
                {/* 1 */}
                <div className="flex gap-[10px]">
                  <div className="h-[25px] w-[25px] rounded-[50%] text-white flex justify-center items-center text-[10px] bg-[#666666]">
                    <FontAwesomeIcon icon={faHourglassHalf} />
                  </div>
                  <p className="text-gray text-[13px]">
                    34 years, 00 months, 15 days
                  </p>
                </div>
                {/* 2 */}
                <div className="flex gap-[10px]">
                  <div className="h-[25px] w-[25px] rounded-[50%] text-white flex justify-center items-center text-[10px] bg-[#666666]">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </div>
                  <p className="text-gray text-[13px]">abc@xyz.com</p>
                </div>
                {/* 3*/}

                <div className="flex gap-[10px]">
                  <div className="h-[25px] w-[25px] rounded-[50%] text-white flex justify-center items-center text-[10px] bg-[#666666]">
                    <FontAwesomeIcon icon={faPhone} />
                  </div>
                  <p className="text-gray text-[13px]">300000000 (Mobile No)</p>
                </div>
                {/* 4 */}
                <div className="flex gap-[10px]">
                  <div className="h-[25px] w-[25px] rounded-[50%] text-white flex justify-center items-center text-[10px] bg-[#666666]">
                    <FontAwesomeIcon icon={faHourglassHalf} />
                  </div>
                  <p className="text-gray text-[13px]">
                    Total Experience: 6Y 10M
                  </p>
                </div>

                {/* </div> */}
              </div>
            </div>
            {/* </div>  */}
            <div className="h-[25px] w-[180px] bg-white border-1 rounded-lg border-[#7635DC] flex justify-center items-center hover:bg-[#F4EFFC]">
              <p className="text-[#7635DC] text-[14px]">
                Download Profile Card
              </p>
            </div>
          </div>
          <div className="border-b border-b-1 pb-[10px] border-dashed border-b-[#EAECEF]">
            <div className="overflow-x-scroll h-[90px] w-[100%]">
              <div className="flex gap-[40px] pt-[20px] justify-evenly whitespace-nowrap">
                {/* <ul className="flex gap-[40px] pt-[20px] justify-evenly whitespace-nowrap"> */}
                <button
                  onClick={() => setOpenSection("Employee Info")}
                  className="cursor-pointer bg-[#F4EFFC] p-[5px] rounded-lg text-[#7641E3]"
                >
                  Employee Info
                </button>
                <button
                  onClick={() => setOpenSection("Employment Info")}
                  className="cursor-pointer"
                >
                  Employment Info
                </button>
                <button
                  onClick={() => setOpenSection("Salary & Benefits Info")}
                  className="cursor-pointer"
                >
                  Salary & Benefits Info
                </button>
                <button
                  onClick={() => setOpenSection("User Information")}
                  className="cursor-pointer"
                >
                  User Information
                </button>
                <button
                  onClick={() => setOpenSection("Contact Info")}
                  className="cursor-pointer"
                >
                  Contact Info
                </button>
                <button
                  onClick={() => setOpenSection("Assets")}
                  className="cursor-pointer"
                >
                  Assets
                </button>
                <button
                  onClick={() => setOpenSection("Relatives")}
                  className="cursor-pointer"
                >
                  Relatives
                </button>
                <button
                  onClick={() => setOpenSection("Qualifications & Experiences")}
                  className="cursor-pointer"
                >
                  Qualifications & Experiences
                </button>
                <button
                  onClick={() => setOpenSection("My Documents")}
                  className="cursor-pointer"
                >
                  My Documents
                </button>
                <button
                  onClick={() => setOpenSection("Policies")}
                  className="cursor-pointer"
                >
                  Policies
                </button>
                <button
                  onClick={() => setOpenSection("Banks")}
                  className="cursor-pointer"
                >
                  Banks
                </button>
              </div>
            </div>
          </div>
          <div className="h-[100vh] xl:h-[380px] overflow-auto p-[20px]">
            {OpenSection === "Employee Info" ? (
              <EmployeeInfo />
            ) : OpenSection === "Employment Info" ? (
              <EmploymentInfo />
            ) : OpenSection === "Salary & Benefits Info" ? (
              <SalaryBenefits />
            ) : OpenSection === "User Information" ? (
              <UserAccountInfo />
            ) : OpenSection === "Contact Info" ? (
              <ContactInfo />
            ) : OpenSection === "Assets" ? (
              <Assets />
            ) : OpenSection === "Relatives" ? (
              <Relatives />
            ) : OpenSection === "Qualifications & Experiences" ? (
              <Qualifications />
            ) : OpenSection === "My Documents" ? (
              <Documents />
            ) :OpenSection === "Policies" ?
             (
              <AttendancePolicies/>
            ):OpenSection === "Banks" ?<>
              
            </>:<></>
            }
          </div>
        </main>
      </div>
    </>
  );
}

export default Profile;
