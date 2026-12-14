import { useState, useRef } from "react";
import NavBar from "./Nav.jsx";
import mainLogo from "../assets/Images/mainLogo.png";
import SecondarySideBar from "./SecondarySideBar.jsx";
import SideBar from "./SideBar.jsx";
import book from "../assets/Images/notifications.svg";
import flag from "../assets/Images/Flag.svg";
import RecordNotFound from "../assets/Images/RecordNotFound.svg";
import icon1 from "../assets/Images/icon1.svg";
import icon2 from "../assets/Images/icon2.svg";
import icon3 from "../assets/Images/icon3.svg";
import icon4 from "../assets/Images/icon4.svg";
import Modal from "react-bootstrap/Modal";
import AreaChart from "./AreaChartForDashBoard.jsx";
import Card from "./noRecordAndProgressBarCard.jsx";
import { faSearch,faAngleRight,faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import 
function DashBoard() {
  let [Text, setText] = useState("");
  let [showAttendanceModal,setShowAttendanceModal] = useState(false);
  let [showSecondarySideBar, setshowSecondarySideBar] = useState(false);
  function ShowValue() {
    console.log(Text);
  }
  const sliderRef = useRef(null);

  // Move slider to the right
  const nextSlide = () => {
    sliderRef.current.scrollBy({
      left: 270,
      behavior: "smooth",
    });
  };

  // Move slider to the left
  const prevSlide = () => {
    sliderRef.current.scrollBy({
      left: -270,
      behavior: "smooth",
    });
  };

  const attendanceData = [
    {
      title: "Total Leaves",
      value: "8",
      color: "#FFF6E8",
      line: "#FFAB00",
    },
    {
      title: "Relaxations",
      value: "0",
      color: "#DFF5FA",
      line: "#009AC0",
    },
    {
      title: "Shift Worked Minutes",
      value: "0m",
      color: "#E0F5E9",
      line: "#009E60",
    },
    {
      title: "Early Lefts",
      value: "0",
      color: "#F0FCFC",
      line: "#00D4D4",
    },
    {
      title: "Break Minutes",
      value: "0m",
      color: "#F7EBED",
      line: "#B00020",
    },
    {
      title: "Late Arrivals",
      value: "0",
      color: "#E0F5E9",
      line: "#009E60",
    },
  ];
  let empTypeArray = [
    { EmpType: "Active Employees", clr: "bg-yellow-100" },
    { EmpType: "Attendance Exempt", clr: "bg-orange-100" },
    { EmpType: "Planned Shifts", clr: "bg-indigo-100" },
    { EmpType: "Upcoming Shifts", clr: "bg-yellow-100" },
    { EmpType: "Presents", clr: "bg-violet-100" },
    { EmpType: "Absents", clr: "bg-purple-100" },
    { EmpType: "Holiday", clr: "bg-gray-100" },
    { EmpType: "Leaves", clr: "bg-blue-100" },
    { EmpType: "Days Off", clr: "bg-pink-100" },
    { EmpType: "WFH", clr: "bg-green-100" },
    { EmpType: "Early Left", clr: "bg-orange-100" },
    { EmpType: "Travel", clr: "bg-gray-100" },
    { EmpType: "Late Arrivals", clr: "bg-slate-100" },
  ];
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
          className={`overflow-x-auto scrollbar-none p-[10px] ${showSecondarySideBar ? "col-start-3" : "col-start-2"} translate-y-[40px]`}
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
          {/* attendance card */}
          <div className="2xl:h-[450px] xl:h-[450px] lg:h-auto md:h-auto rounded-xl mt-[15px] h-auto shadow-xl border-1 border-[#F0F0F0]">
            <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
              <p className="font-bold">Attendance Drill Down By Branch</p>
              <div>
                <div>Date</div>
              </div>
            </div>

            {/* attendance small cards */}
            <div className="grid grid-cols-1 auto-cols-[200px] 2xl:grid-cols-5 xl:grid-cols-5 lg:grid-cols-3 md:grid-cols-3 gap-[10px] p-[10px]">
              {empTypeArray.map((e) => {
                return (
                  <>
                    <div
                      className={`h-[100px] ${e.clr} rounded-xl flex items-start justify-center flex-col pl-[10px]`}
                    >
                      <div className="w-[22px] h-[2px] bg-gray-500"></div>
                      {/* <p className="w-[22px]">-</p> */}
                      <div className="flex justify-between w-full">
                        <div>
                          <p className="font-semi-bold text-[15px]">
                            {e.EmpType}
                          </p>
                          <p className="text-[15px]">10</p>
                        </div>
                        {/* <p className="pe-[10px]">a</p> */}
                        <FontAwesomeIcon className="pe-[10px]" icon={faAngleRight} />
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
            <div className="text-center border-1 border-dashed border-l-0 border-r-0 border-b-0 border-[#E5E8EB]">
              <p className="p-[10px] cursor-pointer hover:text-[#7A35DC] font-semibold" onClick={()=>setShowAttendanceModal(true)}>See more</p>
            </div>
          </div>
          {/* modal for attendance */}
          <Modal
  show={showAttendanceModal}
  onHide={() => setShowAttendanceModal(false)}
  size="xl"
  dialogClassName="!max-w-[1120px] w-[95vw]"
>
  {/* Modal Header */}
  <Modal.Header closeButton className="px-4 py-3 border-b-1 border-dashed">
    <Modal.Title className="text-[20px] font-semibold">
      Attendance Drill Down By Branch: Details
    </Modal.Title>
  </Modal.Header>

  {/* Modal Body */}
  <Modal.Body className="p-3">

    <div className="grid grid-cols-1 md:grid-cols-[35%_65%] gap-[10px]">
      <div className="border-r-0 md:border-r border-1 border-dashed border-[#E5E8EB] pr-[10px]">
        <div className="flex justify-between items-center border-b border-dashed border-[#E5E8EB] pb-[15px]">

          <p className="font-semibold text-[15px]">
            Branch
          </p>

          <div className="flex items-center gap-2 text-gray-500">
            <input
              type="date"
              defaultValue="2026-12-01"
              className="w-[150px] text-[14px] outline-none border-0"
            />
          </div>

        </div>
        <div className="flex items-center mt-[10px] bg-[#F0F0F2] rounded-lg overflow-hidden">

          <select className="w-full bg-transparent p-[12px] text-[14px] outline-none cursor-pointer">
            <option>Headquarter</option>
            <option>Branch 1</option>
            <option>Branch 2</option>
          </select>

          <button className="px-[15px] py-[12px] bg-[#E5E6E9]">
           <FontAwesomeIcon className="text-[12px]" icon={faArrowRight} />
          </button>

        </div>

      </div>
      <div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[10px]">

          {empTypeArray.map((e, index) => {
            return (

              <div
                key={index}
                className={`${e.clr} rounded-xl h-[110px] flex flex-col justify-between p-[15px]`}
              >
                <div className="w-[22px] h-[2px] bg-gray-500"></div>
                <div className="flex justify-between items-center gap-[5px]">

                  <div>
                    <p className="text-[14px] font-medium leading-[20px]">
                      {e.EmpType}
                    </p>

                    <p className="text-[13px] text-gray-500 mt-[3px]">
                      0
                    </p>
                  </div>
                   <FontAwesomeIcon className="pe-[10px]" icon={faAngleRight} />

                </div>

              </div>

            );
          })}

        </div>

      </div>

    </div>

  </Modal.Body>
</Modal>
          {/* record Cards */}
          <div
            className="grid grid-cols-1 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 
             mt-[20px] gap-[15px]"
          >
            {/* frst card */}
            <Card
              hdr={"Early Risers"}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* scnd card */}
            <Card
              hdr={"Late Comers"}
              NoRecord={true}
              progressBars={false}
            ></Card>
          </div>
          <div className="grid grid-cols-1 gap-[10px] 2xl:grid-cols-4 xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-2 mt-[25px]">
            {/* card 1 */}
            <div className="h-[100px] bg-[#C8FACD] rounded-lg flex items-center p-[14px] gap-[20px]">
              <div className="rounded-[50%] h-[50px] w-[50px] bg-[#A7EDB9] flex items-center justify-center">
                <img className="h-[30px] w-[30px]" src={icon1} alt="#" />
              </div>
              <div className="">
                <h6 className="text-[#005249] font-bold">12</h6>
                <p className="text-[12px] font-semibold text-[#005249]">
                  Active Employees
                </p>
              </div>
            </div>
            {/* card 2 */}
            <div className="h-[100px] bg-[#CAFDF5] rounded-lg flex items-center p-[14px] gap-[20px]">
              <div className="rounded-[50%] h-[50px] w-[50px] bg-[#A4F0F0] flex items-center justify-center">
                <img className="h-[30px] w-[30px]" src={icon2} alt="#" />
              </div>
              <div>
                <h6 className="text-[#003768] font-bold">0</h6>
                <p className="text-[12px] font-semibold text-[#003768]">
                  Separations in 30 Days
                </p>
              </div>
            </div>
            {/* card 3 */}
            <div className="h-[100px] bg-[#FFF5CC] rounded-lg flex items-center p-[14px] gap-[20px]">
              <div className="rounded-[50%] h-[50px] w-[50px] bg-[#FFE8A8] flex items-center justify-center">
                <img className="h-[30px] w-[30px]" src={icon3} alt="#" />
              </div>
              <div className="">
                <h6 className="text-[#7A4100] font-bold">12</h6>
                <p className="text-[12px] font-semibold text-[#7A4100]">
                  Confirmation in 30 Days
                </p>
              </div>
            </div>
            {/* card 4 */}
            <div className="h-[100px] bg-[#FFE9D5] rounded-lg flex items-center p-[14px] gap-[20px]">
              <div className="rounded-[50%] h-[50px] w-[50px] bg-[#FFD0B9] flex items-center justify-center">
                <img className="h-[30px] w-[30px]" src={icon4} alt="#" />
              </div>
              <div className="">
                <h6 className="text-[#7A0916] font-bold">0</h6>
                <p className="text-[12px] font-semibold text-[#7A0916]">
                  Separations This Month
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-[1fr] gap-[15px] 2xl:grid-cols-[400px_650px_minmax(0,1fr)] xl:grid-cols-[auto] lg:grid-cols-[auto] md:grid-cols-[auto] mt-[20px]">
            {/* frst Card */}
            <div className="shadow-lg rounded-lg border-1 border-[#F0F0F0] h-auto md:h-[250px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">Mark Clock In/Clock Out</p>
                <div>
                  <div>Date</div>
                </div>
              </div>
              <div className="flex justify-center h-full gap-[10px] flex-col p-[10px]">
                <div className="flex justify-around">
                  <div className="flex gap-[5px]">
                    <p className="text-[12px]">clock</p>
                    <p className="text-[12px]">--- Exp:10:00 AM</p>
                  </div>
                  <div className="flex gap-[5px]">
                    <p className="text-[12px]">clock</p>
                    <p className="text-[12px]">--- Exp:07:00 AM</p>
                  </div>
                </div>
                {/* scnd portion of card */}
                <div className="text-center h-[30px] rounded-lg w-full bg-[#F4F6F8]">
                  00:00:00
                </div>
                <div className="grid grid-cols-1 gap-[10px] 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2">
                  <button className="text-white bg-[#8224E3] text-center text-[14px] rounded-lg h-[40px] hover:bg-[#9B50E9]">
                    Mark Check In
                  </button>
                  <button className="text-[#98A0AB] bg-white text-center text-[14px] rounded-lg h-[40px] border border-1 border-[#98A0AB]">
                    Mark Check Out
                  </button>
                </div>
              </div>
            </div>
            {/* scnd Card */}
            <div className="shadow-lg rounded-lg border-1 border-[#F0F0F0] h-auto md:h-[290px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">Leave Summary</p>
                <div>
                  <div>Date</div>
                </div>
              </div>
              <div className="flex mt-[10px] h-full gap-[10px] flex-col p-[10px]">
                {/* frst barCard*/}
                <div className="border-1 border-[#E5E8EB] rounded-lg border-dashed h-auto p-[10px] w-full flex items-start flex-col 2xl:flex-row 2xl:flex-row xl:flex-row lg:flex-row md:flex-row">
                  <div className="flex flex-row 2xl:flex-col 2xl:flex-col xl:flex-col lg:flex-col md:flex-col">
                    <p className="text-[11px]">
                      Casual <br /> Leaves
                    </p>
                    <p className="text-[#98A0AB] text-[12px]">(LRT-00001)</p>
                  </div>
                  {/* bar */}
                  <div>
                    <div className="bg-[#00B8D9] h-[6px] w-auto 2xl:w-[500px] 2xl:w-[500px] xl:w-[500px] lg:w-[500px] md:w-[500px] rounded-lg"></div>
                    {/*bar markings*/}
                    <div className="flex md:justify-around gap-[10px]">
                      {/* frst */}
                      <div>
                        <p className="text-[9px] text-gray">
                          Total: <span>8.00</span>{" "}
                        </p>
                      </div>
                      {/* scnd */}
                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-[50%] bg-[#919EAB]"></div>
                        <p className="text-[9px] text-gray">
                          Availed: <span>0.0</span>{" "}
                        </p>
                      </div>
                      {/* thrd */}
                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-[50%] bg-[#FFAB00]"></div>
                        <p className="text-[9px] text-gray">
                          Pending: <span>0</span>{" "}
                        </p>
                      </div>
                      {/* forth */}
                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-[50%] bg-[#00B8D9]"></div>
                        <p className="text-[9px] text-gray-">
                          Available: <span>8</span>{" "}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* scnd barCard */}
                <div className="border-1 border-dashed border-[#E5E8EB] rounded-lg p-[10px] w-full flex h-auto items-start flex-col 2xl:flex-row 2xl:flex-row xl:flex-row lg:flex-row md:flex-row">
                  <div className="flex flex-row 2xl:flex-col 2xl:flex-col xl:flex-col lg:flex-col md:flex-col">
                    <p className="text-[11px]">
                      Sick <br /> Leave
                    </p>
                    <p className="text-[#98A0AB] text-[12px]">(LRT-00002)</p>
                  </div>
                  {/* bar */}
                  <div>
                    <div className="bg-[#00B8D9] h-[6px] w-auto 2xl:w-[500px] 2xl:w-[500px] xl:w-[500px] lg:w-[500px] md:w-[500px] rounded-lg"></div>
                    {/* bar markings */}
                    <div className="flex md:justify-around gap-[10px]">
                      <div>
                        <p className="text-[9px] text-gray">
                          Total: <span>8.00</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-full bg-[#919EAB]"></div>
                        <p className="text-[9px] text-gray">
                          Availed: <span>0.0</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-full bg-[#FFAB00]"></div>
                        <p className="text-[9px] text-gray">
                          Pending: <span>0</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-[5px]">
                        <div className="h-[5px] w-[5px] rounded-full bg-[#00B8D9]"></div>
                        <p className="text-[9px] text-gray">
                          Available: <span>8</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* scnd */}
            </div>
            {/* thrd Card */}
            <div className="shadow-lg rounded-lg border-1 border-[#F0F0F0] h-[250px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">Clock</p>
                <div>
                  <div>Date</div>
                </div>
              </div>
              <div className="flex  justify-center h-full gap-[10px] flex-col p-[10px]">
                {/* scnd portion of card */}
                clock
              </div>
            </div>
          </div>
          {/* record Cards */}
          <div
            className="grid grid-cols-1 2xl:grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-3 
             mt-[25px] gap-[15px]"
          >
            {/* frst card */}
            <Card hdr={"Accolades"} NoRecord={true} progressBars={false}></Card>
            {/* scnd card */}
            <Card
              hdr={"NewsLetter"}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* thrd card */}
            <Card
              hdr={"Words of Wisdom"}
              NoRecord={true}
              progressBars={false}
            ></Card>
          </div>
          {/* attendance summary cards */}
          <div className="shadow-lg group mt-[25px] rounded-lg border-1 border-[#F0F0F0] h-[250px]">
            <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
              <p className="font-bold">Attendance Summary</p>
            </div>
            <div>
              {/* Slider */}
              <div className="relative p-5">
                {/* Previous Button */}
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 hidden -translate-y-1/2 z-10 bg-[#626262] text-white rounded-r-full h-[95px] w-[30px] group-hover:flex items-center justify-center"
                >
                  <span className="text-xl">‹</span>
                </button>

                {/* Cards Container */}
                <div
                  ref={sliderRef}
                  className="flex gap-[10px] overflow-x-auto scroll-smooth scrollbar-hide"
                >
                  {attendanceData.map((item, index) => (
                    <div
                      key={index}
                      style={{ backgroundColor: item.color }}
                      className="flex-shrink-0 w-[260px] h-[95px] rounded-xl p-[15px] relative"
                    >
                      {/* Top Line */}
                      <div
                        style={{ backgroundColor: item.line }}
                        className={`w-[22px] h-[2px] mb-[10px]`}
                      ></div>
                      {/* Card Title */}
                      <p className="font-medium text-[15px]">{item.title}</p>

                      {/* Card Value */}
                      <p className="text-sm text-[#667085] mt-[12px]">
                        {item.value}
                      </p>

                      {/* Small Arrow */}
                      <span className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#526477]">
                        ›
                      </span>
                    </div>
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 hidden -translate-y-1/2 z-10 bg-[#626262] text-white rounded-l-full h-[95px] w-[30px] group-hover:flex items-center justify-center"
                >
                  <span className="text-xl">›</span>
                </button>
              </div>
            </div>
          </div>
          <div className="shadow-lg rounded-lg border-1 border-[#F0F0F0] h-[250px] mt-[25px]">
            <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
              <p className="font-bold">My Check In Trends</p>
              <div>
                <div>Date</div>
              </div>
            </div>
            <div className="flex items-center justify-center h-full flex-col">
              <img className="h-[80px] w-[80px]" src={RecordNotFound} alt="#" />
              <p className="mt-[4px]">No Record Found !</p>
            </div>
          </div>
          <div>
            <AreaChart />
          </div>
          {/* Birthday Cards */}
          <div
            className="grid grid-cols-1 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 
             mt-[25px] gap-[15px]"
          >
            {/* frst card */}
            <div className="shadow-lg border rounded-lg border-1 border-[#F0F0F0] h-auto p-[10px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">Birthday</p>
              </div>
              <div className="mt-[15px]  group">
                <div className="flex justify-between items-center rounded-lg group-hover:bg-gray-100 p-[10px]">
                  <div className="flex gap-[20px]">
                    {/* crcle */}
                    <div className="h-[50px] w-[50px] text-white rounded-[50%] flex justify-center items-center bg-[#7429AE]">
                      AD
                    </div>

                    {/* data */}
                    <div>
                      <p className="font-bold text-[14px]">Ahad Dover</p>
                      <p className="text-gray text-[14px]">RI-00005</p>
                    </div>
                  </div>
                  {/* date */}
                  <div className="bg-[#F6F7F8] h-[30px] w-auto p-[6px] rounded-lg flex items-center">
                    <p className="text-gray">November 15</p>
                    {/* </div> */}
                  </div>
                </div>
              </div>
            </div>
            {/* scnd card */}
            <div className="shadow-lg border rounded-lg border-1 border-[#F0F0F0] h-auto p-[10px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">My Team</p>
              </div>
              <div className="flex gap-[20px]">
                <div className="mt-[15px] relative group">
                  <div className="h-[50px] w-[50px] text-white rounded-[50%] flex justify-center items-center bg-[#1F9DC7] hover:bg-[#8FCEE3]">
                    AA
                  </div>
                  <div className="absolute bottom-0 translate-y-[180px] bg-white hidden group-hover:block h-auto p-[10px] w-[500px] rounded-lg shadow-lg">
                    <div className="flex justify-between items-center rounded-lg p-[10px]">
                      <div className="flex gap-[20px]">
                        {/* crcle */}
                        <div className="h-[50px] w-[50px] text-white rounded-[50%] flex justify-center items-center bg-[#1F9DC7]">
                          AA
                        </div>

                        {/* data */}
                        <div>
                          <p className="font-bold text-[14px]">
                            Ayesha Abraham
                          </p>
                          <p className="text-gray text-[14px]">
                            Manager <br /> RI-00005
                          </p>
                        </div>
                      </div>
                      {/* date */}
                      <div className="bg-[#F6F7F8] h-[30px] w-auto p-[6px] rounded-lg flex items-center">
                        <p className="text-gray">Active</p>
                        {/* </div> */}
                      </div>
                    </div>
                    <div className="flex border-t-2 border-dashed border-gray-100 justify-evenly">
                      <div className="flex flex-col">
                        <p className="text-gray">Branch</p>
                        <p>HeadQuarter</p>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-gray">Department</p>
                        <p>HR/Admin</p>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-gray">Joining Date</p>
                        <p>Jan 01,2020</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-[15px] relative group">
                  <div className="h-[50px] w-[50px] text-white rounded-[50%] flex justify-center items-center bg-[#26CF88] hover:bg-[#92E7C3]">
                    EJ
                  </div>
                  <div className="absolute bottom-0 translate-y-[180px] bg-white hidden group-hover:block h-auto p-[10px] w-[500px] rounded-lg shadow-lg">
                    <div className="flex justify-between items-center rounded-lg p-[10px]">
                      <div className="flex gap-[20px]">
                        {/* crcle */}
                        <div className="h-[50px] w-[50px] text-white rounded-[50%] flex justify-center items-center bg-[#26CF88]">
                          EJ
                        </div>

                        {/* data */}
                        <div>
                          <p className="font-bold text-[14px]">Ehsan Joe</p>
                          <p className="text-gray text-[14px]">
                            Executive <br /> RI-00010
                          </p>
                        </div>
                      </div>
                      {/* date */}
                      <div className="bg-[#F6F7F8] h-[30px] w-auto p-[6px] rounded-lg flex items-center">
                        <p className="text-gray">Active</p>
                        {/* </div> */}
                      </div>
                    </div>
                    <div className="flex border-t-2 border-dashed border-gray-100 justify-evenly">
                      <div className="flex flex-col">
                        <p className="text-gray">Branch</p>
                        <p>HeadQuarter</p>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-gray">Department</p>
                        <p>Support</p>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-gray">Joining Date</p>
                        <p>Jan 02,2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* record Cards */}
          <div
            className="grid grid-cols-1 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 
             mt-[25px] gap-[15px]"
          >
            {/* frst card */}
            <Card
              hdr={"New Joiners"}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* scnd card */}
            <Card
              hdr={"Upcoming Work Anniversary"}
              NoRecord={true}
              progressBars={false}
            ></Card>
          </div>
          {/* ProgressBar cards */}
          <div
            className="grid grid-cols-1 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 
             mt-[25px] gap-[15px]"
          >
            {/* frst card */}
            <Card
              hdr={"Head Count By Age"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#F78DA7",
                  progressWholeClr: "#FDE2E9",
                  progressLeftSideData: "31-40 Years",
                  progressRightSideData: "10 (83.3%)",
                },
                {
                  progressValueClr: "#919EAB",
                  progressWholeClr: "#E3E7EA",
                  progressLeftSideData: "41-50 Years",
                  progressRightSideData: "1 (8.3%)",
                },
                {
                  progressValueClr: "#FFBB16",
                  progressWholeClr: "#FFEEC5",
                  progressLeftSideData: "70+ Years",
                  progressRightSideData: "1 (8.3%)",
                },
              ]}
            ></Card>
            {/* scnd card */}
            <Card
              hdr={"Head Count By Branch"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#B9D015",
                  progressWholeClr: "#F0F0F0",
                  progressLeftSideData: "Headquarter",
                  progressRightSideData: "12 (100.0%)",
                },
              ]}
            ></Card>
            {/* thrd card */}
            <Card
              hdr={"Head Count By Department"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#FCB900",
                  progressWholeClr: "#FEEDBF",
                  progressLeftSideData: "Marketing",
                  progressRightSideData: "3 (25.0%)",
                },
                {
                  progressValueClr: "#FF5630",
                  progressWholeClr: "#FFD5CB",
                  progressLeftSideData: "Finance",
                  progressRightSideData: "3 (25.0%)",
                },
                {
                  progressValueClr: "#5366DF",
                  progressWholeClr: "#D4DDFF",
                  progressLeftSideData: "HR/Admin",
                  progressRightSideData: "2 (16.7%)",
                },
                {
                  progressValueClr: "#006C9C",
                  progressWholeClr: "#BFDAE6",
                  progressLeftSideData: "Support",
                  progressRightSideData: "2 (16.7%)",
                },
                {
                  progressValueClr: "#FCB900",
                  progressWholeClr: "#FEEDBF",
                  progressLeftSideData: "Admin",
                  progressRightSideData: "2 (16.7%)",
                },
                {
                  progressValueClr: "#F78DA7",
                  progressWholeClr: "#FDE2E9",
                  progressLeftSideData: "Management",
                  progressRightSideData: "2 (16.7%)",
                },
              ]}
            ></Card>
            {/* forth card */}
            <Card
              hdr={"Head Count By Age"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#454F5B",
                  progressWholeClr: "#D0D3D6",
                  progressLeftSideData: "Executive",
                  progressRightSideData: "6 (50.0%)",
                },
                {
                  progressValueClr: "#FFAB00",
                  progressWholeClr: "#FFEABF",
                  progressLeftSideData: "Manager",
                  progressRightSideData: "5 (8.3%)",
                },
                {
                  progressValueClr: "#FFBB16",
                  progressWholeClr: "#FFEABF",
                  progressLeftSideData: "CEO",
                  progressRightSideData: "1 (8.3%)",
                },
              ]}
            ></Card>
            {/* fifth card */}
            <Card
              hdr={"Head Count By Department"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "",
                  progressWholeClr: "#C7C0AF",
                  progressLeftSideData: "Permanent",
                  progressRightSideData: "12 0(100.0%)",
                },
                {
                  progressValueClr: "",
                  progressWholeClr: "#BfCDD9",
                  progressLeftSideData: "Contractual",
                  progressRightSideData: "0 (0.0%)",
                },
                {
                  progressValueClr: "",
                  progressWholeClr: "#BfCDD9",
                  progressLeftSideData: "Daily Wager",
                  progressRightSideData: "0 (0.0%)",
                },
                {
                  progressValueClr: "#",
                  progressWholeClr: "#D6D1E4",
                  progressLeftSideData: "Piece Rated",
                  progressRightSideData: "0 (0.0%)",
                },
                {
                  progressValueClr: "",
                  progressWholeClr: "#D6D1E4",
                  progressLeftSideData: "Management Trainee",
                  progressRightSideData: "0 (0.0%)",
                },
              ]}
            ></Card>
            {/* Sixth card */}
            <Card
              hdr={"Head Count By Location"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#0693E3",
                  progressWholeClr: "#D4DDFF",
                  progressLeftSideData: "Lahore",
                  progressRightSideData: "12 (100.0%)",
                },
              ]}
            ></Card>
            {/* sevnth card */}
            <Card
              hdr={"Head Count By Service"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#5A4992",
                  progressWholeClr: "#D6D1E4",
                  progressLeftSideData: "5-10 Year",
                  progressRightSideData: "12 (100.0%)",
                },
              ]}
            ></Card>
            {/* eight card */}
            <Card
              hdr={"Attrition By Separation Type"}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* nine card */}
            <Card
              hdr={"Expense Report"}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* tenth card */}
            <Card
              hdr={"Monthly Attendance Report"}
              NoRecord={false}
              progressBars={false}
              graph={true}
            ></Card>
            {/* elevnth card */}
            <Card
              hdr={"Gender Wise Head Count"}
              graph={false}
              NoRecord={false}
              progressBars={true}
              progressData={[
                {
                  progressValueClr: "#CF2E2E",
                  progressWholeClr: "#F3CBCB",
                  progressLeftSideData: "Male",
                  progressRightSideData: "6 (50.0%)",
                },
                {
                  progressValueClr: "#637381",
                  progressWholeClr: "#D8DCDF",
                  progressLeftSideData: "Female",
                  progressRightSideData: "6 (50%)",
                },
                {
                  progressValueClr: "",
                  progressWholeClr: "#F3CBCB",
                  progressLeftSideData: "Others",
                  progressRightSideData: "0 (0%)",
                },
              ]}
            ></Card>
            {/* twelth card */}
            <Card
              hdr={"Company Documents & Policies"}
              graph={false}
              NoRecord={true}
              progressBars={false}
            ></Card>
            {/* thirteen card */}
            <div className="shadow-lg rounded-lg border-1 border-[#F0F0F0] h-auto p-[10px]">
              <div className="border-b-1 border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
                <p className="font-bold">Support Email</p>
              </div>
            </div>
            {/* forteen card */}
            <Card
              hdr={"New Joiners By Gender"}
              graph={false}
              NoRecord={true}
              progressBars={false}
            ></Card>
          </div>
        </main>
      </div>
    </>
  );
}

export default DashBoard;
