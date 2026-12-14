import { useState } from "react";
import headPhonesForNavBtn from '../assets/Images/headPhonesForNavBtn.svg';
import CaseySmall from '../assets/Images/CaseySmall.svg';
import {faCirclePlay,faAngleRight,faAngleDown} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import youTube from '../assets/Images/youtubeLogo.png';
function NavBar() {
let [showNav,setShowNav] = useState(false);
  return (
    <>
      <nav className={`w-full bg-[#7635DC] fixed z-10 xl:h-[180px] md:h-auto  p-[8px] border-2 rounded-b-4xl  ${showNav? "xl:-translate-y-[160px] md:-translate-y-[240px] -translate-y-[240px]":"translate-y-0"} `}>
        <div className="flex justify-around">
          {/* frst column of navBar */}
          <div className="mt-[20px]">
            <h6 className="text-white font-bold">Need Quick help</h6>
            <p className="text-[#BFA0EF] text-[12px]">
              Find instant anwers and guides
            </p>
            <div className="flex gap-[20px] mt-[10px] flex-col xl:flex-row md:flex-col lg:flex-col sm:flex-col">
              <button className="bg-[#8C55E2] text-[10px] flex items-center h-[40px] p-[12px] text-white rounded-lg border-1 relative border-[#AC85EA]">
                <img src={youTube} alt="#" className="h-[15px] w-[20px]" />
                <p className="ml-1"> See Video Tutorials</p>
                <FontAwesomeIcon icon={faAngleRight} className="text-white absolute right-0" />
              </button>
              <button className="bg-[#8C55E2] text-[10px] flex items-center h-[40px] p-[12px] text-white rounded-lg border-1 relative border-[#AC85EA]">
               <div className="bg-white rounded-sm flex items-center justify-center h-[20px]"> 
                <img src={CaseySmall} className="h-[15px] w-[25px]" alt="#" /></div>  <p className="ml-1">All Support FAQS</p>
                <FontAwesomeIcon icon={faAngleRight} className="text-white absolute right-0" />
                
              </button>
            </div>
          </div>
          {/* end of frst column */}
          {/* start of second column of nav */}
          <div className="bg-[#8C55E2] border-1 border-[#AC85EA]  md:w-[600px] lg:w-[600px] xl:w-[600px] rounded-lg h-auto">
            <div className="flex justify-around items-center p-[10px]">
              <div className="">
                <h6 className="text-white font-bold">Contact Support:</h6>
                <div className="flex">
                  <p className="text-white text-[10px]">
                    support@resourceinn.com
                  </p>
                </div>
                <div className="flex">
                  <p className="text-white text-[10px]">+92 304 1114858</p>
                </div>
              </div>
              {/* end of frst column of scnd column of nav */}
              {/* start of scnd column */}
              <div className="lg:flex md:flex  hidden  flex-col gap-[10px]">
                <div className="p-[2px] flex items-center justify-center gap-[4px] border-1 border-[#AC85EA] rounded-xl h-[25px] w-[130px]">
                  <span className="bg-red-600 h-[5px] w-[5px] rounded-xl"></span>
                  <p className="text-white text-[10px]">Support Unavailable</p>
                </div>
                <div className="border-1 border-[#AC85EA] text-center p-1 w-[150px]">
                  <p className="text-white text-[10px]">
                    Mon-Fri 9:30am- 8:00pm (PKT)
                    Sat 9:30am-6:30pm (PKT)
                  </p>
                </div>
              </div>
              {/* end of scnd column of scnd column of nav */}
              {/* start of thrd column */}
              <div className="bg-[#8C55E2] lg:flex md:flex  hidden">
                <div className="flex justify-between">
                  <div className="">
                    <h6 className="text-white font-bold">Contact CSM:</h6>
                    <div className="flex">
                      <p className="text-white text-[10px]">
                        success@resourceinn.com
                      </p>
                    </div>
                    <div className="flex">
                      <p className="text-white text-[10px]">+92 330 485833</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* start of thrd column of nav */}
          <div className="mt-[20px] flex-col lg:flex md:flex xl:flex hidden">
            <h6 className="text-white font-bold">Jira Helpdesk</h6>
            <p className="text-[#BFA0EF] text-[12px]">
              Learn How to Register & Raise a Ticket
            </p>
            <div className="flex gap-[20px] mt-[10px] flex-col xl:flex-row md:flex-col lg:flex-col sm:flex-col">
              <button className="bg-white flex items-center h-[40px] text-[10px] p-[10px] rounded-lg border-1 border-[#AC85EA] text-[#8C55E2]">
               Jira Support
              </button>
              <button className="bg-[#8C55E2] flex items-center h-[40px] text-[10px] p-[10px] text-white rounded-lg border-1 border-[#AC85EA]">
                <FontAwesomeIcon icon={faCirclePlay} className="text-[15px]" />
               <p className="ml-2">Learn How to Register</p> 
              </button>
            </div>
          </div>
        </div>
     <span className="relative bottom-[-50px] left-[45%] z-9999 ">
      <button className="text-white flex items-center justify-center border-1 h-[40px] text-[12px] rounded-b-xl border-[#AF8AEB] bg-[#7635DC] border-b-[#7635DC] p-[10px] w-[150px]" onClick={() =>setShowNav(!showNav)}> <img src={headPhonesForNavBtn} alt="#" className="h-[20px] w-[20px] mr-[10px]" />  Need Support ?
      </button>
     <div className="absolute top-8 left-14"> 
      <FontAwesomeIcon className="text-[14px]" icon={faAngleDown} />
      </div>
      </span> 
      </nav>

    </>
  );
}

export default NavBar;
