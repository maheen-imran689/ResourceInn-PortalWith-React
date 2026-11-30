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
  faBriefcase,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";

import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";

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
                  {" "}
                  <FontAwesomeIcon icon={faPerson} /> Criteria
                </h6>
                <button
                  className="bg-[#460BA5] text-white rounded-lg p-[10px] text-[14px] w-auto"
                  onClick={() => setAddBtn(!addBtn)}
                >
                  {" "}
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
            </span>{" "}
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
        show={props.activeModalInBtnTxtComp !== null}
        onHide={CloseMOdalhandle}
        onEntered={() => setMapReady(true)}
        onExited={() => setMapReady(false)}
        backdrop="static"
        keyboard={false}
        dialogClassName="rounded-lg"
        contentClassName="rounded-xl overflow-hidden"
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
                                              : "hkjds"}
            </span>

            <span className="font-thin ms-2">
              {props.activeModalInBtnTxtComp == "Grades2"
                ? "Allocate"
                : props.activeModalInBtnTxtComp == "AssetsImportBtn" ||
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
            <Button
              type="submit"
              className="text-white border border-[#5CB85C] bg-[#5CB85C] flex gap-[10px] items-center"
            >
              <FontAwesomeIcon className="text-[14px]" icon={faCheck} />
              Save
            </Button>
            <Button
              type="button"
              className="border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
              onClick={CloseMOdalhandle}
            >
              <FontAwesomeIcon className="text-[14px]" icon={faXmark} />
              Cancel
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </>
  );
}

export function PolicyCreateModal(props) {
  const [formValues, setFormValues] = useState({});
  let [openNextModel,setOpenNextModel] = useState(false);
  const [showHiddenAbsentMenu,setShowHiddenAbsentMenu] = useState(false);
  const [isDaily, setIsDaily] = useState(false);
   const [showHiddenLateArrivalsMenu,setShowHiddenLateArrivalsMenu] = useState(false);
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
                  flex justify-center items-center ${openNextModel?'text-white bg-[#460BA5]':'text-black bg-white'}
                  absolute left-1/2 -translate-x-1/2 -top-[15px]`}
            >
              2
            </div>
            <div
              className={`h-[30px] w-[30px] border border-black rounded-full 
                  flex justify-center items-center ${openNextModel?'text-white bg-[#460BA5]':'text-black bg-white'} 
                  absolute left-[75%] -translate-x-1/2 -top-[15px]`}
            >
              3
            </div>
          </div>
          {openNextModel  ? <>
          <div className="relative p-[10px] rounded-sm flex flex-col sm:justify-between gap-2 w-full sm:items-center">
            <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                <label htmlFor="Name">Name</label>
                <input type="text" className="bg-gray-100 w-[70%] border-1 border-gray-300" />
            </div>
            <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                <label htmlFor="Name">Applicable From</label>
                <input type="date" className="bg-gray-100 w-[70%] border-1 border-gray-300" />
            </div>
             <div className="w-[100%] h-[60px] justify-between odd:bg-gray-50 p-2 flex">
                <label htmlFor="Name">End Date</label>
                <input type="date" className="bg-gray-100 w-[70%] border-1 border-gray-300" />
            </div>
             <div className="w-[100%] h-[30px] justify-between p-2 odd:bg-gray-50 flex items-center">
                <label htmlFor="Name">All Employees</label>
                <input type="checkbox" className="bg-gray-100 w-[70%] border-1 border-gray-300 -translate-x-4 sm:-translate-x-30 md:-translate-x-80" />
            </div>
            <div className="odd:bg-gray-50 w-[100%] h-auto border-l-2 border-l-[#666666]" onClick={()=>{setShowHiddenAbsentMenu(!showHiddenAbsentMenu);
              setShowHiddenLateArrivalsMenu(false);
            }}>
               <h6 className="font-bold p-2 hover:translate-x-4">Absent Policy Details</h6> 
                </div>
               {showHiddenAbsentMenu && <> 
                  <div className="h-[60vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                    <h6 className="text-black mt-3 border-b border-gray-200 pb-2"> <FontAwesomeIcon icon={faFileLines} />  Policy</h6>
                    <div className="flex flex-col gap-2">        
                       <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                <label htmlFor="Name">Name</label>
                <input type="text" className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1" disabled={true} placeholder="Absent"/>
            </div>
            <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                <label htmlFor="Name">Description</label>
                <textarea className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1" disabled={true} placeholder="Absent"></textarea>
                
            </div>
            <h6 className="text-black mt-3 border-b border-gray-200 pb-2"> <FontAwesomeIcon icon={faList} />  Slabs</h6>
            <div className="flex text-[#616F77] justify-evenly">
            <p className="font-bold">Description</p>
            <p className="font-bold">Min</p>
            <p className="font-bold">Max</p>
            <p className="font-bold">Deduction</p>
            </div>
            <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
              <p className="w-[260px]">If a person is absent for minimum of 1 days . Per Day Salary ( Deduction of Percentage 100 of (Formula) Per Day Salary ) will be deducted from salary after every 1 times.</p>
              <p>1</p>
              <p> </p>
              <p className="w-[160px]">Deduction of Percentage 100 of (Formula) Per Day Salary</p>

            </div>
           </div>
                  </div>
               </>
               }
                <div className="bg-gray-50 w-[100%] h-auto border-l-2 border-l-[#666666]" onClick={()=>{setShowHiddenLateArrivalsMenu(!showHiddenLateArrivalsMenu);
                  setShowHiddenAbsentMenu(false);
                }}>
               <h6 className="font-bold p-2 hover:translate-x-4">Late Arrivals Policy Details</h6> 
                </div>
               {showHiddenLateArrivalsMenu && <> 
                  <div className="h-[80vh] border-1 border-gray-200 w-[100%] left-0 p-4">
                    <h6 className="text-black mt-3 border-b border-gray-200 pb-2"> <FontAwesomeIcon icon={faFileLines} />  Policy</h6>
                    <div className="flex flex-col gap-2">        
                       <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                <label htmlFor="Name">Name</label>
                <input type="text" className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1" disabled={true} placeholder="Late"/>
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
                <input type="text" className="bg-gray-100 h-[50px] w-[70%] border-1 border-gray-300 cursor-not-allowed p-1" disabled={true} />
            </div>
             <div className="w-[100%] h-[60px] items-center justify-between odd:bg-gray-50 p-3 flex">
                <label htmlFor="Name">Description</label>
                <textarea className="bg-gray-100 w-[70%] border-1 border-gray-300 cursor-not-allowed p-1" disabled={true}></textarea>
            </div>
            <h6 className="text-black mt-3 border-b border-gray-200 pb-2"> <FontAwesomeIcon icon={faList} />  Slabs</h6>
            <div className="flex text-[#616F77] justify-evenly">
            <p className="font-bold">Description</p>
            <p className="font-bold">From Minutes</p>
            <p className="font-bold">To Minutes	</p>
            <p className="font-bold">Min</p>
            <p className="font-bold">Max</p>
            <p className="font-bold">Repeat</p>
            <p className="font-bold">Deduction</p>
            </div>
            <div className="flex text-[#616F77] justify-evenly bg-[#F9F9F9] text-[15px] hover:shadow-lg h-auto p-1">
              <p className="text-start w-[180px]">If a person is late for minimum of 3 days for 16 minutes.Per Day Salary ( Deduction of Percentage 100 of (Formula) Per Day Salary ) will be deducted from salary after every 3 times.</p>
              <p>16</p>
              <p> </p>
              <p>3</p>
              <p> </p>
              <p>Every 3 </p>
              <p className="w-[100px]">	Deduction of Percentage 100 of (Formula) Per Day Salary</p>

            </div>
           </div>
                  </div>
               </>

               }
          
          </div>
          </> :<>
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
          ))}</>}
        </Modal.Body>
        <Modal.Footer className="bg-gray-50 border-t border-gray-200">
          <button
            type="button"
            className="text-white border border-[#5CB85C] bg-[#7635DC] rounded-md px-3 py-2 flex gap-[10px] items-center" onClick={()=>setOpenNextModel(true)}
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
        </Modal.Footer>
      </form>
    </Modal>
  );
}
