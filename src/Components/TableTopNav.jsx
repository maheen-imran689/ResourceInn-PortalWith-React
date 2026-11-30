import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faFilter , faRotate ,faSearch} from "@fortawesome/free-solid-svg-icons";
import Employees from "../Pages/Employees";

let TableTopNav = (prop) =>{
    return(
        <>
        <div className="bg-[#F5F5F5] flex items-center relative justify-between p-[13px] h-[50px] w-full mt-[15px] rounded-tl-lg rounded-tr-lg">
              <div className="flex gap-[10px] text-[13px]">
                
              <p className="bg-sky-100 cursor-pointer rounded-lg text-center h-[25px] w-[34px] text-[#006C9C]" onClick={() =>{
                prop.setCurrentPage(1);
                prop.setNoOfRecordsforPage(6)
              }}>{prop.noOfData}</p>
              <p className="cursor-pointer text-[13px]" onClick={() =>{
                prop.setCurrentPage(1);
                prop.setNoOfRecordsforPage(prop.data.length)
              }}>All</p>
              </div>
              <div className="border-b border-b-2 w-[6%] border-[#7635DC] bottom-0 absolute"></div>
              <div className="flex gap-[15px] items-center">
                <FontAwesomeIcon icon={faRotate} size="xs" />
                <select name="sortingFeature" id="sortingFeature" className="border h-[25px] border-1 border-gray-400" onChange={(e) =>prop.setNoOfRecordsforPage(e.target.value)}>
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="40">40</option>
                  <option value="80">80</option>
                  <option value="100">100</option>
                </select>
                <FontAwesomeIcon icon={faFilter} size="xs" onClick={() => prop.setOpen(true)} />
              </div>
            </div>
        </>
    )
}
export default TableTopNav;