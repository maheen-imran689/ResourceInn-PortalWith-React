import {useState} from "react";
import NavBar from "../Components/Nav.jsx";
import SecondarySideBar from "../Components/SecondarySideBar.jsx";
import SideBar from "../Components/SideBar.jsx";
import book from "../assets/Images/notifications.svg";
import flag from "../assets/Images/Flag.svg";
import companyIcon from "../assets/Images/companyIcon.svg";
// import 'bootstrap/dist/css/bootstrap.min.css';

import recordNotFound2 from "../assets/Images/recordNotFound2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TableTopNav from "../Components/TableTopNav.jsx";
import {faArrowRight,faSearch,faGrip,faList,faPlayCircle,faPlus,faDownload,faXmark,faArrowLeft,faCheck, faPerson} from "@fortawesome/free-solid-svg-icons";
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Row, Col, Pagination} from "antd";
import {DataTableForCompany,DataTableForLocations,DataTableForBranches,DataTableForDepartments,DataTableForGrades,DataTableForDesignations,DataTableForJobTitles} from "../Components/TableForEmployees.jsx";
import youTubeLogo from "../assets/Images/youtubeLogo.png";
import locationIcon from "../assets/Images/locationIcon.svg";
import areaIcon from "../assets/Images/areaIcon.png";
import branchIcon from "../assets/Images/branchIcon.svg";
import departmentIcon from "../assets/Images/departmentIcon.png";
import gradeIcon from "../assets/Images/gradeIcon.png";
import groupsIcon from "../assets/Images/groupsIcon.png";
import jobTitleIcon from "../assets/Images/jobTitleIcon.png";
import designationIcon from "../assets/Images/designationIcon.png";
import FilterModal from "../Components/FilterModal.jsx";
import { employees } from "../Components/EmployeeData.js";
import AntModel from "../Components/AntModal.jsx";
import {CreateGroupModal,CreateFormModals,CreateFormModals2} from "../Components/Modal.jsx";
import {BtnTextBootstrapComponent,BtnTextComponent} from "../Components/btnTextComponent.jsx";

function Organization() {
   const [value, setValue] =useState('companies');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  let [Text, setText] = useState("");
  let [openModalForAllBtn,setOpenModalForAllBtn] = useState(false);
  let [showSecondarySideBar, setshowSecondarySideBar] = useState(false);
  let [currentPage, setCurrentPage] = useState(1);
  let [noOfRecordsforPage, setNoOfRecordsforPage] = useState(11);
  const [open, setOpen] = useState(false);
  let currentPageNumber = currentPage;
  let noOfRecords = noOfRecordsforPage;
  let startIndex = (currentPageNumber - 1) * noOfRecords;
  let lastIndex = startIndex + noOfRecords;
  let visibleRecords = employees.slice(startIndex, lastIndex);
  let [showNextModal,setShowNextModal] = useState(false);
  let [activeModal,setActiveModal] = useState(null);
   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);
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
            <div className="flex flex-1 min-w-0 w-full ">
            <Box sx={{ width: '100%', minWidth: 0, overflow: 'hidden','& .css-hzcega-MuiTabs-list': {
     gap:'15px'} }}>  
             <TabContext value={value}> 
       <TabList
  onChange={handleChange}
  variant="scrollable"
  scrollButtons="auto"
  allowScrollButtonsMobile
  visibleScrollbar
  sx={{
    width: '100%',
    minWidth: 0,

    '& .MuiTabs-indicator': {
      display: 'none',
    },

    '& .MuiTabList-list': {
      gap: '12px',
      flexWrap: 'nowrap',
    },

    '& .MuiTab-root': {
      flexShrink: 0,
      minWidth: 'max-content',
      whiteSpace: 'nowrap',
    },
  }}
>
          <Tab label="Companies" value="companies" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} icon={ <img
                  src={companyIcon}
                  className="h-[30px] w-[70px]"
                  alt="#"
                />} iconPosition="start" />
          <Tab label="Locations" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="locations" icon={<img
                  src={locationIcon}
                  className="h-[30px] w-[70px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Areas" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'10px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="areas" icon={<img
                  src={areaIcon}
                  className="h-[30px] w-[35px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Branches" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="branches" icon={<img
                  src={branchIcon}
                  className="h-[30px] w-[70px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Departments" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="departments" icon={<img
                  src={departmentIcon}
                  className="h-[30px] w-[30px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Grade" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="grades" icon={<img
                  src={gradeIcon}
                  className="h-[30px] w-[40px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Designations" sx={{
            color:'gray',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="designations" icon={<img
                  src={designationIcon}
                  className="h-[30px] w-[30px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Job Titles" sx={{
            color:'gray',whiteSpace: 'nowrap',padding:'2px',height:'35px',width:'120px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            }, '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="jobTitles" icon={<img
                  src={jobTitleIcon}
                  className="h-[30px] w-[30px]"
                  alt="#"
                />} iconPosition="start" />
                <Tab label="Groups" sx={{
            color:'gray',padding:'2px',height:'35px',width:'130px',fontSize:'10px',display:'flex',justifyContent:'center',alignItems:'center',gap:'0px',minHeight:'0px',borderRadius:'10px',minWidth:'0px' ,'&.Mui-selected': { 
            color: '#5B2DBA',
            backgroundColor: '#F4EFFC',
            border:'1px solid #F4EFFC'
            },
            '& .MuiTab-icon': {
            marginRight: '0px',
            }
          }} value="groups" icon={<img
                  src={groupsIcon}
                  className="h-[30px] w-[30px]"
                  alt="#"
                />} iconPosition="start" />
            <CreateGroupModal showNextModal={showNextModal} handleClose={handleClose} setShowNextModal={setShowNextModal} show={show}/>

        </TabList>
        </TabContext>
        </Box>  
            </div>
          </div>
          {/* main page Header Text */}
          <div className="mt-[25px] gap-[40px] sm:gap-0 p-[6px] flex flex-col sm:flex-row items-center justify-between">
          {value=='companies'? <>
            <div>
              <h2 className="font-bold">Companies</h2>
              <p className="text-[13px]">Manage companies from one place</p>
            </div>
            <div className="flex flex-col gap-[15px]">
              <div className="flex gap-[10px]">
                 
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>setOpenModalForAllBtn(true)}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                <AntModel setOpenModalForAllBtn={setOpenModalForAllBtn} openModalForAllBtn={openModalForAllBtn} info={true}></AntModel>
             
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#5CB85C] bg-[#5CB85C] text-[12px] h-[32px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() => {setActiveModal('MasterBtnOfComapnyPage');
                } }>
                  <FontAwesomeIcon icon={faDownload} />
                  Master
                </button>      
                {activeModal == 'MasterBtnOfComapnyPage' && <>
                <CreateFormModals activeModal={activeModal} setActiveModal={setActiveModal}/>
                </>}
                <button className="rounded-lg w-auto text-white border border-1 border-[#5CB85C] bg-[#5CB85C] text-[12px] h-[32px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() => {setActiveModal('OrganizaionBtnOfComapnyPage');
                } }>
                  <FontAwesomeIcon icon={faDownload} />
                  Organization
                </button>
                 {activeModal == 'OrganizaionBtnOfComapnyPage' && <>
                <CreateFormModals activeModal={activeModal} setActiveModal={setActiveModal}/>
                </>}
                </div>
                </div>
                </>: value=='locations'?
                <>
                <BtnTextBootstrapComponent hdng='Locations' para='Manage locations from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/>
               </>
                : value=='areas'?
                 <>
                  <BtnTextBootstrapComponent hdng='Areas' para='Manage areas from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/>
               </>
                : value=='branches'?
                 <>
                <BtnTextBootstrapComponent hdng='Branches' para='Manage branches from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/></>
                :value=='departments'?
                 <>
                <BtnTextBootstrapComponent hdng='Departments' para='Manage departments from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/></>
                :value=='grades'? <>
                <BtnTextBootstrapComponent hdng='Grades' para='Manage grades from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn} grade={true}/></>:value=='designations'?<>
                <BtnTextBootstrapComponent hdng='Designations' para='Manage designations from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/></>:value=='jobTitles'?<>
                <BtnTextBootstrapComponent hdng='Job Titles' para='Manage job titles from one place' openModalForAllBtn={openModalForAllBtn} setOpenModalForAllBtn={setOpenModalForAllBtn}/></>:
                <>
                <BtnTextBootstrapComponent hdng='Groups' para='Manage groups from one place'  openModalForAllBtn={show} setOpenModalForAllBtn={setShow}/>
                </>
                }
          </div>
          {/* cards section */}
           <TabContext value={value}>
        <TabPanel value="companies">
           <TableTopNav
                noOfData={1}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForCompany/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>

        <TabPanel value="locations">
             <TableTopNav
                noOfData={1}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForLocations/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
         <TabPanel value="areas">
             <TableTopNav
                noOfData={1}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForLocations/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
         <TabPanel value="branches">
             <TableTopNav
                noOfData={1}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForBranches/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
        <TabPanel value="departments">
             <TableTopNav
                noOfData={12}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForDepartments/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
         <TabPanel value="grades">
             <TableTopNav
                noOfData={1}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForGrades/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
         <TabPanel value="designations">
             <TableTopNav
                noOfData={4}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForDesignations/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
        <TabPanel value="jobTitles">
             <TableTopNav
                noOfData={11}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <DataTableForJobTitles/>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>
        <TabPanel value="groups">
             <TableTopNav
                noOfData={11}
                setNoOfRecordsforPage={setNoOfRecordsforPage}
                setOpen={setOpen}
                data={employees} 
                setCurrentPage={setCurrentPage}
              />
              <div className="h-[400px] border-gray-100 shadow-sm">
                <div className="flex flex-col  h-[100%] justify-center items-center">
                  <img src={recordNotFound2} alt="#" />
                  <p className="font-bold">No Records Found!</p>
                </div>
              </div>
              <FilterModal open={open} setOpen={setOpen}/>
        </TabPanel>

      </TabContext>
        </main>
      </div>
    </>
  );
}

export default Organization;
