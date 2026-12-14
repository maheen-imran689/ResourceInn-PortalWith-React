import { useState } from "react";
import NavBar from "../Components/Nav.jsx";
import SecondarySideBar from "../Components/SecondarySideBar.jsx";
import SideBar from "../Components/SideBar.jsx";
import book from "../assets/Images/notifications.svg";
import flag from "../assets/Images/Flag.svg";
import companyIcon from "../assets/Images/companyIcon.svg";
import recordNotFound2 from "../assets/Images/recordNotFound2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TableTopNav from "../Components/TableTopNav.jsx";
import { DataTableForAttendancePlanner,DataTableForAbsentPolicy } from "../Components/TableForEmployees.jsx";
import { AbsentPolicyEditModal , AbsentPolicyViewModal } from "../Components/AttendancePolicyModals.jsx";

import {
  faSearch,
  faPlus,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Row, Col, Pagination } from "antd";
import {
  DataTableForCompany,
  DataTableForLocations,
  DataTableForBranches,
  DataTableForDepartments,
  DataTableForGrades,
  DataTableForDesignations,
  DataTableForJobTitles,
} from "../Components/TableForEmployees.jsx";
import youTubeLogo from "../assets/Images/youtubeLogo.png";
import locationIcon from "../assets/Images/locationIcon.svg";
import areaIcon from "../assets/Images/areaIcon.png";
import FilterModal from "../Components/FilterModal.jsx";
import { employees } from "../Components/EmployeeData.js";
import absentImage from "../assets/Images/absentImage.svg";
import {
  CreateGroupModal,
  CreateFormModals2,
  PolicyCreateModal,
} from "../Components/Modal.jsx";
import { BtnTextBSComponentForAssetsPage } from "../Components/btnTextComponent.jsx";

function PolicyPlanner() {
  const [value, setValue] = useState("absent");
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  let [Text, setText] = useState("");
  let [openModalForAllBtn, setOpenModalForAllBtn] = useState(false);
  let [showSecondarySideBar, setshowSecondarySideBar] = useState(false);
  let [currentPage, setCurrentPage] = useState(1);
  let [noOfRecordsforPage, setNoOfRecordsforPage] = useState(11);
  const [open, setOpen] = useState(false);
  let currentPageNumber = currentPage;
  let noOfRecords = noOfRecordsforPage;
  let startIndex = (currentPageNumber - 1) * noOfRecords;
  let lastIndex = startIndex + noOfRecords;
  let visibleRecords = employees.slice(startIndex, lastIndex);
  let [showNextModal, setShowNextModal] = useState(false);
  let [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp] = useState(null);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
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
            <div className="flex flex-1 min-w-0 w-full">
              <Box
                sx={{
                  width: "100%",
                  minWidth: 0,
                  overflow: "hidden",
                  "& .css-hzcega-MuiTabs-list": {
                    gap: "22px",
                  },
                }}
              >
                <TabContext value={value}>
                  <TabList
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    visibleScrollbar
                    sx={{
                      width: "100%",
                      minWidth: 0,

                      "& .MuiTabs-indicator": {
                        display: "none",
                      },

                      "& .MuiTabList-list": {
                        gap: "12px",
                        flexWrap: "nowrap",
                      },

                      "& .MuiTab-root": {
                        flexShrink: 0,
                        minWidth: "max-content",
                        whiteSpace: "nowrap",
                      },
                    }}
                  >
                    <Tab
                      label="Absent"
                      value="absent"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      icon={
                        <img
                          src={absentImage}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                    <Tab
                      label="Missing"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="missing"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                     <Tab
                      label="Late Arrival"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="late arrival"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                     <Tab
                      label="Early Left"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="early left"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                     <Tab
                      label="Short Duration"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="short duration"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                     <Tab
                      label="Relaxation"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="relaxation"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                    <Tab
                      label="Leave"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="leave"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                    <Tab
                      label="Over Time"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="overtime"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                    <Tab
                      label="CPL"
                      sx={{
                        color: "gray",
                        padding: "2px",
                        height: "35px",
                        width: "10%",
                        fontSize: "10px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "0px",
                        minHeight: "0px",
                        borderRadius: "10px",
                        minWidth: "0px",
                        "&.Mui-selected": {
                          color: "#5B2DBA",
                          backgroundColor: "#F4EFFC",
                          border: "1px solid #F4EFFC",
                        },
                        "& .MuiTab-icon": {
                          marginRight: "0px",
                        },
                      }}
                      value="cpl"
                      icon={
                        <img
                          src={locationIcon}
                          className="h-[30px] w-[70px]"
                          alt="#"
                        />
                      }
                      iconPosition="start"
                    />
                    <CreateGroupModal
                      showNextModal={showNextModal}
                      handleClose={handleClose}
                      setShowNextModal={setShowNextModal}
                      show={show}
                    />
                  </TabList>
                </TabContext>
              </Box>
            </div>
          </div>
          {/* main page Header Text */}
          <div className="mt-[25px] gap-[40px] sm:gap-0 p-[6px] flex flex-col sm:flex-row items-center justify-between">
            {value == "absent" ? (
              <>
                <div className="p-[16px]">
                  <h2 className="font-bold text-[25px] text-[#616F77]">
                    Absent Policy 
                  </h2>
                  <p className="text-[18px] text-[#9F9EAB]">
                    Manage absent policies from one place
                  </p>
                </div>
                <div className="flex flex-col gap-[15px]">
                  <div className="flex gap-[10px] pe-4">
                    <button
                      className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer"
                      onClick={() => {
                        setOpenModalForAllBtn(true);
                        setActiveModalInBtnTxtComp("AttendanceCreateBtn");
                      }}
                    >
                      <FontAwesomeIcon icon={faPlus} />
                      Create
                    </button>
                  </div>
                </div>
                {activeModalInBtnTxtComp === 'AttendanceCreateBtn' &&  <AbsentPolicyEditModal  show={openModalForAllBtn}
                onHide={() => setOpenModalForAllBtn(false)}
                value={value}/>}
              </>
            ) : value == "missing" ? (
              <>
                <BtnTextBSComponentForAssetsPage
                  hdng="Missing Policy"
                  value = {value}
                  para="Manage missing policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
              </>
            ) :  value == "late arrival" ? <>
             <BtnTextBSComponentForAssetsPage
                  hdng="Late Arrival Policy"
                  para="Manage late arrival policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
            </>:value == "early left" ?
            <>
            <BtnTextBSComponentForAssetsPage
                  hdng="Early Left Policy"
                  para="Manage early left policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
            </>
            :value == "short duration" ?
             <BtnTextBSComponentForAssetsPage
                  hdng="Short Duration Policy"
                  para="Manage short duration policy from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
            :value == "relaxation" ?
             <BtnTextBSComponentForAssetsPage
                  hdng="Relaxation Policy"
                  para="Manage relaxation policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
            :value == "leave" ?
            <BtnTextBSComponentForAssetsPage
                  hdng="Leave Policy"
                  para="Manage leave policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />
                :value == "overtime" ?
                 <BtnTextBSComponentForAssetsPage
                  hdng="Overtime Policy"
                  para="Manage overtime policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />:value == "cpl" ?
                <BtnTextBSComponentForAssetsPage
                  hdng="CPL Policy"
                  para="Manage compensated leave policies from one place"
                  openModalForAllBtn={openModalForAllBtn}
                  setOpenModalForAllBtn={setOpenModalForAllBtn}
                />:
            (
              <></>
            )}
          </div>
          {/* cards section */}
          <TabContext value={value}>
            <TabPanel value="absent">
              <TableTopNav
            noOfData={1}
            setNoOfRecordsforPage={setNoOfRecordsforPage}
            setOpen={setOpen}
            setCurrentPage={setCurrentPage}
          />
          <FilterModal open={open} setOpen={setOpen} />
          <DataTableForAbsentPolicy />
            </TabPanel>
            <TabPanel value="missing">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
             <TabPanel value="late arrival">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
              <TabPanel value="early left">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
                <TabPanel value="short duration">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
             <TabPanel value="relaxation">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
              <TabPanel value="leave">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
            <TabPanel value="overtime">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
            <TabPanel value="cpl">
            <TableTopNav
                noOfData={1}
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
              <FilterModal open={open} setOpen={setOpen} /> 
            </TabPanel>
          </TabContext>

        </main>
      </div>
    </>
  );
}

export default PolicyPlanner;
