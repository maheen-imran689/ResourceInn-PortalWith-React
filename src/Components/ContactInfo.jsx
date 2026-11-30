import { tableFeatures, useTable } from "@tanstack/react-table";
// import  { ColumnDef } from '@tanstack/react-table'
import {CustomModal} from "./Modal.jsx";
import Select, { components } from "react-select";
import { useState } from "react";
import { faLaptopHouse } from "@fortawesome/free-solid-svg-icons";
let InputFieldAddOnForSelect = (props) => {
  const searchText = props.selectProps.searchText;
  const setSearchText = props.selectProps.setSearchText;
  return (
    <components.MenuList {...props}>
      <div
        className="p-[19px]"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="text"
          placeholder="Search Here ..."
          className="w-full border border-1 border-red-900"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      {props.children}
    </components.MenuList>
  );
};
function ContactInfo() {
  const [empAdressCreateModel, setempAdressCreateModel] = useState(false);
  const [empCntctCreateModel, setEmpCntctCreateModel] = useState(false);
  const [searchText, setSearchText] = useState("");
  let features = tableFeatures({});
  let data = [
    { frstName: "ayesha", lastName: "Zubair", age: "83" },
    { frstName: "sobia", lastName: "Shoaib", age: "23" },
  ];
  let columns = [
    {
      accessorKey: "frstName",
      header: "first Name",
    },
    {
      accessorKey: "lastName",
      header: "Last Name",
    },
    {
      accessorKey: "age",
      header: "Age",
    },
  ];
  let table = useTable({
    key: "personsTable",
    features,
    columns,
    data,
  });
  let options = [
    { value: "Select Address Type", label: "Select Address Type" },
    { value: "Permanent", label: "Permanent" },
    { value: "Present", label: "Present" },
  ];
  return (
    <div className="h-[100vh]">
      <div className="flex justify-between mt-[20px]">
        <h6 className="font-bold">Addresses</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085]">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5]" onClick={() => setOpenModel(true)}>
            Create
          </button>
        </div>
      </div>
      <div>
        <div className="mt-[10px]">
          <div className="bg-[#EAF6EA] border-l border-l-2 border-[#73B85C] flex justify-center items-center p-[14px]">
            <p className="text-[#73B85C]">No Record Found !</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between mt-[50px]">
        <h6 className="font-bold">Contacts</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085]">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5]" onClick={() =>setEmpCntctCreateModel(true)}>
            Create
          </button>
        </div>
      </div>
      <div>
        <div className="mt-[10px]">
          <div className="bg-[#EAF6EA] border-l border-l-2 border-[#73B85C] flex justify-center items-center p-[14px]">
            <p className="text-[#73B85C]">No Record Found !</p>
          </div>
        </div>
      </div>

      {/* <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="border border-gray-300 p-3 text-left"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getAllCells().map((cell) => (
                  <td key={cell.id} className="border border-gray-300 p-3">
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table> */}
      {empAdressCreateModel && 
        <CustomModal headerName="Employee Address Create" width="900px">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor="adressType">
                Address Type <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
            {/* 2 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="adress">
                Address <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <textarea
                  name="adress"
                  id="adress"
                  className="border-1 border border-gray-100 w-full"
                  rows={4}
                  placeholder="Address..."
                ></textarea>
              </div>
            </div>
          </div>
          <h6 className="font-bold">Location</h6>
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="Company">
                Company <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
            {/* 2 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="State">
                State <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
            {/* 3 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="City">
                City <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
          </div>
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[15px]">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92]">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F]" onClick={() => setempAdressCreateModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal>
      }

      {empCntctCreateModel && <CustomModal headerName="Employee Contact Create" width="1000px">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor="contactType">
                Contact Type <span className="text-red-800">*</span>{" "}
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
            {/* 2 */}
            <div className="p-[10px] flex justify-between mt-[15px]">
              <label htmlFor="name">
                Name <span className="text-red-800">*</span>{" "}
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="text" className="border-1 border border-gray-100 w-full p-[5px]" placeholder="Name"/>
              </div>
            </div>
          </div>
          {/* <div> */}
            {/* 3 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="relationship">
                Relationship <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <Select
                  options={options}
                  placeholder="Select Address Type"
                  isSearchable={true}
                  components={{ MenuList: InputFieldAddOnForSelect }}
                />
              </div>
            </div>
            {/* 4 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="State">
                LandLine No. <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="text"  className="border-1 border border-gray-100 w-full p-[5px]" placeholder="Landline No."/>
              </div>
            </div>
            {/* 5 */}
            <div className="bg-[#F9F9F9] p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="mobilenmbr">
                Mobile No. <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="text"  className="border-1 border border-gray-100 w-full p-[5px]" placeholder="Mobile No."/>
              </div>
            </div>
            {/* 6 */}
            <div className="p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="email">
               Email <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="email"  className="border-1 p-[5px] border border-gray-100 w-full" placeholder="email"/>
              </div>
            </div>
            {/* 7 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="address">
               Address <span className="text-red-800">*</span>
              </label>
              <div className="w-[450px]">
                <textarea name="address" id="address" placeholder="Address .. .."  className="border-1 border border-gray-100 w-full p-[5px]"></textarea>
              </div>
            </div>
          {/* </div> */}
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[15px]">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92]">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F]" onClick={() => setEmpCntctCreateModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal> }
      {/* <button >Click Me</button> */}
      {/* <table>
                              {
                                table.getRowModel().rows.map((row) =>{
                                    return(
                                        <>
                                        
                                        </>
                                    )
                                }) */}
      {/* }
                              </table> */}
      {/* 1 */}
      {/* <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="Email/UserName" className="text-[15px]">
            Email/UserName <span className="text-red-800">*</span>
          </label>
          <div className="w-[48%]">
            <input
              type="checkbox"
              className="border border-1 p-[4px] w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none cursor-not-allowed"
              placeholder="Email/UserName"
            />
          </div>
        </div> */}
      {/* 2 */}
      {/* <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="timeZone" className="text-[15px]">
            Time Zone <span className="text-red-800">*</span>
          </label>
          <div>
            <div className="flex gap-0"> */}
      {/* <input type="text" className="border border-1 p-[4px] w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none"/> */}
      {/* <input
                type="text"
                className="border border-1 p-[4px] w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none cursor-not-allowed"
                placeholder="General-PR-00001"
              />
            </div>
          </div>
        </div> */}

      {/* 3 */}
      {/* <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="type" className="text-[15px]">
            Role <span className="text-red-800">*</span>
          </label>
          <div>
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none cursor-not-allowed"
                placeholder="Monthly"
                disabled
              />
            </div>
          </div>
        </div> */}
      {/* <div className="flex justify-end mt-[10px]">
          <button className="text-white p-[5px] h-auto rounded-lg w-[80px] bg-[#95D195]">
            Save
          </button>
        </div> */}

      {/* <h6 className="font-bold border-b border-b-1 ">
          Manage MultiFactor Authentication
        </h6>
        <div className="flex gap-[10px] flex-col sm:flex-row">
          <div className="flex flex-col gap-[20px]">
            <div className="border-2 h-[120px] border-gray-100 mt-[12px] w-[250px] group flex items-center justify-center hover:bg-gray-300">
              <button className="absolute hidden text-white text-[10px] border-1 border-white w-[80px] group-hover:block rounded-lg hover:outline-1 hover:outline-black p-[5px] bg-[#773CD3]">
                Enable
              </button> */}
      {/* <img src={googleAuthenticator} alt="#" className='h-[80px] w-[80px]'/> */}
      {/* </div>
            <p className="text-gray-500 text-center">Google Authenticator</p>
          </div>

          <div className="flex gap-[10px]">
            <div className="flex flex-col gap-[20px]">
              <div className="border-2 h-[120px] border-gray-100 mt-[12px] w-[250px] group flex items-center justify-center hover:bg-gray-300">
                <button className="absolute hidden text-white text-[10px] border-1 border-white w-[80px] group-hover:block rounded-lg hover:outline-1 hover:outline-black p-[5px] bg-[#773CD3]">
                  Enable
                </button> */}
      {/* <img src={emailAuthentication} alt="#" className='h-[80px] w-[80px]'/> */}
      {/* </div>
              <p className="text-gray-500 text-center">Email Authentication</p>
            </div>
          </div> */}
      {/* </div> */}
      {/* </div> */}
    </div>
  );
}
export default ContactInfo;
