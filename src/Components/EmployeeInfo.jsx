import { useState } from "react";
import { Select } from "./Select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
function EmployeeInfo() {
 const religions = [
  "Islam",
  "Christianity",
  "Hinduism",
  "Buddhism",
  "Sikhism",
  "Judaism",
  "Jainism",
  "Baháʼí Faith",
  "Zoroastrianism",
  "Taoism",
  "Confucianism",
  "Shinto",
  "Indigenous / Traditional Religions",
  "Other",
  "Prefer not to say"
];
const nationalities = [
  "Afghan",
  "Albanian",
  "Algerian",
  "American",
  "Argentinian",
  "Australian",
  "Austrian",
  "Bangladeshi",
  "Belgian",
  "Brazilian",
  "British",
  "Canadian",
  "Chinese",
  "Colombian",
  "Danish",
  "Dutch",
  "Egyptian",
  "Emirati",
  "Filipino",
  "French",
  "German",
  "Greek",
  "Indian",
  "Indonesian",
  "Iranian",
  "Iraqi",
  "Irish",
  "Italian",
  "Japanese",
  "Jordanian",
  "Kenyan",
  "Korean",
  "Kuwaiti",
  "Lebanese",
  "Malaysian",
  "Mexican",
  "Nepalese",
  "New Zealander",
  "Nigerian",
  "Norwegian",
  "Omani",
  "Pakistani",
  "Palestinian",
  "Polish",
  "Portuguese",
  "Qatari",
  "Russian",
  "Saudi Arabian",
  "Singaporean",
  "South African",
  "Spanish",
  "Sri Lankan",
  "Swedish",
  "Swiss",
  "Syrian",
  "Thai",
  "Turkish",
  "Ukrainian",
  "Vietnamese",
  "Other",
  "Prefer not to say"
];
const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
  "Unknown",
  "Prefer not to say"
];
  return (
    <div>
      <h6 className="font-bold">Personal Information</h6>
      {/* div for holding all the input fieldds */}
      <div>
        {/* 1 */}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Profile Pic
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-[100%] sm:w-[90%] border-gray-200 focus:border-gray-300 focus:outline-none"
              />
              <button
                className="bg-white w-[100px] rounded-lg cursor-not-allowed"
                disabled
              >
                Actions
              </button>
            </div>
            <p className="text-[12px] mt-1 text-[#9BA7AE]">
              Maximum allowed file size is 2MB
            </p>
          </div>
        </div>
        {/* 2 */}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Salutation
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Salutation' arr={['Mr','Mrs','Miss','Ms','Dr']} />
              </div>
            </div>
          </div>
        </div>
        {/* 3*/}
        <div className="p-[15px] bg-[#F9F9F9] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            First Name <span className="text-red-800">*</span>
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/* 4*/}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Middle Name
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/*5*/}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Last Name
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/*6*/}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Father's/Husband's Name
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/* 7*/}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Mother's Name
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="text"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/* 8 */}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Gender
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
            <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Gender' arr={['Male','Female','Other']} />
              </div>
            </div>
          </div>
        </div>
        {/* 9 */}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="dateOfBirth" className="text-[15px]">
            D.O.B <span className="text-red-800">*</span>
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <input
                type="date"
                className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                placeholder="Laiba"
              />
            </div>
          </div>
        </div>
        {/* 11 */}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Marital Status
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
             <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Marital Status' arr={['Widowed','Married','Single','Separated','Divorced']} />
              </div>
            </div>
          </div>
        </div>
        {/* 12 */}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Religions
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
               <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Religion' arr={religions} />
              </div>
            </div>
          </div>
        </div>
        {/* 13 */}
        <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Nationality
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
              <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Nationality' arr={nationalities} />
              </div>
            </div>
          </div>
        </div>
        {/* 13 */}
        <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
          <label htmlFor="profilePic" className="text-[15px]">
            Blood Group
          </label>
          <div className="w-[60%]">
            <div className="flex gap-0">
             <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                <Select mainContext='Blood Group' arr={bloodGroups} />
              </div>
            </div>
          </div>
        </div>
        <h6 className="font-bold mt-[10px]">Quick Contacts</h6>
        <div>
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              Mobile Number
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="phone"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 2 */}
          <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              Landline No.
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="phone"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 3*/}
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              Email
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="email"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                  placeholder="xyz..@gmail.com"
                />
              </div>
            </div>
          </div>
        </div>
        <h6 className="font-bold mt-[10px]">CNIC</h6>
        <div>
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              CNIC No. <span className="text-red-800">*</span>{" "}
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="text"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 2 */}
          <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              CNIC Attatchment
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="file"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 3*/}
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              CNIC Issuance Date
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="date"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 4*/}
          <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              CNIC Expiry Date
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="date"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
        <h6 className="font-bold mt-[10px]">Passport</h6>
        <div>
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="pasportNmber" className="text-[15px]">
              Passport No.
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="text"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 2 */}
          <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              Passport Attatchment
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="file"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 3*/}
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="profilePic" className="text-[15px]">
              Passport Issuance Date
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="date"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
        <h6 className="font-bold mt-[10px]">Driving License</h6>
        <div>
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="licenseNmber" className="text-[15px]">
              Driving License No.
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="text"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 2 */}
          <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="pasportAttatchment" className="text-[15px]">
              Driving License Attatchment
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="file"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
          {/* 3*/}
          <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
            <label htmlFor="licenseExpireDate" className="text-[15px]">
              Driving License Expiry Date
            </label>
            <div className="w-[60%]">
              <div className="flex gap-0">
                <input
                  type="date"
                  className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default EmployeeInfo;
