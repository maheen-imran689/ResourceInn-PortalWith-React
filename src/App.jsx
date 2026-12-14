import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import NavBar from "./Components/Nav.jsx";
import mainLogo from "./assets/Images/mainLogo.png"
import DashBoard from "./Components/DashBoard.jsx";
import Profile from "./Pages/Profile.jsx";
import Employees from "./Pages/Employees.jsx";
import Organization from "./Pages/Organization.jsx";
import Asset from './Pages/Asset.jsx';
import SalaryRevisions from "./Pages/SalaryRevisions.jsx";
import LeaveEncashment from "./Pages/LeaveEncashment.jsx";
import PolicyDocuments from "./Pages/PolicyDocuments.jsx";
import PolicyPlanner from "./Pages/PolicyPlanner.jsx";
import {ViewEmployementModal} from './Components/Modal.jsx'
import AttendancePolicy from './Pages/AttendancePolicy.jsx'
function App() {
  return (
    <>
   {/* <DashBoard/> */}
   {/* <Profile/> */}
   {/* <Employees/> */}
   {/* <Organization/> */}
   {/* <Asset/> */}
   {/* <SalaryRevisions/> */}
   {/* <LeaveEncashment/> */}
   {/* <PolicyDocuments/> */}
   {/* <PolicyPlanner/> */}
   {/* <ViewEmployementModal/> */}
   <AttendancePolicy/>
    </>
  );
}

export default App;
