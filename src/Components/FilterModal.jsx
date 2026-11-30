import { Row, Col, Pagination, Drawer, Space, Button } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotate,
  faCheck,faSearch} from "@fortawesome/free-solid-svg-icons";
let FilterModal = (props) =>{
      const onClose = () => {
    props.setOpen(false);
  };

    return(
        <>
        <Drawer
                title="Filters"
                placement="right"
                size={500}
                onClose={onClose}
                open={props.open}
                extra={
                  <Space>
                    <Button
                      onClick={onClose}
                      className="border border-1 border-white bg-[transparent]"
                    >
                
                      <FontAwesomeIcon icon={faCheck} /> Save Preset
                    </Button>
                  </Space>
                }
              >
                <div className="flex flex-col gap-[10px]">
                  {/* 1 */}
                  <label htmlFor="group" className="text-gray-500">
                    Group
                  </label>
                  <input
                    type="text"
                    placeholder="No Results Match"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 2 */}
                  <label htmlFor="loaction" className="text-gray-500">
                    Loaction
                  </label>
                  <input
                    type="text"
                    placeholder="Select Some Options"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 3 */}
                  <label htmlFor="branch" className="text-gray-500">
                    Branch
                  </label>
                  <input
                    type="text"
                    placeholder="Select Some Options"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 4 */}
                  <label htmlFor="department" className="text-gray-500">
                    Department
                  </label>
                  <input
                    type="text"
                    placeholder="Select Departments"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 5 */}
                  <label htmlFor="employees" className="text-gray-500">
                    Employees
                  </label>
                  <input
                    type="text"
                    placeholder="Select Employees"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 6 */}
                  <label htmlFor="employmentStatus" className="text-gray-500">
                    Employment Status
                  </label>
                  <input
                    type="text"
                    placeholder="Active"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 7 */}
                  <label htmlFor="employeeGrade" className="text-gray-500">
                    Employee Grade
                  </label>
                  <input
                    type="text"
                    placeholder="Select Some Options"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 8 */}
                  <label htmlFor="designation" className="text-gray-500">
                    Designation
                  </label>
                  <input
                    type="text"
                    placeholder="Select Designation"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 9 */}
                  <label htmlFor="religions" className="text-gray-500">
                    Religions
                  </label>
                  <input
                    type="text"
                    placeholder="Select Religions"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 10 */}
                  <label htmlFor="lineManager" className="text-gray-500">
                    Is Line Manager
                  </label>
                  <input
                    type="text"
                    placeholder="Select an Option"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 11 */}
                  <label htmlFor="hod" className="text-gray-500">
                    Is HOD
                  </label>
                  <input
                    type="text"
                    placeholder="Select an Option"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 12 */}
                  <label htmlFor="finalAuthority" className="text-gray-500">
                    Is Final Authority
                  </label>
                  <input
                    type="text"
                    placeholder="Select an Option"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 13 */}
                  <label htmlFor="probationStatus" className="text-gray-500">
                    Select Probation Status
                  </label>
                  <input
                    type="text"
                    placeholder="Select Gender"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 14 */}
                  <label htmlFor="cnic" className="text-gray-500">
                    CNIC No.
                  </label>
                  <input
                    type="text"
                    placeholder="xxxxxxxxxxxxx"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 15 */}
                  <label htmlFor="profileCompletion" className="text-gray-500">
                    Profile Completion
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      placeholder="From"
                      className="border border-1 border-gray-300 w-full p-[5px]"
                    />
                    <div className="bg-[#EEEEEE] w-[100px] text-center">-</div>
                    <input
                      type="number"
                      placeholder="To"
                      className="border border-1 border-gray-300 w-full p-[5px]"
                    />
                  </div>
                  {/* 16 */}
                  <label htmlFor="jobTitle" className="text-gray-500">
                    Job Title
                  </label>
                  <input
                    type="text"
                    placeholder="Select Job Title"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 17 */}
                  <label htmlFor="lineManager" className="text-gray-500">
                    Line Manager
                  </label>
                  <input
                    type="text"
                    placeholder="Select Line Manager"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 18 */}
                  <label htmlFor="finalAuthority" className="text-gray-500">
                    Final Authority
                  </label>
                  <input
                    type="text"
                    placeholder="Select Final Authority"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 19 */}
                  <label htmlFor="employeeType" className="text-gray-500">
                    Employee Type
                  </label>
                  <input
                    type="text"
                    placeholder="Select Employee Type"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 20 */}
                  <label htmlFor="employmentType" className="text-gray-500">
                    Employment Type
                  </label>
                  <input
                    type="text"
                    placeholder="Select Employment Type"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 21 */}
                  <label htmlFor="ageGroup" className="text-gray-500">
                    Age Group
                  </label>
                  <input
                    type="text"
                    placeholder="Select Age Group"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 22 */}
                  <label htmlFor="lengthOfService" className="text-gray-500">
                    Length Of Service
                  </label>
                  <input
                    type="text"
                    placeholder="Select Length Of Service"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 23 */}
                  <label htmlFor="attendanceExempt" className="text-gray-500">
                    Attendance Exempt
                  </label>
                  <input
                    type="text"
                    placeholder="Is Attendance Exempt"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 24 */}
                  <label htmlFor="from" className="text-gray-500">
                    From
                  </label>
                  <input
                    type="date"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  {/* 25 */}
                  <label htmlFor="to" className="text-gray-500">
                    To
                  </label>
                  <input
                    type="date"
                    className="border border-1 border-gray-300 w-full p-[5px]"
                  />
                  <div className="flex gap-[20px] justify-between mt-[15px]">
                    <Button className="w-[50%]">
                      {" "}
                      <FontAwesomeIcon icon={faSearch} /> Search
                    </Button>
                    <Button className="w-[50%]">
                      <FontAwesomeIcon icon={faRotate} /> Reset
                    </Button>
                  </div>
                </div>
              </Drawer>
        </>
    )
}
export default FilterModal;