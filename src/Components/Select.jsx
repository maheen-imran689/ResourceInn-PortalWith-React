import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch,faChevronDown,faSyncAlt,faChevronUp, faCalculator } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
export function Select(props) {
let [searchValue,setSearchValue] = useState('');
  let [selectState, setSelectState] = useState(false);
  const filteredArr = props.arr.filter((item) => {
    return item.toLowerCase().includes(searchValue.trim().toLowerCase());
  }); 
  return (
    <>
    <p>{searchValue}</p>
    <FontAwesomeIcon
        icon={faChevronDown}
       onClick={() => {
    if (!props.disable) {
      setSelectState(!selectState);
    }
  }}
        className={`text-[14px] ${props.disable?'cursor-not-allowed opacity-50':'cursor-pointer'}`}
        />
      {selectState && (
        <div className={`absolute top-full mt-1 z-10 border border-gray-200 p-[10px] h-auto w-full bg-white shadow-md`}>

          <div className="relative w-full peer">
          
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              className="w-full pl-3 pr-10 p-1 border rounded-lg outline-none" value={searchValue} onChange={(e) =>setSearchValue(e.target.value)}
            />
          </div>
        <div className="peer-click:hidden h-[150px] overflow-auto">  
           <p className="mt-1 hover:bg-[#798992] hover:text-white">Select {props.mainContext}</p>
          <ul className="mt-2 -translate-x-5">
            {props.arr.map((e) =>{
                return(
                    <>
                    <li className="hover:bg-[#798992] hover:text-white cursor-pointer" onClick={()=>{setSearchValue(e);
                    setSelectState(false);
                    }}>{e}</li>
                    </>
                )
            })}
            </ul>
            </div>
         {searchValue.trim() !== "" && (
            filteredArr.length > 0 ? (
              <p className="bg-[#F9F9F9] p-1 text-green-600">
                Value Found
              </p>
            ) : (
              <p className="bg-[#F9F9F9] p-1 text-red-600">
                Value Not Found
              </p>
            )
          )}
        </div>
      )}
    </>
  );
}

export function Select2(props) {
  const [searchValue, setSearchValue] = useState("");
  const [selectState, setSelectState] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  const filteredArr = props.arr.filter((item) =>
    item.toLowerCase().includes(searchValue.trim().toLowerCase())
  );

  const handleSelect = (value) => {
    setSelectedValue(value);
    setSearchValue("");
    setSelectState(false);

    // Send selected value to parent component, if provided
    props.onChange?.(value);
  };

  return (
    <div className="relative w-full">

      {/* Main Select Box */}
      <div
        onClick={() => {
          if (!props.disable) {
            setSelectState(!selectState);
            setSearchValue("");
          }
        }}
        className={`flex items-center justify-between w-full border border-[#7DB7D5] 
        px-3 py-2 bg-white cursor-pointer
        ${props.disable ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <span className="text-sm text-[#55758E]">
          {selectedValue || `Select ${props.mainContext}`}
        </span>

        <FontAwesomeIcon
          icon={selectState ? faChevronUp : faChevronDown}
          className="text-gray-400 text-xs"
        />
      </div>

      {/* Dropdown Options */}
      {selectState && (
        <div className="absolute top-full left-0 z-50 w-full bg-white border border-[#7DB7D5] p-1 shadow-md">

          {/* Search Input */}
          <div className="relative mb-1">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full border border-gray-300 outline-none px-2 py-1 pr-8 text-sm"
            />

            <FontAwesomeIcon
              icon={faSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs"
            />
          </div>

          {/* Default Select Option */}
          <div
            onClick={() => handleSelect("")}
            className="text-[#7891A5] px-1 py-1 text-xs font-semibold cursor-pointer cursor-pointer hover:bg-[#798992] hover:text-white"
          >
            Select {props.mainContext}
          </div>

          {/* Filtered Options */}
          <ul className="max-h-[150px] overflow-y-auto pl-[10px]">
            {filteredArr.length > 0 ? (
              filteredArr.map((item, index) => (
                <li
                  key={index}
                  onClick={() => handleSelect(item)}
                  className="px-0 py-1 text-sm text-[#55758E] cursor-pointer hover:bg-[#798992] hover:text-white"
                >
                  {item}
                </li>
              ))
            ) : (
              <li className="px-1 py-2 text-xs text-red-500">
                No Value Found
              </li>
            )}
          </ul>

        </div>
      )}
    </div>
  );
}
export function SelectRefresh(props) {
  let [searchValue, setSearchValue] = useState('');
  let [selectState, setSelectState] = useState(false);
  let [selectedEmployee, setSelectedEmployee] = useState(null);
  let [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;
  const filteredArr = props.arr.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchValue.trim().toLowerCase())
    );
  });
  const totalPages = Math.ceil(filteredArr.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentItems = filteredArr.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="relative w-full">
      <div
        onClick={() => {
          if (!props.disable) {
            setSelectState(!selectState);
          }
        }}
        className={`flex justify-between items-center border border-[#A78BFA] rounded-md p-2 cursor-pointer ${
          props.disable ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <span className="text-gray-600 text-sm">
          {selectedEmployee
            ? selectedEmployee.name
            : `Select ${props.mainContext}`}
        </span>

        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-gray-500 text-xs"
        />
      </div>
      {/* Dropdown */}
      {selectState && (
        <div className="absolute top-full mt-1 z-50 border border-[#A78BFA] p-2 w-full bg-white shadow-md">

          {/* Refresh and Search */}
          <div className="flex items-center gap-1">

            <button
              onClick={() => {
                setSearchValue('');
                setCurrentPage(1);
              }}
              className="bg-green-600 flex items-center justify-center text-white rounded-md px-2 py-1"
            >
              <FontAwesomeIcon style={{ width: "10px", height: "14px" }} icon={faSyncAlt} onClick={()=>setSelectedEmployee(null)} />
            </button>
            <div className="relative w-full">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search Employee"
                className="w-full pl-2 pr-8 p-1 border border-gray-300 outline-none text-sm"
                value={searchValue}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
          {/* Items Count */}
          <p className="text-xs text-gray-500 bg-[#F9F9F9] p-2 mt-2">
            Showing {filteredArr.length} of {props.arr.length} Items
          </p>
          {/* Employee List */}
          <div className="h-[205px] overflow-y-auto mt-2">
            {currentItems.length > 0 ? (
              currentItems.map((e) => (
                <div
                  key={e.id}
                  onClick={() => {
                    setSelectedEmployee(e);
                    setSelectState(false);
                    setSearchValue('');
                  }}
                  className="flex items-center gap-2 p-2 mb-1 rounded-full bg-[#F5F5F5] hover:bg-[#EAEAEA] cursor-pointer"
                >
                  {/* Employee Avatar */}
                  <div
                    className="w-8 h-8 min-w-8 rounded-full flex items-center justify-center text-white text-xs border-2 border-white shadow-sm"
                    style={{
                      backgroundColor: e.color || '#27AE60'
                    }}
                  >
                    {e.initials}
                  </div>
                  {/* Employee Information */}
                  <div className="flex flex-col min-w-0">

                    <p className="text-xs text-gray-700">
                      {e.name} <span className="text-[10px]">({e.employeeId})</span>
                    </p>
                    <p className="text-[10px] text-gray-500">
                      {e.designation}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-red-500 text-sm p-3">
                No Employee Found
              </p>
            )}
          </div>
          {/* Pagination */}
          <div className="flex justify-between items-center gap-1 mt-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              className="border rounded px-2 py-1 text-xs disabled:opacity-40"
            >
              First
            </button>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="border rounded px-2 py-1 text-xs disabled:opacity-40"
            >
              Prev
            </button>
            <button className="border border-purple-500 text-purple-700 rounded px-3 py-1 text-xs">
              {currentPage}
            </button>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="border rounded px-2 py-1 text-xs disabled:opacity-40"
            >
              Next
            </button>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(totalPages)}
              className="border rounded px-2 py-1 text-xs disabled:opacity-40"
            >
              Last
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SelectRefresh2(props) {
  let [searchValue, setSearchValue] = useState('');
  let [selectState, setSelectState] = useState(false);
  let [selectedEmployee, setSelectedEmployee] = useState(null);

  // Searching employees
  const filteredArr = props.arr.filter((item) => {
    return item.departments.toLowerCase().includes(searchValue.trim().toLowerCase());
  });

  return (
    <div className="relative w-full">
      <div
        onClick={() => {
          if (!props.disable) {
            setSelectState(!selectState);
          }
        }}
        className={`flex justify-between items-center border border-[#A78BFA] rounded-md p-2 cursor-pointer ${
          props.disable ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <span className="text-gray-600 text-sm">
          {selectedEmployee
            ? selectedEmployee.departments
            : `Select ${props.mainContext}`}
        </span>

        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-gray-500 text-xs"
        />
      </div>

      {/* Dropdown */}
      {selectState && !props.disable && (
        <div className="absolute top-full mt-1 z-50 border border-[#A78BFA] p-2 w-full bg-white shadow-md">

          {/* Refresh and Search */}
          <div className="flex items-center gap-1">

            {/* Refresh Button */}
            <button
              type="button"
              onClick={() => {
                setSearchValue('');
                setSelectedEmployee(null);
              }}
              className="bg-[#D9534F] flex items-center justify-center text-white rounded-md px-2 py-1"
            >
              <FontAwesomeIcon
                style={{ width: '10px', height: '14px' }}
                icon={faSyncAlt}
              />
            </button>

            {/* Search Input */}
            <div className="relative w-full">
              <FontAwesomeIcon
                icon={faSearch}
                style={{ width: '12px', height: '12px' }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search Employee"
                className="w-full pl-2 pr-8 p-1 border border-gray-300 outline-none text-sm"
                value={searchValue}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                }}
              />
            </div>
          </div>

          {/* Items Count */}
          <p className="text-xs text-gray-500 bg-[#F9F9F9] p-2 mt-2">
            Showing {filteredArr.length} of {props.arr.length} Items
          </p>

          {/* Employee List */}
          <div className="h-[205px] w-full overflow-y-scroll mt-2">

            {filteredArr.length > 0 ? (
              filteredArr.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center"
                >

                  {/* Employee Icon */}
                  <div className="h-[20px] flex items-center justify-center w-auto bg-white">
                    <FontAwesomeIcon
                      style={{ height: '13px' }}
                      icon={faCalculator}
                    />
                  </div>

                  {/* Employee Information */}
                  <div
                    onClick={() => {
                      setSelectedEmployee(e);
                      setSelectState(false);
                      setSearchValue('');
                    }}
                    className="flex items-center gap-2 p-2 mb-1 w-full bg-[#F5F5F5] hover:bg-[#798992] group cursor-pointer"
                  >
                    <div className="w-full">
                      <p className="text-xs text-gray-700 group-hover:text-white">
                        {e.departments}
                      </p>
                    </div>
                  </div>

                </div>
              ))
            ) : (
              <p className="text-center text-red-500 text-sm p-3">
                No Employee Found
              </p>
            )}

          </div>
        </div>
      )}
    </div>
  );
}


// export function SelectRefresh(props) {
// let [searchValue,setSearchValue] = useState('');
//   let [selectState, setSelectState] = useState(false);
//   const filteredArr = props.arr.filter((item) => {
//     return item.toLowerCase().includes(searchValue.trim().toLowerCase());
//   }); 
  
//   return (
//     <>
//     <p>{searchValue}</p>
//     <FontAwesomeIcon
//         icon={faChevronDown}
//        onClick={() => {
//     if (!props.disable) {
//       setSelectState(!selectState);
//     }
//   }}
//         className={`text-[14px] ${props.disable?'cursor-not-allowed opacity-50':'cursor-pointer'}`}
//         />
//       {selectState && (
//         <div className={`absolute top-full mt-1 z-10 border border-gray-200 p-[10px] h-auto w-full bg-white shadow-md`}>

//           <div className="relative w-full peer">
          
//             <FontAwesomeIcon
//               icon={faSearch}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
//             />
//             <input
//               type="text"
//               className="w-full pl-3 pr-10 p-1 border rounded-lg outline-none" value={searchValue} onChange={(e) =>setSearchValue(e.target.value)}
//             />
//           </div>
//         <div className="peer-click:hidden h-[150px] overflow-auto">  
//            <p className="mt-1 hover:bg-[#798992] hover:text-white">Select {props.mainContext}</p>
//           <ul className="mt-2 -translate-x-5">
//             {props.arr.map((e) =>{
//                 return(
//                     <>
//                     <li className="hover:bg-[#798992] hover:text-white cursor-pointer" onClick={()=>{setSearchValue(e);
//                     setSelectState(false);
//                     }}>{e}</li>
//                     </>
//                 )
//             })}
//             </ul>
//             </div>
//          {searchValue.trim() !== "" && (
//             filteredArr.length > 0 ? (
//               <p className="bg-[#F9F9F9] p-1 text-green-600">
//                 Value Found
//               </p>
//             ) : (
//               <p className="bg-[#F9F9F9] p-1 text-red-600">
//                 Value Not Found
//               </p>
//             )
//           )}
//         </div>
//       )}
//     </>
//   );
// }