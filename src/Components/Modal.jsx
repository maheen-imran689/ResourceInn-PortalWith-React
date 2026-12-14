import demoImage from "../assets/Images/demoImage.jpg";
import {
  faArrowRight,
  faSearch,
  faGrip,
  faList,
  faPlayCircle,
  faPlus,
  faFileLines,
  faDownload,
  faPaperclip,
  faCaretDown,
  faXmark,
  faArrowLeft,
  faCheck,
  faPerson,
  faStar,
  faCalculator,
  faSyncAlt,
  faBriefcase,
  faCircleXmark,
  faAnglesRight,
  faAngleRight,
  faAnglesLeft,
  faAngleLeft,
  faEye,
  faPen,
  faTrash

} from "@fortawesome/free-solid-svg-icons";
import { employees } from "./TableForEmployees";
import Table from "react-bootstrap/Table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import '../App.css'
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import PersonImage from "../assets/Images/PersonImage.webp";
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import { SelectRefresh, Select, SelectRefresh2, Select2 } from "./Select";
import "leaflet/dist/leaflet.css";
import "leaflet-geosearch/dist/geosearch.css";

export function CustomModal(props) {
  return (
    <>
      {props.demo ? (
        <div className="flex items-center justify-center fixed z-[1000] inset-0 bg-black/50 p-3">
          <div className="w-full sm:w-[90%] md:w-[80%] lg:h-[700px] lg:w-[1500px] max-w-full h-auto sm:h-[500px] min-h-[200px] overflow-y-hidden overflow-x-hidden bg-white p-[15px] shadow-lg rounded-xl relative">
            <div className="bg-gradient-to-r from-[#6975DD] to-[#7355B1] h-[140px] flex justify-between items-start rounded-[10px] p-[10px]">
              <div className="flex flex-col items-start justify-start">
                <h4 className="text-white p-[5px] font-bold">
                  {props.headerName}
                </h4>
                <p className="text-white">
                  Access complete and accurate employee records in seconds
                  without digging through files or spreadsheets.
                </p>
              </div>
              <div
                className="h-[50px] bg-[#8E6FB7] flex justify-center items-center w-[50px] rounded-[50%] cursor-pointer"
                onClick={() => props.setShowDemoModal(false)}
              >
                <FontAwesomeIcon icon={faXmark} />
              </div>
            </div>

            <img className="h-[500px]" src={demoImage} alt="#" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center fixed z-[1000] inset-0 bg-black/50 p-3">
          <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[900px] max-w-full h-auto sm:h-[500px] min-h-[200px] overflow-y-none overflow-x-hidden bg-white p-[12px] shadow-lg rounded-xl relative">
            <h4 className="border-b pb-[5px] font-bold">{props.headerName}</h4>

            {props.children}
          </div>
        </div>
      )}
    </>
  );
}
export function CreateGroupModal(props) {
  const [type, setType] = useState("organization");
  const [mode, setMode] = useState("include");
  const [fieldValues, setFieldValues] = useState({});
  const [selectedField, setSelectedField] = useState([]);
  const toggleField = (field) => {
    setSelectedField((prev) =>
      prev.includes(field)
        ? prev.filter((item) => item !== field)
        : [...prev, field],
    );
  };
  const fields = [
    "Departments",
    "Locations",
    "Designations",
    "Grades",
    "Religion",
    "Job Titles",
    "Nationalities",
    "Areas",
    "Branches",
    "Joining Date Range",
    "Joining Month",
  ];
  let [addBtn, setAddBtn] = useState(false);
  return (
    <>
      <Modal
        size="xl"
        show={props.show}
        onHide={props.handleClose}
        backdrop="static"
        keyboard={false}
        dialogClassName="rounded-lg"
        contentClassName="rounded-xl overflow-hidden"
      >
        <Modal.Header className="bg-white">
          <Modal.Title className="text-lg font-bold text-[22px]">
            <span className="fw-bold">Group</span>{" "}
            <span className="font-thin">Create</span>
          </Modal.Title>
        </Modal.Header>
        {props.showNextModal ? (
          <>
            <Modal.Body className="p-4">
              <div className="border-t flex gap-[20px] justify-center relative border-t-2 border-black">
                <div className="h-[30px] text-white w-[30px] rounded-full border border-2 border-black flex justify-center items-center bg-[#460BA5] absolute top-[-10px]">
                  1
                </div>
                <div
                  className={`h-[30px] w-[30px] rounded-full border border-2 border-black flex bg-[#460BA5] justify-center ml-[100px] text-white items-center absolute top-[-10px]`}
                >
                  2
                </div>
              </div>
              <div className="items-center h-[70px] flex p-[10px] justify-between mt-[10px]">
                <h6 className="font-bold">
                  <FontAwesomeIcon icon={faPerson} /> Criteria
                </h6>
                <button
                  className="bg-[#460BA5] text-white rounded-lg p-[10px] text-[14px] w-auto"
                  onClick={() => setAddBtn(!addBtn)}
                >
                  <FontAwesomeIcon icon={faPlus} /> Add
                </button>
              </div>
              {/* add btn details */}
              {addBtn ? (
                <div className="border border-gray-300 rounded-md mt-[3px] overflow-hidden">
                  <div className="relative flex items-center justify-end h-[40px] px-[15px] border-b border-gray-300">
                    <h5 className="absolute left-1/2 -translate-x-1/2 text-[14px] font-semibold text-gray-600">
                      Criteria (A)
                    </h5>

                    <button className="flex items-center justify-center w-[21px] h-[21px] rounded-full border-[3px] border-red-500 text-red-500">
                      <FontAwesomeIcon icon={faXmark} className="text-[12px]" />
                    </button>
                  </div>

                  {/* Type and Include/Exclude */}
                  <div className="flex flex-wrap justify-between items-center min-h-[46px] px-[15px] py-[8px] bg-gray-50 border-b border-gray-300 gap-3">
                    {/* Type */}
                    <div className="flex items-center gap-[12px]">
                      <span className="text-[12px] text-gray-500 w-[35px]">
                        Type
                      </span>

                      <div className="flex items-center gap-[10px] ml-[215px] max-sm:ml-0">
                        <span className="text-[12px] font-semibold text-gray-600">
                          Organization
                        </span>

                        <button
                          onClick={() =>
                            setType(
                              type === "organization"
                                ? "employees"
                                : "organization",
                            )
                          }
                          className={`relative w-[42px] h-[23px] rounded-full border border-purple-500 transition-colors ${
                            type === "employees" ? "bg-purple-500" : "bg-white"
                          }`}
                        >
                          <span
                            className={`absolute top-[2px] w-[17px] h-[17px] rounded-full bg-white border border-gray-300 shadow-sm transition-all ${
                              type === "employees"
                                ? "left-[22px]"
                                : "left-[2px]"
                            }`}
                          />
                        </button>

                        <span className="text-[12px] text-gray-600">
                          Employees
                        </span>
                      </div>
                    </div>

                    {/* Include / Exclude */}
                    <div className="flex items-center gap-[12px]">
                      <span className="text-[12px] font-semibold text-gray-600">
                        Include
                      </span>

                      <button
                        onClick={() =>
                          setMode(mode === "include" ? "exclude" : "include")
                        }
                        className={`relative w-[42px] h-[23px] rounded-full border border-purple-500 transition-colors ${
                          mode === "exclude" ? "bg-purple-500" : "bg-white"
                        }`}
                      >
                        <span
                          className={`absolute top-[2px] w-[17px] h-[17px] rounded-full bg-white border border-gray-300 shadow-sm transition-all ${
                            mode === "exclude" ? "left-[22px]" : "left-[2px]"
                          }`}
                        />
                      </button>

                      <span className="text-[12px] text-gray-500">Exclude</span>
                    </div>
                  </div>

                  {/* Add Fields */}
                  <div className="flex flex-col items-center min-h-[76px] px-[15px] py-[12px] gap-[20px] max-sm:flex-col max-sm:items-start">
                    <span className="text-[12px] text-gray-500 shrink-0">
                      Add Fields
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {fields.map((field) => (
                        <button
                          key={field}
                          type="button"
                          onClick={() => toggleField(field)}
                          className={`rounded-full border px-3 py-1 text-xs
        ${
          selectedField.includes(field)
            ? "bg-purple-600 text-white"
            : "border-purple-500 text-purple-600"
        }`}
                        >
                          {field} +
                        </button>
                      ))}
                    </div>

                    {/* Display selected input rows */}

                    <div className="mt-4 w-[100%]">
                      {selectedField.map((field) => (
                        // {field == 'Joining Month'?:

                        // }
                        <div
                          key={field}
                          className="flex items-center gap-3 border-b p-3"
                        >
                          <label className="w-[25%] text-sm">{field}</label>

                          <input
                            type="text"
                            value={fieldValues[field] || ""}
                            onChange={(e) =>
                              setFieldValues((prev) => ({
                                ...prev,
                                [field]: e.target.value,
                              }))
                            }
                            className="h-9 flex-1 rounded border border-gray-300 px-3"
                          />

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedField((prev) =>
                                prev.filter((item) => item !== field),
                              );

                              setFieldValues((prev) => {
                                const updated = { ...prev };
                                delete updated[field];
                                return updated;
                              });
                            }}
                            className="text-red-500"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border-t border-t-1 border-gray-200">
                  <div className="bg-[#EAF6EA] border-l border-l-2 border-[#5CB85C] flex justify-center items-center h-[60px] mt-[10px]">
                    <p className="text-[#5CB85C]">No Records Found!</p>
                  </div>
                </div>
              )}
            </Modal.Body>
            <Modal.Footer className="border-0">
              <Button
                className="text-white border-1 border border-[#A67CE8] bg-[#16A085] flex gap-[10px] items-center"
                onClick={() => props.setShowNextModal(false)}
              >
                <FontAwesomeIcon className="text-[14px]" icon={faArrowLeft} />
                Back
              </Button>
              <Button
                className="text-white border-1 border border-[#A67CE8] bg-[#95D195] flex gap-[10px] items-center"
                onClick={() => props.setShowNextModal(true)}
              >
                <FontAwesomeIcon className="text-[14px]" icon={faCheck} />
                Save
              </Button>

              <Button
                className="border-1 border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
                onClick={props.handleClose}
              >
                <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
                Cancel
              </Button>
            </Modal.Footer>
          </>
        ) : (
          <>
            <Modal.Body className="p-4">
              <div className="border-t flex gap-[20px] justify-center relative border-t-2 border-black">
                <div className="h-[30px] text-white w-[30px] rounded-full border border-2 border-black flex justify-center items-center bg-[#460BA5] absolute top-[-10px]">
                  1
                </div>
                <div
                  className={`h-[30px] w-[30px] rounded-full border border-2 border-black flex justify-center ml-[100px] items-center absolute top-[-10px] bg-white`}
                >
                  2
                </div>
              </div>
              <div className="bg-gray-100 items-center h-[70px] flex p-[10px] justify-between mt-[40px]">
                <label htmlFor="name">
                  Name <span className="text-red-600">*</span>{" "}
                </label>
                <input
                  type="text"
                  className="bg-white h-[30px] w-[80%] border p-[20px] border-1 border-[#F9F9F9]"
                  placeholder="Name"
                />
              </div>
            </Modal.Body>
            <Modal.Footer className="border-0">
              <Button
                className="text-white border-1 border border-[#A67CE8] bg-[#A67CE8] flex gap-[10px] items-center"
                onClick={() => props.setShowNextModal(true)}
              >
                <FontAwesomeIcon className="text-[14px]" icon={faArrowRight} />
                Next
              </Button>

              <Button
                className="border-1 border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
                onClick={props.handleClose}
              >
                <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
                Cancel
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </>
  );
}
export function CreateFormModals(props) {
  const [openModal, setOpenModal] = useState(false);
  const [open, setOpen] = useState(false);
  const CloseMOdalhandle = () => {
    setTimeout(() => {
      props.setActiveModal(null);
      setOpenModal(false);
    }, 1000);
  };
  return (
    <>
      <Modal
        size="lg"
        show={props.activeModal !== null ? true : false}
        onHide={CloseMOdalhandle}
        backdrop="static"
        keyboard={false}
        dialogClassName="rounded-lg"
        contentClassName="rounded-xl overflow-hidden"
      >
        <Modal.Header className="bg-white">
          <Modal.Title className="text-lg font-bold text-[22px]">
            <span className="fw-bold">
              {props.activeModal == "OrganizaionBtnOfComapnyPage"
                ? "Organization"
                : "Master"}
            </span>
            <span className="font-thin">Import</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-3">
          <div className="relative p-[8px] flex justify-between h-[60px] bg-gray-100 w-full items-center">
            <label htmlFor="Attachment">Attachment</label>
            <div className="flex">
              <input
                type="file"
                className="h-[34px] w-[60%] min-w-0 border border-gray-300 bg-gray-100 px-3 outline-none"
              />
              <div className="relative">
                <button
                  onClick={() => setOpen(!open)}
                  className="h-[34px] border border-gray-400 bg-gray-200 px-3 text-sm flex items-center gap-2"
                >
                  Actions
                  <span className="text-xs">
                    <FontAwesomeIcon icon={faCaretDown} />
                  </span>
                </button>

                {/* Dropdown menu */}
                {open && (
                  <div className="absolute right-0 top-full z-50 mt-[2px] w-[160px] border border-gray-300 bg-white shadow-md">
                    <button
                      onClick={() => {
                        setOpen(false);
                        console.log("Attach clicked");
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100"
                    >
                      <span>
                        <FontAwesomeIcon icon={faPaperclip} />
                      </span>
                      Attach
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="bg-gray-50 border-t-1 border-gray-200">
          <Button className="text-white border-1 border border-[#5CB85C] bg-[#5CB85C] flex gap-[10px] items-center">
            <FontAwesomeIcon className="text-[14px]" icon={faCheck} />
            Upload
          </Button>

          <Button
            className="border-1 border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
            onClick={() => CloseMOdalhandle()}
          >
            <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
function SearchField() {
  const map = useMap();

  useEffect(() => {
    const provider = new OpenStreetMapProvider();

    const searchControl = new GeoSearchControl({
      provider,
      style: "bar",
      showMarker: true,
      showPopup: true,
      autoClose: true,
      searchLabel: "Search location",
    });

    map.addControl(searchControl);

    return () => {
      map.removeControl(searchControl);
    };
  }, [map]);

  return null;
}

function MapResize({ active }) {
  const map = useMap();

  useEffect(() => {
    if (active) {
      map.invalidateSize();
    }
  }, [active, map]);

  return null;
}

export function CreateFormModals2(props) {
  const [open, setOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  const [formValues, setFormValues] = useState({});

  const [benefits, setBenefits] = useState([]);

  const [assessments, setAssessments] = useState([]);

  const CloseMOdalhandle = () => {
    // props.setActiveModal(null);
    props.setActiveModalInBtnTxtComp(null);
    setOpen(false);
    setFormValues({});
    setBenefits([]);
    setAssessments([]);
  };

  const handleFieldChange = (lbl, value) => {
    setFormValues((prev) => ({
      ...prev,
      [lbl]: value,
    }));
  };
  const addBenefit = () => {
    setBenefits((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        benefit: "",
      },
    ]);
  };
  const removeBenefit = (id) => {
    setBenefits((prev) => prev.filter((item) => item.id !== id));
  };
  const handleBenefitChange = (id, value) => {
    setBenefits((prev) =>
      prev.map((item) => (item.id === id ? { ...item, benefit: value } : item)),
    );
  };

  const addAssessment = () => {
    setAssessments((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        name: "",
        weight: "",
      },
    ]);
  };

  const removeAssessment = (id) => {
    setAssessments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAssessmentChange = (id, field, value) => {
    setAssessments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };
  const handleSave = (e) => {
    e.preventDefault();

    const formData = {
      fields: formValues,
      benefits: benefits.map(({ id, ...item }) => item),
      assessments: assessments.map(({ id, ...item }) => item),
    };

    console.log("Complete Form Data:", formData);
    CloseMOdalhandle();
  };
  let [cstomRadio, setCstomRadio] = useState(false);
  return (
    <>
      <Modal
        size={
          props.activeModalInBtnTxtComp == "AssetsImportBtn" ||
          props.activeModalInBtnTxtComp == "SalRevImportBtn"
            ? "lg"
            : "xl"
        }
        show={props.activeModalInBtnTxtComp !== null || props.showEditSlabModal == true}
        onHide={CloseMOdalhandle || props.showEditSlabModal == false }
        onEntered={() => setMapReady(true)}
        onExited={() => setMapReady(false)}
        backdrop="static"
        centered
        keyboard={false}
        dialogClassName="rounded-lg shadow-lg"
        contentClassName="rounded-xl shadow-lg overflow-hidden"
      >
        <Modal.Header className="bg-white">
          <Modal.Title className="text-lg font-bold text-[22px]">
            <span className="fw-bold">
              {props.activeModalInBtnTxtComp === "Locations"
                ? "Location"
                : props.activeModalInBtnTxtComp === "Areas"
                  ? "Area"
                  : props.activeModalInBtnTxtComp === "Branches"
                    ? "Branch"
                    : props.activeModalInBtnTxtComp == "Departments"
                      ? "Department"
                      : props.activeModalInBtnTxtComp == "Grades"
                        ? "Grades"
                        : props.activeModalInBtnTxtComp == "Grades2"
                          ? "Grades Benefit"
                          : props.activeModalInBtnTxtComp == "Designations"
                            ? "Designations"
                            : props.activeModalInBtnTxtComp == "Job Titles"
                              ? "Job Title"
                              : props.activeModalInBtnTxtComp ==
                                  "AssetsCreateBtn"
                                ? "Asset"
                                : props.activeModalInBtnTxtComp ==
                                    "AssetsImportBtn"
                                  ? ""
                                  : props.activeModalInBtnTxtComp ==
                                      "AssetsAllocateBtn"
                                    ? "Assets"
                                    : props.activeModalInBtnTxtComp ==
                                        "Asset Types"
                                      ? "Asset Type"
                                      : props.activeModalInBtnTxtComp ==
                                          "SalRevCreateBtn"
                                        ? "Salary Revision"
                                        : props.activeModalInBtnTxtComp ==
                                            "SalRevImportBtn"
                                          ? ""
                                          : props.activeModalInBtnTxtComp ==
                                              "LeaveCreateBtn"
                                            ? "Leave Encashment"
                                            : props.activeModalInBtnTxtComp ==
                                                "PolicyCreateBtn"
                                              ? "Document"
                                              :props.activeModalInBtnTxtComp ==
                                                "Request Policy"
                                              ?'Request Policy Planner':props.activeModalInBtnTxtComp ==
                                                "editBtn"
                                              ?'Slab': props.activeModalInBtnTxtComp ==
                                                "viewBtn"
                                              ?'Slab':props.activeModalInBtnTxtComp ==
                                                "createSlab"
                                              ?'Slab':"hkjds"}
            </span>

            <span className="font-thin ms-2">
              {props.activeModalInBtnTxtComp == "Grades2"
                ? "Allocate"
                :props.activeModalInBtnTxtComp == "editBtn"
                ?'Edit':props.activeModalInBtnTxtComp == "viewBtn"
                ?'View': props.activeModalInBtnTxtComp == "AssetsImportBtn" ||
                    props.activeModalInBtnTxtComp == "SalRevImportBtn"
                  ? "Import"
                  : props.activeModalInBtnTxtComp == "AssetsAllocateBtn"
                    ? ""
                    : "Create"}
            </span>
          </Modal.Title>
        </Modal.Header>
        <form onSubmit={handleSave}>
          <Modal.Body className="p-3">
            <div>
              {props.dataOfForm.map((e) => (
                <div
                  key={e.lbl}
                  className="relative p-[10px] rounded-sm odd:bg-gray-50 even:bg-white flex flex-col sm:flex-row sm:justify-between gap-2 w-full sm:items-center"
                >
                  <label htmlFor={e.lbl} className="sm:w-[25%]">
                    {e.lbl}

                    {e.required && <span className="text-red-600">*</span>}
                  </label>
                  {e.field === "text" || e.field === "checkbox" ? (
                    <input
                      id={e.lbl}
                      type={e.field}
                      disabled={e.disable}
                      required={e.required}
                      checked={
                        e.field === "checkbox"
                          ? formValues[e.lbl] || false
                          : undefined
                      }
                      value={
                        e.field === "text" ? formValues[e.lbl] || "" : undefined
                      }
                      onChange={(event) =>
                        handleFieldChange(
                          e.lbl,
                          e.field === "checkbox"
                            ? event.target.checked
                            : event.target.value,
                        )
                      }
                      className={`border border-gray-200 bg-white p-[6px] outline-none ${
                        e.field === "checkbox"
                          ? "ml-[80px] sm:mr-[69%]"
                          : "w-full sm:w-[70%]"
                      } ${e.disable ? "cursor-not-allowed bg-gray-100" : ""}`}
                    />
                  ) : e.field === "date" ? (
                    <div className="w-[70%]">
                      <input
                        type="date"
                        className="w-full h-[35px] border border-gray-300
        px-3 text-sm text-gray-600 outline-none
        focus:border-blue-400"
                      />
                    </div>
                  ) : e.field === "number" ? (
                    <>
                      <div className="flex w-[70%]">
                        <div className="bg-[#EEEEEE] p-1">RS</div>
                        <input
                          type="number"
                          className="border border-gray-200 bg-white p-[6px] w-full outline-none"
                        />
                      </div>
                    </>
                  ) : e.field == "file" ? (
                    <>
                      <div className="flex w-[70%]">
                        <input
                          type="file"
                          className="h-[34px] w-[100%] min-w-0 border border-gray-300 bg-gray-100 px-3 outline-none"
                        />
                        <div className="relative">
                          <button
                            onClick={() => setOpen(!open)}
                            className="h-[34px] border border-gray-400 bg-gray-200 px-3 text-sm flex items-center gap-2"
                          >
                            Actions
                            <span className="text-xs">
                              <FontAwesomeIcon icon={faCaretDown} />
                            </span>
                          </button>

                          {/* Dropdown menu */}
                          {open && (
                            <div className="absolute right-0 top-full z-50 mt-[2px] w-[160px] border border-gray-300 bg-white shadow-md">
                              <button
                                onClick={() => {
                                  setOpen(false);
                                  console.log("Attach clicked");
                                }}
                                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-600 hover:bg-gray-100"
                              >
                                <span>
                                  <FontAwesomeIcon icon={faPaperclip} />
                                </span>
                                Attach
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  ) : e.field === "condition" ? (
                    <>
                      <div className="flex gap-2 items-center w-[70%] justify-start">
                        <p>Old</p>
                        <div
                          className={`h-[22px] w-[40px] border-1 rounded-xl border-[#8048D9] relative ${cstomRadio ? "bg-[#7635DC]" : "bg-white"}`}
                        >
                          <div
                            className={`absolute h-[20px] w-[20px] border-1 border-[#EEEEEE] shadow-sm bg-white rounded-[50%] ${cstomRadio ? "left-[18px]" : "left-0"}`}
                            onClick={() => setCstomRadio(!cstomRadio)}
                          ></div>
                        </div>
                        <p>New</p>
                      </div>
                    </>
                  ) : e.field === "textArea" ? (
                    <textarea
                      id={e.lbl}
                      rows={5}
                      disabled={e.disable}
                      required={e.required}
                      value={formValues[e.lbl] || ""}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none resize-y"
                    />
                  ) : (
                    <select
                      id={e.lbl}
                      disabled={e.disable}
                      required={e.required}
                      value={formValues[e.lbl] || ""}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                    >
                      <option value="">Select an option</option>

                      <option value="option1">Option 1</option>

                      <option value="option2">Option 2</option>
                    </select>
                  )}
                </div>
              ))}
            </div>
            {props.activeModalInBtnTxtComp == "Grades" ||
              (props.activeModalInBtnTxtComp == "Grades2" && (
                <div className="mt-8">
                  <div className="flex justify-between items-center border-b pb-3">
                    <h6 className="font-bold flex items-center gap-2 text-gray-800">
                      <FontAwesomeIcon icon={faStar} />
                      Benefits
                    </h6>

                    <button
                      type="button"
                      onClick={addBenefit}
                      className="bg-purple-800 hover:bg-purple-900 text-white px-3 py-2 rounded-md text-sm"
                    >
                      <span className="font-bold">+</span> Add
                    </button>
                  </div>
                  {benefits.length === 0 ? (
                    <div className="bg-green-50 text-green-600 text-center p-2 mt-3 border-l-4 border-green-500 font-semibold">
                      No Records Found!
                    </div>
                  ) : (
                    <div className="mt-3">
                      <div className="grid grid-cols-1 sm:grid-cols-[75%_25%] border-b pb-2 font-semibold text-gray-600 px-3">
                        <span>
                          Benefit <span className="text-red-500">*</span>
                        </span>

                        <span>Action</span>
                      </div>
                      {benefits.map((item) => (
                        <div
                          key={item.id}
                          className="grid grid-cols-1 sm:grid-cols-[75%_25%] items-center gap-2 p-3 odd:bg-gray-50"
                        >
                          <select
                            value={item.benefit}
                            onChange={(event) =>
                              handleBenefitChange(item.id, event.target.value)
                            }
                            required
                            className="border border-gray-200 p-2 w-full bg-white outline-none"
                          >
                            <option value="">Select Benefit</option>

                            <option value="Medical">Medical</option>

                            <option value="Transport">Transport</option>

                            <option value="Bonus">Bonus</option>

                            <option value="Annual Leave">Annual Leave</option>

                            <option value="Paid Leave">Paid Leave</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => removeBenefit(item.id)}
                            className="text-red-500 hover:text-red-700 w-fit text-xl"
                          >
                            <FontAwesomeIcon icon={faCircleXmark} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            {/* grade section */}
            {props.activeModalInBtnTxtComp == "Grades" && (
              <div className="mt-10">
                <div className="flex justify-between items-center border-b pb-3">
                  <h6 className="font-bold flex items-center gap-2 text-gray-800">
                    <FontAwesomeIcon icon={faBriefcase} />
                    Grade Assessment
                  </h6>

                  <button
                    type="button"
                    onClick={addAssessment}
                    className="bg-purple-800 hover:bg-purple-900 text-white px-3 py-2 rounded-md text-sm"
                  >
                    <span className="font-bold">+</span> Add
                  </button>
                </div>

                {assessments.length === 0 ? (
                  <div className="bg-green-50 text-green-600 text-center p-2 mt-3 border-l-4 border-green-500 font-semibold">
                    No Records Found!
                  </div>
                ) : (
                  <div className="mt-3">
                    <div className="grid grid-cols-1 sm:grid-cols-[85%_15%] border-b pb-2 font-semibold text-gray-600 px-3">
                      <span>
                        Category <span className="text-red-500">*</span>
                      </span>
                      <span>Action</span>
                    </div>
                    {assessments.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-1 sm:grid-cols-[85%_15%] items-center gap-2 p-3 odd:bg-gray-50"
                      >
                        <select className="border border-gray-200 p-2 w-full bg-white outline-none">
                          <option value="skjdg">skjdg</option>
                          <option value="skjdg">skjdg</option>
                          <option value="skjdg">skjdg</option>
                          <option value="skjdg">skjdg</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeAssessment(item.id)}
                          className="text-red-500 hover:text-red-700 w-fit text-xl"
                        >
                          <FontAwesomeIcon icon={faCircleXmark} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {["Locations", "Branches", "Areas"].includes(
              props.activeModalInBtnTxtComp,
            ) && (
              <div className="flex justify-center mt-8">
                <div className="w-[80%] h-[450px] border border-gray-300 relative">
                  <MapContainer
                    center={[30.3753, 69.3451]}
                    zoom={6}
                    scrollWheelZoom={true}
                    className="h-full w-full"
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution="&copy; OpenStreetMap contributors"
                    />

                    <SearchField />

                    <MapResize active={mapReady} />
                  </MapContainer>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer className="bg-gray-50 border-t border-gray-200">
            {props.activeModalInBtnTxtComp == 'viewBtn'? <Button
              type="button"
              className="border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
              onClick={() =>{CloseMOdalhandle();
                props.setShowEditSlabModal(false);
              }}
            >
              <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
              Cancel
            </Button>:<><Button
              type="submit"
              className="text-white border border-[#5CB85C] bg-[#5CB85C] flex gap-[10px] items-center"
            >
              <FontAwesomeIcon className="text-[14px]" icon={faCheck} />
              Save
            </Button>
            <Button
              type="button"
              className="border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
              onClick={() =>{CloseMOdalhandle();
                props.setShowEditSlabModal(false);
              }}
            >
              <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
              Cancel
            </Button></>}
            
          </Modal.Footer>
        </form>
      </Modal>
    </>
  );
}

export function PolicyCreateModal(props) {
  const [formValues, setFormValues] = useState({});
  let [openNextModel, setOpenNextModel] = useState(false);
  const [showHiddenAbsentMenu, setShowHiddenAbsentMenu] = useState(false);
  const [isDaily, setIsDaily] = useState(false);
  const [showHiddenLateArrivalsMenu, setShowHiddenLateArrivalsMenu] =
    useState(false);
  const handleFieldChange = (lbl, value) => {
    setFormValues((prev) => ({
      ...prev,
      [lbl]: value,
    }));
  };
  const CloseModalhandle = () => {
    props.setActiveModalInBtnTxtComp(null);
    setFormValues({});
  };
  const handleSave = (e) => {
    e.preventDefault();

    console.log("Complete Form Data:", formValues);

    if (props.onSubmit) {
      props.onSubmit(formValues);
    }

    CloseModalhandle();
  };

  return (
    <Modal
      size="xl"
      show={props.activeModalInBtnTxtComp !== null}
      onHide={CloseModalhandle}
      backdrop="static"
      keyboard={false}
      centered
      dialogClassName="rounded-lg max-h-auto"
      contentClassName="rounded-xl overflow-hidden max-h-auto"
    >
      <Modal.Header className="bg-white">
        <Modal.Title className="text-lg font-bold text-[22px]">
          Policy Planner
          <span className="font-thin ms-2">Create</span>
        </Modal.Title>
      </Modal.Header>

      <form onSubmit={handleSave}>
        <Modal.Body className="p-3 h-auto">
          <div className="border-t h-[50px] border-black relative">
            <div
              className="h-[30px] w-[30px] border border-black rounded-full 
                  flex justify-center items-center text-white 
                  bg-[#460BA5] absolute left-[25%] -translate-x-[0px] -top-[15px]"
            >
              1
            </div>
            <div
              className={`h-[30px] w-[30px] border border-black rounded-full 
                  flex justify-center items-center ${openNextModel ? "text-white bg-[#460BA5]" : "text-black bg-white"}
                  absolute left-1/2 -translate-x-1/2 -top-[15px]`}
            >
              2
            </div>
            <div
              className={`h-[30px] w-[30px] border border-black rounded-full 
                  flex justify-center items-center ${openNextModel ? "text-white bg-[#460BA5]" : "text-black bg-white"} 
                  absolute left-[75%] -translate-x-1/2 -top-[15px]`}
            >
              3
            </div>
          </div>
          {openNextModel ? (
            <>
              <div className="relative p-[10px] rounded-sm flex flex-col sm:justify-between gap-2 w-full sm:items-center">
                <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                  <label htmlFor="Name">Name</label>
                  <input
                    type="text"
                    className="bg-gray-100 w-[70%] border-1 border-gray-300"
                  />
                </div>
                <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                  <label htmlFor="Name">Applicable From</label>
                  <input
                    type="date"
                    className="bg-gray-100 w-[70%] border-1 border-gray-300"
                  />
                </div>
                <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                  <label htmlFor="Name">End Date</label>
                  <input
                    type="date"
                    className="bg-gray-100 w-[70%] border-1 border-gray-300"
                  />
                </div>
                <div className="w-[100%] h-[30px] justify-between p-2 odd:bg-gray-50 flex items-center">
                  <label htmlFor="Name">All Employees</label>
                  <input
                    type="checkbox"
                    className="bg-gray-100 w-[70%] border-1 border-gray-300 -translate-x-4 sm:-translate-x-30 md:-translate-x-80"
                  />
                </div>
                <div
                  className="odd:bg-gray-50 w-[100%] h-auto border-l-2 border-l-[#666666]"
                  onClick={() => {
                    setShowHiddenAbsentMenu(!showHiddenAbsentMenu);
                    setShowHiddenLateArrivalsMenu(false);
                  }}
                >
                  <h6 className="font-bold p-2 hover:translate-x-4">
                    Absent Policy Details
                  </h6>
                </div>
                {showHiddenAbsentMenu && (
                  <>
                    <div className="h-[60vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                      <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                        <FontAwesomeIcon icon={faFileLines} /> Policy
                      </h6>
                      <div className="flex flex-col gap-2">
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">Name</label>
                          <input
                            type="text"
                            className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                            disabled={true}
                            placeholder="Absent"
                          />
                        </div>
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">Description</label>
                          <textarea
                            className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                            disabled={true}
                            placeholder="Absent"
                          ></textarea>
                        </div>
                        <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                          <FontAwesomeIcon icon={faList} /> Slabs
                        </h6>
                        <div className="flex text-[#616F77] justify-evenly">
                          <p className="font-bold">Description</p>
                          <p className="font-bold">Min</p>
                          <p className="font-bold">Max</p>
                          <p className="font-bold">Deduction</p>
                        </div>
                        <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
                          <p className="w-[260px]">
                            If a person is absent for minimum of 1 days . Per
                            Day Salary ( Deduction of Percentage 100 of
                            (Formula) Per Day Salary ) will be deducted from
                            salary after every 1 times.
                          </p>
                          <p>1</p>
                          <p> </p>
                          <p className="w-[160px]">
                            Deduction of Percentage 100 of (Formula) Per Day
                            Salary
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                <div
                  className="bg-gray-50 w-[100%] h-auto border-l-2 border-l-[#666666]"
                  onClick={() => {
                    setShowHiddenLateArrivalsMenu(!showHiddenLateArrivalsMenu);
                    setShowHiddenAbsentMenu(false);
                  }}
                >
                  <h6 className="font-bold p-2 hover:translate-x-4">
                    Late Arrivals Policy Details
                  </h6>
                </div>
                {showHiddenLateArrivalsMenu && (
                  <>
                    <div className="h-[80vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                      <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                        <FontAwesomeIcon icon={faFileLines} /> Policy
                      </h6>
                      <div className="flex flex-col gap-2">
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">Name</label>
                          <input
                            type="text"
                            className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                            disabled={true}
                            placeholder="Late"
                          />
                        </div>
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">Type</label>
                          <span className={!isDaily ? "text-gray-700" : ""}>
                            Monthly
                          </span>

                          <button
                            type="button"
                            onClick={() => setIsDaily(!isDaily)}
                            className={`relative h-[22px] w-[42px] rounded-full transition-colors duration-200 ${
                              isDaily ? "bg-[#A875E8]" : "bg-[#A875E8]"
                            }`}
                          >
                            <span
                              className={`absolute top-[1px] h-[20px] w-[20px] rounded-full bg-white shadow transition-all duration-200 ${
                                isDaily ? "left-[21px]" : "left-[1px]"
                              }`}
                            />
                          </button>

                          <span className={isDaily ? "text-gray-700" : ""}>
                            Daily
                          </span>
                        </div>
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">
                            Total Exemption in Minute(s)
                          </label>
                          <input
                            type="text"
                            className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                            disabled={true}
                          />
                        </div>
                        <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                          <label htmlFor="Name">Description</label>
                          <textarea
                            className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                            disabled={true}
                          ></textarea>
                        </div>
                        <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                          <FontAwesomeIcon icon={faList} /> Slabs
                        </h6>
                        <div className="flex text-[#616F77] justify-evenly">
                          <p className="font-bold">Description</p>
                          <p className="font-bold">From Minutes</p>
                          <p className="font-bold">To Minutes </p>
                          <p className="font-bold">Min</p>
                          <p className="font-bold">Max</p>
                          <p className="font-bold">Repeat</p>
                          <p className="font-bold">Deduction</p>
                        </div>
                        <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
                          <p className="text-start w-[180px]">
                            If a person is late for minimum of 3 days for 16
                            minutes.Per Day Salary ( Deduction of Percentage 100
                            of (Formula) Per Day Salary ) will be deducted from
                            salary after every 3 times.
                          </p>
                          <p>16</p>
                          <p> </p>
                          <p>3</p>
                          <p> </p>
                          <p>Every 3 </p>
                          <p className="w-[100px]">
                            {" "}
                            Deduction of Percentage 100 of (Formula) Per Day
                            Salary
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              {console.log(openNextModel)}
              {props.dataOfForm.map((e, index) => (
                <div
                  key={index}
                  className="relative p-[10px] rounded-sm odd:bg-gray-50 even:bg-white flex flex-col sm:flex-row sm:justify-between gap-2 w-full sm:items-center"
                >
                  <label htmlFor={`field-${index}`} className="sm:w-[25%]">
                    {e.lbl}

                    {e.required && <span className="text-red-600">*</span>}
                  </label>
                  {e.field === "text" || e.field === "input" ? (
                    <input
                      id={`field-${index}`}
                      type="text"
                      value={formValues[e.lbl] || ""}
                      disabled={e.disable ?? e.disbale ?? false}
                      required={e.required}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none disabled:bg-gray-100"
                    />
                  ) : e.field === "number" ? (
                    <div className="flex w-full sm:w-[70%]">
                      <div className="bg-[#EEEEEE] p-2">RS</div>

                      <input
                        id={`field-${index}`}
                        type="number"
                        value={formValues[e.lbl] || ""}
                        disabled={e.disable ?? e.disbale ?? false}
                        required={e.required}
                        onChange={(event) =>
                          handleFieldChange(e.lbl, event.target.value)
                        }
                        className="border border-gray-200 bg-white p-[6px] w-full outline-none"
                      />
                    </div>
                  ) : e.field === "checkbox" ? (
                    <input
                      id={`field-${index}`}
                      type="checkbox"
                      checked={formValues[e.lbl] || false}
                      disabled={e.disable ?? e.disbale ?? false}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.checked)
                      }
                      className="h-[18px] w-[18px] accent-[#7635DC] sm:mr-[69%]"
                    />
                  ) : e.field === "date" ? (
                    <input
                      id={`field-${index}`}
                      type="date"
                      value={formValues[e.lbl] || ""}
                      disabled={e.disable ?? e.disbale ?? false}
                      required={e.required}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                    />
                  ) : e.field === "file" ? (
                    <input
                      id={`field-${index}`}
                      type="file"
                      disabled={e.disable ?? e.disbale ?? false}
                      required={e.required}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.files[0] || null)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                    />
                  ) : e.field === "condition" ? (
                    <div className="flex gap-2 items-center w-full sm:w-[70%]">
                      <p>Old</p>

                      <button
                        type="button"
                        disabled={e.disable ?? e.disbale ?? false}
                        onClick={() =>
                          handleFieldChange(e.lbl, !formValues[e.lbl])
                        }
                        className={`h-[22px] w-[40px] border rounded-xl border-[#8048D9] relative ${
                          formValues[e.lbl] ? "bg-[#7635DC]" : "bg-white"
                        }`}
                      >
                        <span
                          className={`absolute top-0 h-[20px] w-[20px] border border-[#EEEEEE] shadow-sm bg-white rounded-full transition-all ${
                            formValues[e.lbl] ? "left-[18px]" : "left-0"
                          }`}
                        />
                      </button>

                      <p>New</p>
                    </div>
                  ) : e.field === "textArea" ? (
                    <textarea
                      id={`field-${index}`}
                      rows={5}
                      value={formValues[e.lbl] || ""}
                      disabled={e.disable ?? e.disbale ?? false}
                      required={e.required}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none resize-y"
                    />
                  ) : (
                    <select
                      id={`field-${index}`}
                      value={formValues[e.lbl] || ""}
                      disabled={e.disable ?? e.disbale ?? false}
                      required={e.required}
                      onChange={(event) =>
                        handleFieldChange(e.lbl, event.target.value)
                      }
                      className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                    >
                      <option value="">Select an option</option>

                      {(e.options || ["Option 1", "Option 2"]).map(
                        (option, i) => (
                          <option
                            key={i}
                            value={
                              typeof option === "string" ? option : option.value
                            }
                          >
                            {typeof option === "string" ? option : option.label}
                          </option>
                        ),
                      )}
                    </select>
                  )}
                </div>
              ))}
            </>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-gray-50 border-t border-gray-200">
          {openNextModel ? (
            <>
              <button
                type="button"
                onClick={CloseModalhandle}
                className="text-white border border-[#E05D6F] bg-[#E05D6F] rounded-md px-3 py-2 flex gap-[10px] items-center"
              >
                <FontAwesomeIcon icon={faXmark} />
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`text-white border border-[#5CB85C] bg-[#7635DC] rounded-md px-3 py-2 flex gap-[10px] items-center ${props.activeModalInBtnTxtComp == "CopyBtn" ? "cursor-not-allowed" : "cursor-pointer"}`}
                onClick={() => setOpenNextModel(true)}
                disabled={
                  props.activeModalInBtnTxtComp == "CopyBtn" ? true : false
                }
              >
                <FontAwesomeIcon icon={faArrowRight} />
                Next
              </button>

              <button
                type="button"
                onClick={CloseModalhandle}
                className="text-white border border-[#E05D6F] bg-[#E05D6F] rounded-md px-3 py-2 flex gap-[10px] items-center"
              >
                <FontAwesomeIcon icon={faXmark} />
                Cancel
              </button>
            </>
          )}
        </Modal.Footer>
      </form>
    </Modal>
  );
}
export function PolicyPlannerViewModal(props) {
  const [formValues, setFormValues] = useState({});
  const [showHiddenAbsentMenu, setShowHiddenAbsentMenu] = useState(false);
  const [isDaily, setIsDaily] = useState(false);
  const [showHiddenLateArrivalsMenu, setShowHiddenLateArrivalsMenu] =
    useState(false);
  const handleFieldChange = (lbl, value) => {
    setFormValues((prev) => ({
      ...prev,
      [lbl]: value,
    }));
  };
  const CloseModalhandle = () => {
    props.setActiveModalInBtnTxtComp(null);
    setFormValues({});
  };
  const handleSave = (e) => {
    e.preventDefault();

    console.log("Complete Form Data:", formValues);

    if (props.onSubmit) {
      props.onSubmit(formValues);
    }

    CloseModalhandle();
  };

  return (
    <Modal
      size="xl"
      show={props.showPolicyPlannerModal}
      onHide={props.setShowPolicyPlannerModal}
      backdrop="static"
      keyboard={false}
      dialogClassName="rounded-lg max-h-auto"
      contentClassName="rounded-xl overflow-hidden max-h-auto"
    >
      <Modal.Header className="bg-white">
        <Modal.Title className="text-lg font-bold text-[22px]">
          Policy Planner
          <span className="font-thin ms-2">View</span>
        </Modal.Title>
      </Modal.Header>

      <form onSubmit={handleSave}>
        <Modal.Body className="p-3 h-auto">
          {props.dataOfForm.map((e, index) => (
            <div
              key={index}
              className="relative p-[10px] rounded-sm odd:bg-gray-50 even:bg-white flex flex-col sm:flex-row sm:justify-between gap-2 w-full sm:items-center"
            >
              <label htmlFor={`field-${index}`} className="sm:w-[25%]">
                {e.lbl}

                {e.required && <span className="text-red-600">*</span>}
              </label>
              {e.field === "text" || e.field === "input" ? (
                <input
                  id={`field-${index}`}
                  type="text"
                  value={formValues[e.lbl] || ""}
                  disabled={e.disable ?? e.disbale ?? false}
                  required={e.required}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.value)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none disabled:bg-gray-100"
                />
              ) : e.field === "number" ? (
                <div className="flex w-full sm:w-[70%]">
                  <div className="bg-[#EEEEEE] p-2">RS</div>

                  <input
                    id={`field-${index}`}
                    type="number"
                    value={formValues[e.lbl] || ""}
                    disabled={e.disable ?? e.disbale ?? false}
                    required={e.required}
                    onChange={(event) =>
                      handleFieldChange(e.lbl, event.target.value)
                    }
                    className="border border-gray-200 bg-white p-[6px] w-full outline-none"
                  />
                </div>
              ) : e.field === "checkbox" ? (
                <input
                  id={`field-${index}`}
                  type="checkbox"
                  checked={formValues[e.lbl] || false}
                  disabled={e.disable ?? e.disbale ?? false}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.checked)
                  }
                  className="h-[18px] w-[18px] accent-[#7635DC] sm:mr-[69%]"
                />
              ) : e.field === "date" ? (
                <input
                  id={`field-${index}`}
                  type="date"
                  value={formValues[e.lbl] || ""}
                  disabled={e.disable ?? e.disbale ?? false}
                  required={e.required}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.value)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                />
              ) : e.field === "file" ? (
                <input
                  id={`field-${index}`}
                  type="file"
                  disabled={e.disable ?? e.disbale ?? false}
                  required={e.required}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.files[0] || null)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                />
              ) : e.field === "condition" ? (
                <div className="flex gap-2 items-center w-full sm:w-[70%]">
                  <p>Old</p>

                  <button
                    type="button"
                    disabled={e.disable ?? e.disbale ?? false}
                    onClick={() => handleFieldChange(e.lbl, !formValues[e.lbl])}
                    className={`h-[22px] w-[40px] border rounded-xl border-[#8048D9] relative ${
                      formValues[e.lbl] ? "bg-[#7635DC]" : "bg-white"
                    }`}
                  >
                    <span
                      className={`absolute top-0 h-[20px] w-[20px] border border-[#EEEEEE] shadow-sm bg-white rounded-full transition-all ${
                        formValues[e.lbl] ? "left-[18px]" : "left-0"
                      }`}
                    />
                  </button>

                  <p>New</p>
                </div>
              ) : e.field === "textArea" ? (
                <textarea
                  id={`field-${index}`}
                  rows={5}
                  value={formValues[e.lbl] || ""}
                  disabled={e.disable ?? e.disbale ?? false}
                  required={e.required}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.value)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none resize-y"
                />
              ) : (
                <select
                  id={`field-${index}`}
                  value={formValues[e.lbl] || ""}
                  disabled={e.disable ?? e.disbale ?? false}
                  required={e.required}
                  onChange={(event) =>
                    handleFieldChange(e.lbl, event.target.value)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none"
                >
                  <option value="">Select an option</option>

                  {(e.options || ["Option 1", "Option 2"]).map((option, i) => (
                    <option
                      key={i}
                      value={typeof option === "string" ? option : option.value}
                    >
                      {typeof option === "string" ? option : option.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}
          <div
            className="odd:bg-gray-50 mt-4 w-[100%] h-auto border-l-2 border-l-[#666666]"
            onClick={() => {
              setShowHiddenAbsentMenu(!showHiddenAbsentMenu);
              setShowHiddenLateArrivalsMenu(false);
            }}
          >
            <h6 className="p-2 hover:translate-x-4 cursor-pointer">
              Absent Policy Details
            </h6>
          </div>
          {showHiddenAbsentMenu && (
            <>
              <div className="h-[60vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                  {" "}
                  <FontAwesomeIcon icon={faFileLines} /> Policy
                </h6>
                <div className="flex flex-col gap-2">
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Name</label>
                    <input
                      type="text"
                      className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                      disabled={true}
                      placeholder="Absent"
                    />
                  </div>
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Description</label>
                    <textarea
                      className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                      disabled={true}
                      placeholder="Absent"
                    ></textarea>
                  </div>
                  <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                    {" "}
                    <FontAwesomeIcon icon={faList} /> Slabs
                  </h6>
                  <div className="flex text-[#616F77] justify-evenly">
                    <p className="font-bold">Description</p>
                    <p className="font-bold">Min</p>
                    <p className="font-bold">Max</p>
                    <p className="font-bold">Deduction</p>
                  </div>
                  <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
                    <p className="w-[260px]">
                      If a person is absent for minimum of 1 days . Per Day
                      Salary ( Deduction of Percentage 100 of (Formula) Per Day
                      Salary ) will be deducted from salary after every 1 times.
                    </p>
                    <p>1</p>
                    <p> </p>
                    <p className="w-[160px]">
                      Deduction of Percentage 100 of (Formula) Per Day Salary
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
          <div
            className="bg-gray-50 w-[100%] h-auto border-l-2 border-l-[#666666]"
            onClick={() => {
              setShowHiddenLateArrivalsMenu(!showHiddenLateArrivalsMenu);
              setShowHiddenAbsentMenu(false);
            }}
          >
            <h6 className="p-2 hover:translate-x-4 cursor-pointer">
              Late Arrivals Policy Details
            </h6>
          </div>
          {showHiddenLateArrivalsMenu && (
            <>
              <div className="h-[80vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                  {" "}
                  <FontAwesomeIcon icon={faFileLines} /> Policy
                </h6>
                <div className="flex flex-col gap-2">
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Name</label>
                    <input
                      type="text"
                      className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                      disabled={true}
                      placeholder="Late"
                    />
                  </div>
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Type</label>
                    <span className={!isDaily ? "text-gray-700" : ""}>
                      Monthly
                    </span>

                    <button
                      type="button"
                      onClick={() => setIsDaily(!isDaily)}
                      className={`relative h-[22px] w-[42px] rounded-full transition-colors duration-200 ${
                        isDaily ? "bg-[#A875E8]" : "bg-[#A875E8]"
                      }`}
                    >
                      <span
                        className={`absolute top-[1px] h-[20px] w-[20px] rounded-full bg-white shadow transition-all duration-200 ${
                          isDaily ? "left-[21px]" : "left-[1px]"
                        }`}
                      />
                    </button>

                    <span className={isDaily ? "text-gray-700" : ""}>
                      Daily
                    </span>
                  </div>
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Total Exemption in Minute(s)</label>
                    <input
                      type="text"
                      className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                      disabled={true}
                    />
                  </div>
                  <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                    <label htmlFor="Name">Description</label>
                    <textarea
                      className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1"
                      disabled={true}
                    ></textarea>
                  </div>
                  <h6 className="text-black mt-3 border-b border-gray-200 pb-2">
                    {" "}
                    <FontAwesomeIcon icon={faList} /> Slabs
                  </h6>
                  <div className="flex text-[#616F77] justify-evenly">
                    <p className="font-bold">Description</p>
                    <p className="font-bold">From Minutes</p>
                    <p className="font-bold">To Minutes </p>
                    <p className="font-bold">Min</p>
                    <p className="font-bold">Max</p>
                    <p className="font-bold">Repeat</p>
                    <p className="font-bold">Deduction</p>
                  </div>
                  <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
                    <p className="text-start w-[180px]">
                      If a person is late for minimum of 3 days for 16
                      minutes.Per Day Salary ( Deduction of Percentage 100 of
                      (Formula) Per Day Salary ) will be deducted from salary
                      after every 3 times.
                    </p>
                    <p>16</p>
                    <p> </p>
                    <p>3</p>
                    <p> </p>
                    <p>Every 3 </p>
                    <p className="w-[100px]">
                      Deduction of Percentage 100 of (Formula) Per Day Salary
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-gray-50 border-t border-gray-200">
          <button
            type="button"
            className="text-white border border-[#E05D6F] bg-[#E05D6F] rounded-md px-3 py-2 flex gap-[10px] items-center"
            onClick={() => props.setShowPolicyPlannerModal(false)}
          >
            <FontAwesomeIcon icon={faXmark} />
            Cancel
          </button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
export function ViewEmployementModal(props) {
  const [formValues, setFormValues] = useState({});
  const [showAddModalOnAddClick, setShowAddModalOnAddClick] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState(employees);
  const CloseModalhandle = () => {
    props.setActiveModalInBtnTxtComp(null);
    setFormValues({});
  };
  const filterFunction = (e) => {
    setSearchValue(e.target.value);
    let data = employees.filter((e) => {
      return e.name.toLowerCase().includes(searchValue.trim().toLowerCase());
    });
    setFilteredEmployees(data);
  };
  return (
    <Modal
      size="xl"
      show={true}
      onHide={props.setShowPolicyPlannerModal}
      backdrop="static"
      keyboard={false}
      dialogClassName="rounded-lg max-h-auto"
      contentClassName="rounded-xl overflow-hidden max-h-auto"
    >
      <Modal.Header className="bg-white">
        <Modal.Title className="text-lg font-bold text-[22px]">
          Employments
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-3 h-auto">
        <div className="flex justify-between">
          <p className="text-[12px] text-[#95A2A9]">
            Showing 12 of 12 Employees
          </p>
          <Button
            className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer"
            onClick={() => setShowAddModalOnAddClick(true)}
          >
            <FontAwesomeIcon icon={faPlus} /> Add
          </Button>
        </div>
        {showAddModalOnAddClick && (
          <SelectEmployeeModal
            setShowAddModalOnAddClick={setShowAddModalOnAddClick}
          />
        )}
        <input
          type="text"
          className="w-[100%] border-1 p-1 mt-3 border-[#B2E600]"
          placeholder="Search"
          value={searchValue}
          onChange={(e) => {
            filterFunction(e);
          }}
        />
        <div className="h-[400px] overflow-auto">
          <Table striped hover className="mt-5">
            <thead>
              <tr>
                <th className="text-[#616F77] font-semibold">Employee</th>
                <th className="text-[#616F77] font-semibold">Joining Date</th>
                <th className="text-[#616F77] font-semibold">Branch</th>
                <th className="text-[#616F77] font-semibold">Designation</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((e) => {
                  return (
                    <>
                      <tr>
                        <td className="flex flex-col lg:flex-row justify-between">
                          <div className="bg-[#CE7E22] h-[50px] text-[14px] w-[50px] text-white rounded-[50%] flex justify-center items-center">
                            {e.initials}
                          </div>
                          <div className="w-[70%] text-[13px] text-left">
                            <p className="text-[#7B868D]">{e.name}</p>
                            <p className="text-[10px] text-[#7B868D]">
                              {e.employeeId}
                            </p>
                          </div>
                        </td>
                        <td className="text-[#7B868D] text-[13px]">
                          {e.joiningDate}
                        </td>
                        <td className="text-[#7B868D] text-[13px]">
                          {e.branch}
                        </td>
                        <td className="text-[#7B868D] text-[13px]">
                          {e.designation}
                        </td>
                      </tr>
                    </>
                  );
                })
              ) : (
                <>
                  <tr>
                    <td colSpan="4" className="text-center p-4">
                      No Records Found
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </Table>
        </div>
      </Modal.Body>
      <Modal.Footer className="bg-gray-50 border-t border-gray-200">
        <button
          type="button"
          className="text-white border border-[#E05D6F] bg-[#E05D6F] rounded-md px-3 py-2 flex gap-[10px] items-center"
          onClick={() => props.setShowViewEmpModal(false)}
        >
          <FontAwesomeIcon icon={faXmark} />
          Cancel
        </button>
      </Modal.Footer>
    </Modal>
  );
}
export function SelectEmployeeModal(props) {
  const [formValues, setFormValues] = useState({});
  const [searchValue, setSearchValue] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState(employees);
  const [searchToShowData, setSearchToShowData] = useState(false);
  const [searchDataOnNextSec, setSearchDataOnNextSec] = useState(false);
  const [selectedEmpIds, setSelectedEmpIds] = useState([]);
  const CloseModalhandle = () => {
    props.setActiveModalInBtnTxtComp(null);
    setFormValues({});
  };
  const filterFunction = (e) => {
    const currentInput = e.target.value;
    setSearchValue(currentInput);

    const term = currentInput.trim().toLowerCase();
    const data = employees.filter((emp) =>
      emp.name.toLowerCase().includes(term),
    );
    setFilteredEmployees(data);
  };
  return (
    <Modal
      size="xl"
      show={true}
      onHide={props.setShowPolicyPlannerModal}
      backdrop="static"
      keyboard={false}
      dialogClassName="rounded-lg max-h-auto"
      contentClassName="rounded-xl overflow-hidden max-h-auto"
    >
      <Modal.Header className="bg-white">
        <Modal.Title className="text-lg font-bold text-[22px]">
          Select Employees
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-3 h-auto">
        <p className="text-[#460BA5] font-semibold">Filters</p>
        <div className="grid mt-3 gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white w-[100%] flex flex-col items-between justify-center">
            <label htmlFor="Employee">Employee</label>
            <SelectRefresh
              arr={employees}
              mainContext="Employee"
              disable={false}
            />
          </div>
          <div className="bg-white w-[100%] flex flex-col items-between justify-center">
            <label htmlFor="Location">Location</label>
            <Select2 mainContext="Location" disable={false} arr={["Lahore"]} />
          </div>
          <div className="bg-white w-[100%] flex flex-col items-between justify-center">
            <label htmlFor="Branch">Branch</label>
            <Select2 mainContext="Location" disable={true} arr={["Lahore"]} />
          </div>
          <div className="bg-white w-[100%] flex flex-col items-between justify-center">
            <label htmlFor="Designation">Designation</label>
            <Select2
              mainContext="Designation"
              disable={false}
              arr={["Manager", "Head", "CEO", "Executive"]}
            />
          </div>
          <div className="bg-white w-[100%] flex flex-col items-between justify-center">
            <label htmlFor="Department">Department</label>
            <SelectRefresh2
              arr={[
                { id: "1", departments: "Production" },
                { id: "2", departments: "Research and Development" },
                { id: "3", departments: "Marketing" },
                { id: "4", departments: "Finance" },
                { id: "5", departments: "IT" },
                { id: "6", departments: "Admin" },
                { id: "7", departments: "HR/Admin" },
                { id: "8", departments: "Manager" },
                { id: "9", departments: "Support" },
                { id: "10", departments: "Purchasing" },
              ]}
              mainContext="Employee"
              disable={false}
            />
          </div>
          <div>
            <label htmlFor="Grade">Grade</label>
            <Select2
              mainContext="Employee Grade"
              disable={false}
              arr={["Select Employee Grade", "N/A"]}
            />
          </div>
          <div>
            <label htmlFor="EmploymentType">Employment Type</label>
            <Select2
              mainContext="Employment Type"
              disable={false}
              arr={[
                "Contractual",
                "Permanent",
                "Daily Wager",
                "Piece Rated",
                "Management Trainee",
              ]}
            />
          </div>
          <div>
            <label htmlFor="Group">Group Type</label>
            <Select2
              mainContext="Group"
              disable={true}
              arr={[
                "Contractual",
                "Permanent",
                "Daily Wager",
                "Piece Rated",
                "Management Trainee",
              ]}
            />
          </div>
          <div>
            <label htmlFor="Gender">Gender</label>
            <Select2
              mainContext="Gender"
              disable={false}
              arr={["Male", "Female", "Other"]}
            />
          </div>
          <div>
            <label htmlFor="EmployeeType">Employee Type</label>
            <Select2
              mainContext="Employee Type"
              disable={false}
              arr={["Field", "Non-Field"]}
            />
          </div>
        </div>
        <div className="flex gap-3 justify-center items-center mt-[15px]">
          <button
            className="w-[100px] px-2 text-[14px] h-[30px] flex justify-around items-center rounded-lg bg-[#5CB85C] text-white"
            onClick={() => {
              setSearchToShowData(true);
              setSearchDataOnNextSec(false);
            }}
          >
            <FontAwesomeIcon icon={faSearch} /> Search
          </button>
          <button className="w-[100px] px-2 text-[14px] h-[30px] flex justify-around items-center rounded-lg bg-[#D9534F] text-white cursor-pointer">
            <FontAwesomeIcon icon={faSyncAlt} /> Reset
          </button>
        </div>

        <div className="grid grid-cols-2 mt-[25px] gap-3 p-2">
          <div
            className={`${searchToShowData ? "h-auto" : "h-[160px]"} border-1 border-[#CCCCCC] p-2`}
          >
            <div className="flex justify-between flex-row">
              <p>
                <span className="font-bold">Unselected </span> Employees{" "}
              </p>
              <div className="flex gap-2">
                <div
                  className="h-[25px] p-2 rounded-lg cursor-pointer bg-[#F0F0F0] flex justify-center items-center"
                  onClick={() => {
                    setSearchDataOnNextSec(true);
                    setSearchToShowData(false);
                  }}
                >
                  <FontAwesomeIcon
                    style={{ height: "14px" }}
                    icon={faAnglesRight}
                  />
                </div>
                <div
                  className="h-[25px] p-2 rounded-lg cursor-pointer bg-[#F0F0F0] flex justify-center items-center"
                  onClick={() => {
                    setSearchDataOnNextSec(true);
                    setSearchToShowData(false);
                  }}
                >
                  <FontAwesomeIcon
                    style={{ height: "14px" }}
                    icon={faAngleRight}
                  />
                </div>
              </div>
            </div>
            {searchToShowData && (
              <div className="mt-[50px]">
                <input
                  type="text"
                  placeholder="Search"
                  className="border-1 h-[40px] border-[#CCCCCC] w-full p-1"
                  value={searchValue}
                  onChange={(e) => filterFunction(e)}
                />
              </div>
            )}
            <div
              className={`h-[450px] ${searchToShowData || searchDataOnNextSec ? "overflow-y-auto" : "overflow-y-none"} mt-[30px] grid p-2 gap-2 grid-cols-2`}
            >
              {searchToShowData && (
                <>
                  {filteredEmployees.map((e) => {
                    return (
                      <div className="border-1 h-[100px] border-[#CCCCCC] rounded-lg shadow-lg flex gap-2 p-2 items-center justify-start">
                        {/* image div */}
                        <div className="h-[60px] w-[60px] rounded-[50%] flex items-center justify-center border-1 border-[#44C444]">
                          <img
                            className="h-[50px] w-[40px]"
                            src={PersonImage}
                            alt="#"
                          />
                        </div>
                        {/* text sec div */}
                        <div>
                          <p className="font-bold text-[14px]">{e.name}</p>
                          <p className="text-[12px] font-semibold">
                            {e.employeeId}
                          </p>
                          <p className="text-[12px]">{e.designation}</p>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </div>
          <div
            className={`${searchDataOnNextSec ? "h-auto" : "h-[160px]"} border-1 border-[#CCCCCC] p-2`}
          >
            <div className="flex justify-between flex-row">
              <p>
                <span className="font-bold">Selected </span> Employees{" "}
              </p>
              <div className="flex gap-2">
                <div
                  className="h-[25px] p-2 rounded-lg cursor-pointer bg-[#F0F0F0] flex justify-center items-center"
                  onClick={() => {
                    setSearchDataOnNextSec(false);
                    setSearchToShowData(true);
                  }}
                >
                  <FontAwesomeIcon
                    style={{ height: "14px" }}
                    icon={faAngleLeft}
                  />
                </div>
              </div>
            </div>
            {searchDataOnNextSec && (
              <div className="mt-[50px]">
                <input
                  type="text"
                  placeholder="Search"
                  className="border-1 h-[40px] border-[#CCCCCC] w-full p-1"
                  value={searchValue}
                  onChange={(e) => filterFunction(e)}
                />
              </div>
            )}
            <div
              className={`h-[450px] ${searchToShowData || searchDataOnNextSec ? "overflow-y-auto" : "overflow-y-none"} mt-[30px] grid p-2 gap-3 grid-cols-2`}
            >
              {searchDataOnNextSec && (
                <>
                  {filteredEmployees.map((e) => {
                    const isSelected = selectedEmpIds.includes(e.id);

                    return (
                      <div
                        className={`border h-[100px] rounded-lg shadow-lg flex gap-2 p-2 items-center justify-start cursor-grab transition-all duration-200 ${
                          isSelected
                            ? "bg-[#DFF0D8] border-[#DFF0D8] text-[#508550] shadow-md scale-[1.01]"
                            : "bg-white border-gray-200 text-gray-800 hover:border-purple-300"
                        }`}
                        onClick={() => {
                          setSelectedEmpIds((prev) =>
                            prev.includes(e.id)
                              ? prev.filter((id) => id !== e.id)
                              : [...prev, e.id],
                          );
                        }}
                        key={e.id}
                      >
                        {/* Image div */}
                        <div className="h-[60px] w-[60px] rounded-full flex items-center justify-center border-1 border-[#44C444]">
                          <img
                            className="h-[50px] w-[40px]"
                            src={PersonImage}
                            alt="Employee"
                          />
                        </div>

                        {/* Text section */}
                        <div>
                          <p className="font-bold text-[14px]">{e.name}</p>
                          <p className="text-[12px] font-semibold">
                            {e.employeeId}
                          </p>
                          <p className="text-[12px]">{e.designation}</p>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="bg-gray-50 border-t border-gray-200">
        <button
          type="button"
          className="text-white border border-[#E05D6F] bg-[#5CB85C] rounded-[14px] px-3 py-2 flex font-semibold gap-[10px] items-center"
        >
          <FontAwesomeIcon icon={faCheck} />
          Save
        </button>
        <button
          type="button"
          className="text-white border border-[#E05D6F] bg-[#E05D6F] font-semibold rounded-[14px] px-3 py-2 flex gap-[10px] items-center"
          onClick={() => props.setShowAddModalOnAddClick(false)}
        >
          <FontAwesomeIcon icon={faXmark} />
          Cancel
        </button>
      </Modal.Footer>
    </Modal>
  );
}
const INITIAL_SLABS = [
  {
    id: 1,
    description:
      "If a person is absent for minimum of 1 days . Per Day Salary ( Deduction of Percentage 100 of (Formula) Per Day Salary ) will be deducted from salary after every 1 times.",
    min: 1,
    max: "",
    deductionType: "Per Day Salary",
  },
];

// Small round outlined icon button used in the Action column
function ActionIcon({ icon, color, title, onClick }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="h-[22px] w-[22px] rounded-full border-2 flex items-center justify-center text-[10px] bg-white"
      style={{ borderColor: color, color }}
    >
      <FontAwesomeIcon icon={icon} />
    </button>
  );
}
export function AbsentPolicyEditModal({ show, onHide, onSave }) {
  const [name, setName] = useState("Absent");
  const [noDeduct, setNoDeduct] = useState(false);
  const [description, setDescription] = useState("");
  const [slabs, setSlabs] = useState(INITIAL_SLABS);
  const [showEditSlabModal,setShowEditSlabModal] = useState(false);
  let [activeModalInBtnTxtComp,setActiveModalInBtnTxtComp] = useState(null);
  

  // Remove one slab by id (cross icon)
  const handleDelete = (id) => {
    setSlabs((prev) => prev.filter((slab) => slab.id !== id));
  };

  const handleSave = () => {
    if (onSave) onSave({ name, noDeduct, description, slabs });
    onHide();
  };

  const hasSlabs = slabs.length > 0;

  return (
    <Modal
      size="xl"
      show={show}
      onHide={onHide}
      backdrop="static"
      keyboard={false}
      centered
      contentClassName="rounded-xl overflow-hidden"
    >
      <Modal.Header className="bg-white py-2">
        <Modal.Title className="text-[#5A6770] text-xl">
          <span className="font-bold">Absent Policy</span>
          <span className="font-normal">Edit</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-3">
        {/* Name */}
        <div className="flex items-center bg-[#F9F9F9] p-3">
          <label className="w-[40%] text-[13px] font-bold text-[#5A6770]">
            Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-[60%] border border-gray-200 bg-white px-3 py-2 text-[#5A6770] outline-none"
          />
        </div>

        {/* Checkbox */}
        <div className="flex items-center p-3">
          <label className="w-[40%] text-[13px] font-bold text-[#5A6770]">
            Do not deduct Leave quota if available quota is less than 1
          </label>
          <input
            type="checkbox"
            checked={noDeduct}
            onChange={(e) => setNoDeduct(e.target.checked)}
            className="h-[18px] w-[18px]"
          />
        </div>

        {/* Description */}
        <div className="flex items-start p-3 bg-[#F9F9F9]">
          <label className="w-[40%] text-[13px] font-bold text-[#5A6770]">
            Description:
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-[60%] border border-gray-200 bg-white px-3 py-2 outline-none"
          />
        </div>

        {/* Slabs header */}
        <div className="flex items-center justify-between border-b border-gray-300 pb-3 mt-5">
          <h6 className="m-0 font-bold text-[#333]">
            <FontAwesomeIcon icon={faList} className="mr-3" />
            Slabs
          </h6>
          <button
            type="button"
            className="bg-[#4A0AA8] text-white text-[13px] font-semibold rounded-lg px-4 py-2 flex items-center gap-2"
          onClick={() =>setActiveModalInBtnTxtComp('createSlab')}>
            <FontAwesomeIcon icon={faPlus} />
            Create
          </button>
        </div>

        {/* Slabs table OR empty state */}
        {hasSlabs ? (
          <table className="w-full text-[#5A6770] text-[13px] mt-2">
            <thead>
              <tr className="font-bold text-[14px] border-b border-gray-200">
                <th className="p-3 w-[38%]">Description</th>
                <th className="p-3">Min</th>
                <th className="p-3">Max</th>
                <th className="p-3">Deduction Type</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {slabs.map((slab) => (
                <tr key={slab.id} className="bg-[#F9F9F9] align-middle">
                  <td className="p-3 text-[12px]">{slab.description}</td>
                  <td className="p-3">{slab.min}</td>
                  <td className="p-3">{slab.max}</td>
                  <td className="p-3">{slab.deductionType}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <ActionIcon icon={faPen} color="#5CB85C" title="Edit" onClick={() =>{setShowEditSlabModal(true);
                      setActiveModalInBtnTxtComp('editBtn')
                      }} />
                      <ActionIcon icon={faEye} color="#4A0AA8" title="View" onClick={() =>{
                      setActiveModalInBtnTxtComp('viewBtn')
                      }} />
                      <ActionIcon
                        icon={faXmark}
                        color="#E05D6F"
                        title="Delete"
                        onClick={() => handleDelete(slab.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="mt-4 bg-[#E8F5E9] border-l-4 border-[#5CB85C] text-[#5CB85C] font-bold text-center text-[13px] py-3">
            No Records Found!
          </div>
        )}
        {showEditSlabModal && <><CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp} showEditSlabModal = {showEditSlabModal} setShowEditSlabModal={setShowEditSlabModal}  dataOfForm={[{lbl:'Min Days',field:'number',required:true,disbale:false},{lbl:'Max Days',field:'text',required:false,disbale:false},{lbl:'Deduction Type',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false}]} /></>}

        {activeModalInBtnTxtComp == 'viewBtn' && <><CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp} dataOfForm={[{lbl:'Min Days',field:'number',required:false,disbale:true},{lbl:'Max Days',field:'text',required:false,disbale:true},{lbl:'Deduction Type',field:'select',required:false,disbale:true},{lbl:'Description',field:'textArea',required:false,disbale:false}]} /></>}

         {activeModalInBtnTxtComp == 'createSlab' && <><CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp} dataOfForm={[{lbl:'Min Days',field:'text',required:true,disbale:false},{lbl:'Max Days',field:'text',required:false,disbale:false},{lbl:'Deduction Type',field:'select',required:true,disbale:false},{lbl:'FallBack Type',field:'select',required:false,disbale:false}]} /></>}
      </Modal.Body>

      <Modal.Footer className="bg-gray-50 border-t border-gray-200 justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={!hasSlabs}
          className={`text-white text-[13px] font-semibold bg-[#5CB85C] rounded-md px-3 py-2 flex items-center gap-2 ${
            hasSlabs ? "" : "opacity-60 cursor-not-allowed"
          }`}
        >
          <FontAwesomeIcon icon={faCheck} />
          Save
        </button>
        <button
          type="button"
          onClick={onHide}
          className="text-white text-[13px] font-semibold bg-[#E05D6F] rounded-md px-3 py-2 flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faXmark} />
          Cancel
        </button>
      </Modal.Footer>
    </Modal>
  );
}
export function AbsentPolicyEditModal2(props) {
  const [formValues, setFormValues] = useState({
    name: "Absent",
    quota: false,
    description: "",
  });

  const [slabs, setSlabs] = useState([
    {
      id: 1,
      description:
        "If a person is absent for minimum of 1 days. Per Day Salary (Deduction of Percentage 100 of (Formula) Per Day Salary) will be deducted from salary after every 1 times.",
      min: 1,
      max: "",
      deductionType: "Per Day Salary",
    },
  ]);

  const [editingSlab, setEditingSlab] = useState(null);

  // Handle input changes
  const handleChange = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Close modal
  const closeModal = () => {
    props.setActiveModalInBtnTxtComp(null);
  };

  // Create new slab
  const handleCreateSlab = () => {
    const newSlab = {
      id: Date.now(),
      description: "",
      min: "",
      max: "",
      deductionType: "Per Day Salary",
    };

    setSlabs((prev) => [...prev, newSlab]);
    setEditingSlab(newSlab.id);
  };

  // Delete slab
  const handleDeleteSlab = (id) => {
    setSlabs((prev) => prev.filter((slab) => slab.id !== id));
  };

  // Update slab
  const handleSlabChange = (id, field, value) => {
    setSlabs((prev) =>
      prev.map((slab) =>
        slab.id === id ? { ...slab, [field]: value } : slab
      )
    );
  };

  // Save form
  const handleSave = (e) => {
    e.preventDefault();

    const completeData = {
      ...formValues,
      slabs,
    };

    console.log("Absent Policy Data:", completeData);

    if (props.onSubmit) {
      props.onSubmit(completeData);
    }

    closeModal();
  };

  return (
    <Modal
      size="xl"
      show={props.activeModalInBtnTxtComp !== null}
      onHide={closeModal}
      centered
      backdrop="static"
      keyboard={false}
      dialogClassName="absent-policy-dialog"
      contentClassName="rounded-xl overflow-hidden"
    >
      {/* Modal Header */}
      <Modal.Header className="bg-white px-4 py-3 border-bottom">
        <Modal.Title className="text-[20px] font-semibold text-[#526574]">
          Absent Policy Edit
        </Modal.Title>
      </Modal.Header>

      <form onSubmit={handleSave}>
        <Modal.Body className="p-2">

          {/* Name */}
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-gray-50 p-3">
            <label className="w-full sm:w-[40%] text-[13px] font-semibold text-[#666]">
              Name <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              required
              value={formValues.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="w-full sm:w-[60%] h-[35px] border border-gray-300 bg-white px-3 outline-none text-sm"
            />
          </div>

          {/* Leave Quota Checkbox */}
          <div className="flex flex-col sm:flex-row items-center gap-3 p-3">
            <label className="w-full sm:w-[40%] text-[12px] font-semibold text-[#666]">
              Do not deduct Leave quota if available quota is less than 1
            </label>

            <div className="w-full sm:w-[60%]">
              <input
                type="checkbox"
                checked={formValues.quota}
                onChange={(e) =>
                  handleChange("quota", e.target.checked)
                }
                className="h-[18px] w-[18px] cursor-pointer accent-[#460BA5]"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col sm:flex-row items-center gap-3 p-3">
            <label className="w-full sm:w-[40%] text-[13px] font-semibold text-[#666]">
              Description:
            </label>

            <textarea
              rows={3}
              value={formValues.description}
              onChange={(e) =>
                handleChange("description", e.target.value)
              }
              className="w-full sm:w-[60%] border border-gray-300 bg-white p-2 outline-none text-sm resize-none"
            />
          </div>

          {/* Slabs Heading */}
          <div className="flex justify-between items-center border-b border-gray-300 mt-5 pb-3 px-1">
            <h5 className="text-[16px] font-semibold text-[#343844] flex items-center gap-2 m-0">
              <FontAwesomeIcon icon={faList} />
              Slabs
            </h5>

            <button
              type="button"
              onClick={handleCreateSlab}
              className="bg-[#460BA5] hover:bg-[#35077f] text-white rounded-lg px-3 py-2 text-[13px] font-semibold flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faPlus} />
              Create
            </button>
          </div>

          {/* Slabs Table */}
          <div className="overflow-x-auto mt-3">
            <table className="w-full min-w-[750px] text-left border-collapse">

              <thead>
                <tr className="text-[#667680] text-sm border-b border-gray-300">
                  <th className="p-3 w-[40%]">Description</th>
                  <th className="p-3">Min</th>
                  <th className="p-3">Max</th>
                  <th className="p-3">Deduction Type</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {slabs.map((slab) => (
                  <tr
                    key={slab.id}
                    className="bg-[#F9F9F9] text-[#666] text-[12px] border-b border-gray-100"
                  >
                    {/* Description */}
                    <td className="p-3">
                      {editingSlab === slab.id ? (
                        <textarea
                          value={slab.description}
                          onChange={(e) =>
                            handleSlabChange(
                              slab.id,
                              "description",
                              e.target.value
                            )
                          }
                          className="w-full border border-gray-300 p-2 outline-none"
                        />
                      ) : (
                        slab.description
                      )}
                    </td>

                    {/* Min */}
                    <td className="p-3">
                      {editingSlab === slab.id ? (
                        <input
                          type="number"
                          value={slab.min}
                          onChange={(e) =>
                            handleSlabChange(
                              slab.id,
                              "min",
                              e.target.value
                            )
                          }
                          className="w-16 border border-gray-300 p-1"
                        />
                      ) : (
                        slab.min
                      )}
                    </td>

                    {/* Max */}
                    <td className="p-3">
                      {editingSlab === slab.id ? (
                        <input
                          type="number"
                          value={slab.max}
                          onChange={(e) =>
                            handleSlabChange(
                              slab.id,
                              "max",
                              e.target.value
                            )
                          }
                          className="w-16 border border-gray-300 p-1"
                        />
                      ) : (
                        slab.max
                      )}
                    </td>

                    {/* Deduction Type */}
                    <td className="p-3">
                      {editingSlab === slab.id ? (
                        <select
                          value={slab.deductionType}
                          onChange={(e) =>
                            handleSlabChange(
                              slab.id,
                              "deductionType",
                              e.target.value
                            )
                          }
                          className="border border-gray-300 p-1 bg-white"
                        >
                          <option value="Per Day Salary">
                            Per Day Salary
                          </option>
                          <option value="Fixed Amount">
                            Fixed Amount
                          </option>
                          <option value="Percentage">
                            Percentage
                          </option>
                        </select>
                      ) : (
                        slab.deductionType
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-3">
                      <div className="flex justify-center items-center gap-1">

                        {/* Edit / Save */}
                        <button
                          type="button"
                          onClick={() =>
                            setEditingSlab(
                              editingSlab === slab.id ? null : slab.id
                            )
                          }
                          className="h-[21px] w-[21px] rounded-full border-[3px] border-[#5CB85C] text-[#5CB85C] flex items-center justify-center"
                          title="Edit"
                        >
                          <FontAwesomeIcon
                            icon={editingSlab === slab.id ? faCheck : faPen}
                            className="text-[10px]"
                          />
                        </button>

                        {/* View */}
                        <button
                          type="button"
                          onClick={() => props.onViewSlab?.(slab)}
                          className="h-[21px] w-[21px] rounded-full border-[3px] border-[#460BA5] text-[#460BA5] flex items-center justify-center"
                          title="View"
                        >
                          <FontAwesomeIcon
                            icon={faEye}
                            className="text-[10px]"
                          />
                        </button>

                        {/* Delete */}
                        <button
                          type="button"
                          onClick={() => handleDeleteSlab(slab.id)}
                          className="h-[21px] w-[21px] rounded-full border-[3px] border-[#E74C4C] text-[#E74C4C] flex items-center justify-center"
                          title="Delete"
                        >
                          <FontAwesomeIcon
                            icon={faXmark}
                            className="text-[10px]"
                          />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </Modal.Body>

        {/* Modal Footer */}
        <Modal.Footer className="bg-gray-50 border-t border-gray-200 px-4 py-3">

          <button
            type="submit"
            className="bg-[#5CB85C] hover:bg-[#449D44] text-white rounded-lg px-3 py-2 text-[13px] font-semibold flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faCheck} />
            Save
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="bg-[#E05D6F] hover:bg-[#CF4659] text-white rounded-lg px-3 py-2 text-[13px] font-semibold flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faXmark} />
            Cancel
          </button>

        </Modal.Footer>
      </form>
    </Modal>
  );
}