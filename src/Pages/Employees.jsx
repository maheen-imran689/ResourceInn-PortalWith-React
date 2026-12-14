import {useState} from "react";
import NavBar from "../Components/Nav.jsx";
import SecondarySideBar from "../Components/SecondarySideBar.jsx";
import SideBar from "../Components/SideBar.jsx";
import book from "../assets/Images/notifications.svg";
import flag from "../assets/Images/Flag.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TableTopNav from "../Components/TableTopNav.jsx";
import {faArrowRight,faSearch,faGrip,faList,faPlayCircle,faPlus,faDownload} from "@fortawesome/free-solid-svg-icons";
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Row, Col, Pagination} from "antd";
import {DataTable} from "../Components/TableForEmployees.jsx";
import youTubeLogo from "../assets/Images/youtubeLogo.png";
import cpuChipIcon from "../assets/Images/cpuChipIcon.svg";
import subordinateIcon from "../assets/Images/subordinateIcon.svg";
import FilterModal from "../Components/FilterModal.jsx";
import { employees } from "../Components/EmployeeData.js";
import AntModel from "../Components/AntModal.jsx";
import {CustomModal} from "../Components/Modal.jsx";
function Employees() {
   const [value, setValue] =useState('all');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  let [Text, setText] = useState("");
  let [openModalForAllBtn,setOpenModalForAllBtn] = useState(false);
  let [showSecondarySideBar, setshowSecondarySideBar] = useState(false);
  let [currentPage, setCurrentPage] = useState(1);
  let [noOfRecordsforPage, setNoOfRecordsforPage] = useState(6);
  const [open, setOpen] = useState(false);
  const [showTable1, setshowTable1] = useState(false);
  let [showTable2, setshowTable2] = useState(false);
  let currentPageNumber = currentPage;
  let noOfRecords = noOfRecordsforPage;
  let startIndex = (currentPageNumber - 1) * noOfRecords;
  let lastIndex = startIndex + noOfRecords;
  let visibleRecords = employees.slice(startIndex, lastIndex);
  let [showDemoModal,setShowDemoModal] = useState(false);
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
          className={`overflow-x-hidden scrollbar-none overflow-y-auto ${showSecondarySideBar ? "col-start-3" : "col-start-2"} translate-y-[40px]`}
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
          {/* scnd mAin Bar */}
          <div className="border-1 border-dashed border-collapsed border-[#E5E8EB] flex gap-[15px] sm:gap-[0px] flex-col sm:flex-row justify-between items-center h-[76px] p-[10px]">
            <div className="flex gap-[15px]">
             <TabContext value={value}> 
               <TabList
                onChange={handleChange}
          
          sx={{minHeight:0,width:'100%' ,'& .MuiTabs-indicator': { display: 'none' },
    '& .css-hzcega-MuiTabs-list': {
     gap:'25px'}}}
        >
          <Tab label="All" value="all" sx={{
            color:'gray',padding:'2px',height:'35px',width:'60px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            },
          }} icon={ <img
                  src={cpuChipIcon}
                  className="h-[30px] w-[70px]"
                  alt="#"
                />} iconPosition="start" />
          <Tab label="Subordinates" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            },
          }} value="subordinates" icon={<img
                  src={subordinateIcon}
                  className="h-[30px] w-[70px]"
                  alt="#"
                />} iconPosition="start" />
        </TabList>
        </TabContext>
            </div>
            <div className="flex gap-[10px] text-[15px]">
              <p>Need Assistance ?</p>
              <img className="h-[30px] w-[35px]" src={youTubeLogo} alt="#" />
            </div>
          </div>
          {/* main page Header Text */}
          <div className="mt-[25px] gap-[40px] sm:gap-0 p-[6px] flex flex-col sm:flex-row items-center justify-between">
            <div>
              <h2 className="font-bold">Employees</h2>
              <p className="text-[13px]">Manage employees from one place</p>
            </div>
            <div className="flex flex-col gap-[15px]">
              <div className="flex gap-[10px]">
                {value=='all'? <>
                      <button className="rounded-lg w-[90px] text-white border border-1 border-[#7635DC] bg-[#7635DC] h-[32px] text-[12px] flex gap-[10px] items-center justify-center p-[2px] font-bold cursor-pointer" onClick={() => setShowDemoModal(!showDemoModal)}>
                  <FontAwesomeIcon icon={faPlayCircle} /> Demo
                </button>
               {showDemoModal && <CustomModal headerName='Employee' demo={true} setShowDemoModal={setShowDemoModal}/>}
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>setOpenModalForAllBtn(true)}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                <AntModel setOpenModalForAllBtn={setOpenModalForAllBtn} openModalForAllBtn={openModalForAllBtn} info={true}></AntModel>
             
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#5CB85C] bg-[#5CB85C] text-[12px] h-[32px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer">
                  <FontAwesomeIcon icon={faDownload} />
                  Import
                </button>
                </>:
                <>
                 <button className="rounded-lg w-[90px] text-white border border-1 border-[#7635DC] bg-[#7635DC] h-[32px] text-[12px] flex gap-[10px] items-center justify-center p-[2px] font-bold cursor-pointer" onClick={() => setShowDemoModal(!showDemoModal)}>
                  <FontAwesomeIcon icon={faPlayCircle} /> Demo
                </button>
                {showDemoModal && <CustomModal headerName='Employee' demo={true} setShowDemoModal={setShowDemoModal}/>}
                
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer">
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                </>
                }
               
              </div>
            </div>
          </div>
          {/* Box Icons  */}
          <div className="flex gap-0 justify-end mt-[30px]">
            {/* boxIcon 1 */}
            <div
              className="h-[30px] flex justify-center items-center w-[35px] border border-1 hover:bg-[#F5F5F5]"
              onClick={() => { 
                value == 'all'?
                setshowTable1(false):
                setshowTable2(false);
              
              }}
            >
              <FontAwesomeIcon icon={faGrip} />
            </div>
            <div
              className="h-[30px] flex justify-center items-center w-[35px] border border-1 hover:bg-[#F5F5F5]"
              onClick={() =>{ 
                value == 'all'?
                setshowTable1(true):
                setshowTable2(true);
              
              }}
            >
              <FontAwesomeIcon icon={faList} />
            </div>
          </div>
          {/* cards section */}
           <TabContext value={value}>
        <TabPanel value="all">
           {!showTable1 ? <><TableTopNav
                noOfData={6}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees}
                setCurrentPage={setCurrentPage}
              />
              <div className="mt-[15px]">
                <Row gutter={[20, 20]} className="flex flex-wrap mt-[20px]">
                  {visibleRecords.map((e) => {
                    return (
                      <Col xs={24} md={12} sm={12} lg={12} xl={6} key={e.id}>
                        <div className="h-auto border border-1 border-gray-100 rounded-lg shadow-lg hover:bg-[#F9F9F9]">
                          {/* upper Part of card */}
                          <div className="flex items-center justify-between p-[10px]">
                            <div className="flex p-[5px] gap-[10px]">
                              {/* profileImage */}
                              <div className="h-[50px] w-[50px] bg-[#28C34C] rounded-[50%] flex justify-center items-center text-white relative">
                                {e.initials}
                                <div
                                  className={`absolute h-[10px] w-[10px] ${e.status === "Active" ? "bg-green-500" : "bg-red-500"}  rounded-[50%] bottom-0 right-0`}
                                ></div>
                              </div>
                              {/* detail Div */}
                              <div>
                                <p className="font-bold">{e.name}</p>
                                <p className="text-[10px] text-gray-400">
                                  {e.employeeId}
                                </p>
                                <p className="text-[10px] text-gray-400">
                                  {e.department}
                                </p>
                              </div>
                            </div>
                            <FontAwesomeIcon
                              icon={faArrowRight}
                              className="text-[12px]"
                            />
                          </div>
                          {/* cards bottom part */}
                          <div className="border-t border-t-1 border-t-gray-200 border-dashed border-gray-100 flex justify-evenly p-[8px]">
                            {/* 1 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Branch
                              </p>
                              <p className="text-[13px] ">{e.branch}</p>
                            </div>
                            {/* 2 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Department
                              </p>
                              <p className="text-[13px]">{e.department}</p>
                            </div>
                            {/* 3 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Joining Date
                              </p>
                              <p className="text-[13px]">{e.joiningDate}</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
                <div className="flex justify-end items-center mt-[20px]">
                  <p className="text-[13px] pe-[15px]">
                    {startIndex} -
                    {lastIndex > employees.length
                      ? employees.length
                      : lastIndex}
                    of {employees.length}
                  </p>
                  <Pagination
                    current={currentPage}
                    total={employees.length}
                    pageSize={noOfRecordsforPage}
                    defaultPageSize={noOfRecords}
                    onChange={(page, pageSize) => {
                      setCurrentPage(page);
                      setNoOfRecordsforPage(pageSize);
                    }}
                  />
                </div>
              </div>
              <FilterModal open={open} setOpen={setOpen}/>
              </>:<>
              <TableTopNav
                noOfData={6}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees}
                setCurrentPage={setCurrentPage}
              />
              <DataTable noOfRecordsforPage={noOfRecordsforPage} />
            </>}
        </TabPanel>

        <TabPanel value="subordinates">
          {!showTable2 ? <><TableTopNav
                noOfData={6}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees}
                setCurrentPage={setCurrentPage}
              />
              <div className="mt-[15px]">
                <Row gutter={[20, 20]} className="flex flex-wrap mt-[20px]">
                  {visibleRecords.map((e) => {
                    return (
                      <Col xs={24} md={12} sm={12} lg={12} xl={6} key={e.id}>
                        <div className="h-auto border border-1 border-gray-100 rounded-lg shadow-lg hover:bg-[#F9F9F9]">
                          {/* upper Part of card */}
                          <div className="flex items-center justify-between p-[10px]">
                            <div className="flex p-[5px] gap-[10px]">
                              {/* profileImage */}
                              <div className="h-[50px] w-[50px] bg-[#28C34C] rounded-[50%] flex justify-center items-center text-white relative">
                                {e.initials}
                                <div
                                  className={`absolute h-[10px] w-[10px] ${e.status === "Active" ? "bg-green-500" : "bg-red-500"}  rounded-[50%] bottom-0 right-0`}
                                ></div>
                              </div>
                              {/* detail Div */}
                              <div>
                                <p className="font-bold">{e.name}</p>
                                <p className="text-[10px] text-gray-400">
                                  {e.employeeId}
                                </p>
                                <p className="text-[10px] text-gray-400">
                                  {e.department}
                                </p>
                              </div>
                            </div>
                            <FontAwesomeIcon
                              icon={faArrowRight}
                              className="text-[12px]"
                            />
                          </div>
                          {/* cards bottom part */}
                          <div className="border-t border-t-1 border-t-gray-200 border-dashed border-gray-100 flex justify-evenly p-[8px]">
                            {/* 1 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Branch
                              </p>
                              <p className="text-[13px] ">{e.branch}</p>
                            </div>
                            {/* 2 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Department
                              </p>
                              <p className="text-[13px]">{e.department}</p>
                            </div>
                            {/* 3 */}
                            <div>
                              <p className="text-[13px] text-gray-400">
                                Joining Date
                              </p>
                              <p className="text-[13px]">{e.joiningDate}</p>
                            </div>
                          </div>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
                <div className="flex justify-end items-center mt-[20px]">
                  <p className="text-[13px] pe-[15px]">
                    {startIndex} -
                    {lastIndex > employees.length
                      ? employees.length
                      : lastIndex}
                    of {employees.length}
                  </p>
                  <Pagination
                    current={currentPage}
                    total={employees.length}
                    pageSize={noOfRecordsforPage}
                    defaultPageSize={noOfRecords}
                    onChange={(page, pageSize) => {
                      setCurrentPage(page);
                      setNoOfRecordsforPage(pageSize);
                    }}
                  />
                </div>
              </div>
              <FilterModal open={open} setOpen={setOpen}/>
              </>:<>
              <TableTopNav
                noOfData={6}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees}
                setCurrentPage={setCurrentPage}
              />
              <DataTable noOfRecordsforPage={noOfRecordsforPage} />
            </>}
        </TabPanel>

      </TabContext>
        
        </main>
      </div>
    </>
  );
}

export default Employees;
