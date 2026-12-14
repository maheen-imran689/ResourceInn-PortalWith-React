import {useState} from 'react';
import { SelectRefresh, Select, SelectRefresh2, Select2 } from "./Select";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { employees } from "./TableForEmployees";
import Table from "react-bootstrap/Table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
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

const INITIAL_SLABS = [
  {
    id: 1,
    description:
    "If a person is absent for minimum of 1 days. Per Day Salary will be deducted from salary after every 1 time.",
    min: 1,
    max: "",
    deductionType: "Per Day Salary",
    fallbackType: "",
  },
];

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

export function AbsentPolicyEditModal({ show, onHide, onSave,value}) {
  const [name, setName] = useState("Absent");
  const [noDeduct, setNoDeduct] = useState(false);
  const [description, setDescription] = useState("");

  const [slabs, setSlabs] = useState(() =>
    INITIAL_SLABS.map((slab) => ({ ...slab }))
  );

  // Controls which operation the reusable modal performs.
  const [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp] =
    useState(null);

  // Stores the slab currently being edited or viewed.
  const [selectedSlab, setSelectedSlab] = useState(null);

  // Open Create modal.
  const handleCreateSlab = () => {
    setSelectedSlab(null);
    setActiveModalInBtnTxtComp("createSlab");
  };

  // Open Edit modal for the selected record.
  const handleEditSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("editBtn");
  };

  // Open View modal for the selected record.
  const handleViewSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("viewBtn");
  };

  // Delete a particular slab.
  const handleDelete = (id) => {
    setSlabs((prev) =>
      prev.filter((slab) => slab.id !== id)
    );
  };

  // This function receives values from CreateFormModals.
  const handleSlabSave = (formValues) => {
    const newSlabData = {
      id: selectedSlab?.id ?? Date.now(),

      min: formValues["Min Days"],
      max: formValues["Max Days"],
      deductionType: formValues["Deduction Type"],
      description: formValues["Description"] || "",
      fallbackType: formValues["FallBack Type"] || "",
    };

    if (activeModalInBtnTxtComp === "createSlab") {
      // Add a new slab to the existing records.
      setSlabs((prev) => [...prev, newSlabData]);
    }

    if (activeModalInBtnTxtComp === "editBtn") {
      // Update only the selected slab.
      setSlabs((prev) =>
        prev.map((slab) =>
          slab.id === selectedSlab.id
            ? newSlabData
            : slab
        )
      );
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        name,
        noDeduct,
        description,
        slabs,
      });
    }

    onHide();
  };

  const hasSlabs = slabs.length > 0;

  // Values displayed in the reusable form.
  const slabInitialValues = selectedSlab
    ? {
        "Min Days": selectedSlab.min ?? "",
        "Max Days": selectedSlab.max ?? "",
        "Deduction Type": selectedSlab.deductionType ?? "",
        Description: selectedSlab.description ?? "",
        "FallBack Type": selectedSlab.fallbackType ?? "",
      }
    : {
        "Min Days": "",
        "Max Days": "",
        "Deduction Type": "",
        Description: "",
        "FallBack Type": "",
      };

  const slabFields = [
    {
      lbl: "Min Days",
      field: "number",
      required: true,
      disable: false,
    },
    {
      lbl: "Max Days",
      field: "number",
      required: false,
      disable: false,
    },
    {
      lbl: "Deduction Type",
      field: "select",
      required: true,
      disable: false,
      options: ["Per Day Salary"],
    },
    {
      lbl: "Description",
      field: "textArea",
      required: false,
      disable: false,
    },
    {
      lbl: "FallBack Type",
      field: "select",
      required: false,
      disable: false,
      options: ["Per Day Salary"],
    },
  ];

  return (
    <>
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
            <span className="font-normal ml-2">{value == 'absent'?'Create':'Edit'}</span>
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

          {/* Slabs heading */}
          <div className="flex items-center justify-between border-b border-gray-300 pb-3 mt-5">
            <h6 className="m-0 font-bold text-[#333]">
              <FontAwesomeIcon icon={faList} className="mr-3" />
              Slabs
            </h6>

            <button
              type="button"
              onClick={handleCreateSlab}
              className="bg-[#4A0AA8] text-white text-[13px] font-semibold rounded-lg px-4 py-2 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faPlus} />
              Create
            </button>
          </div>

          {/* Slabs table */}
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
                  <tr
                    key={slab.id}
                    className="bg-[#F9F9F9] align-middle"
                  >
                    <td className="p-3 text-[12px]">
                      {slab.description}
                    </td>

                    <td className="p-3">{slab.min}</td>
                    <td className="p-3">{slab.max}</td>
                    <td className="p-3">{slab.deductionType}</td>

                    <td className="p-3">
                      <div className="flex gap-1">
                        <ActionIcon
                          icon={faPen}
                          color="#5CB85C"
                          title="Edit"
                          onClick={() => handleEditSlab(slab)}
                        />

                        <ActionIcon
                          icon={faEye}
                          color="#4A0AA8"
                          title="View"
                          onClick={() => handleViewSlab(slab)}
                        />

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

      {/* One reusable modal for Create, Edit, and View */}
      {activeModalInBtnTxtComp !== null && (
        <CreateFormModals
          key={`${activeModalInBtnTxtComp}-${selectedSlab?.id ?? "new"}`}
          activeModalInBtnTxtComp={activeModalInBtnTxtComp}
          setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
          initialValues={slabInitialValues}
          dataOfForm={slabFields}
          onSave={handleSlabSave}
        />
      )}
    </>
  );
}
export function AbsentPolicyViewModal({ show, onHide, onSave }) {
  const [name, setName] = useState("Absent");
  const [noDeduct, setNoDeduct] = useState(false);
  const [description, setDescription] = useState("");

  const [slabs, setSlabs] = useState(() =>
    INITIAL_SLABS.map((slab) => ({ ...slab }))
  );

  // Controls which operation the reusable modal performs.
  const [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp]=useState(null);

  // Stores the slab currently being edited or viewed.
  const [selectedSlab, setSelectedSlab] = useState(null);

  // Open Create modal.
  const handleCreateSlab = () => {
    setSelectedSlab(null);
    setActiveModalInBtnTxtComp("createSlab");
  };

  // Open Edit modal for the selected record.
  const handleEditSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("editBtn");
  };

  // Open View modal for the selected record.
  const handleViewSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("viewBtn");
  };

  // Delete a particular slab.
  const handleDelete = (id) => {
    setSlabs((prev) =>
      prev.filter((slab) => slab.id !== id)
    );
  };

  // This function receives values from CreateFormModals.
  const handleSlabSave = (formValues) => {
    const newSlabData = {
      id: selectedSlab?.id ?? Date.now(),

      min: formValues["Min Days"],
      max: formValues["Max Days"],
      deductionType: formValues["Deduction Type"],
      description: formValues["Description"] || "",
      fallbackType: formValues["FallBack Type"] || "",
    };

    if (activeModalInBtnTxtComp === "createSlab") {
      // Add a new slab to the existing records.
      setSlabs((prev) => [...prev, newSlabData]);
    }

    if (activeModalInBtnTxtComp === "editBtn") {
      // Update only the selected slab.
      setSlabs((prev) =>
        prev.map((slab) =>
          slab.id === selectedSlab.id
            ? newSlabData
            : slab
        )
      );
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        name,
        noDeduct,
        description,
        slabs,
      });
    }

    onHide();
  };

  const hasSlabs = slabs.length > 0;

  // Values displayed in the reusable form.
  const slabInitialValues = selectedSlab
    ? {
        "Min Days": selectedSlab.min ?? "",
        "Max Days": selectedSlab.max ?? "",
        "Deduction Type": selectedSlab.deductionType ?? "",
        Description: selectedSlab.description ?? "",
        "FallBack Type": selectedSlab.fallbackType ?? "",
      }
    : {
        "Min Days": "",
        "Max Days": "",
        "Deduction Type": "",
        Description: "",
        "FallBack Type": "",
      };

  const slabFields = [
    {
      lbl: "Min Days",
      field: "number",
      required: true,
      disable: false,
    },
    {
      lbl: "Max Days",
      field: "number",
      required: false,
      disable: false,
    },
    {
      lbl: "Deduction Type",
      field: "select",
      required: true,
      disable: false,
      options: ["Per Day Salary"],
    },
    {
      lbl: "Description",
      field: "textArea",
      required: false,
      disable: false,
    },
    {
      lbl: "FallBack Type",
      field: "select",
      required: false,
      disable: false,
      options: ["Per Day Salary"],
    },
  ];

  return (
    <>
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
              disable={true}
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
              disable={true}
            />
          </div>

          {/* Description */}
          <div className="flex items-start p-3 bg-[#F9F9F9]">
            <label className="w-[40%] text-[13px] font-bold text-[#5A6770]">
              Description:
            </label>

            <textarea
              disable={true}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-[60%] border border-gray-200 bg-white px-3 py-2 outline-none"
            />
          </div>

          {/* Slabs heading */}
          <div className="flex items-center justify-between border-b border-gray-300 pb-3 mt-5">
            <h6 className="m-0 font-bold text-[#333]">
              <FontAwesomeIcon icon={faList} className="mr-3" />
              Slabs
            </h6>
           
          </div>
          {/* Slabs table */}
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
                  <tr
                    key={slab.id}
                    className="bg-[#F9F9F9] align-middle"
                  >
                    <td className="p-3 text-[12px]">
                      {slab.description}
                    </td>

                    <td className="p-3">{slab.min}</td>
                    <td className="p-3">{slab.max}</td>
                    <td className="p-3">{slab.deductionType}</td>

                    <td className="p-3">
                      <div className="flex gap-1">
                       
                        <ActionIcon
                          icon={faEye}
                          color="#4A0AA8"
                          title="View"
                          onClick={() => handleViewSlab(slab)}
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
        </Modal.Body>

        <Modal.Footer className="bg-gray-50 border-t border-gray-200 justify-end">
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

      {/* One reusable modal for Create, Edit, and View */}
      {activeModalInBtnTxtComp !== null && (
        <CreateFormModals
          key={`${activeModalInBtnTxtComp}-${selectedSlab?.id ?? "new"}`}
          activeModalInBtnTxtComp={activeModalInBtnTxtComp}
          setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
          initialValues={slabInitialValues}
          dataOfForm={slabFields}
          onSave={handleSlabSave}
        />
      )}
    </>
  );
}
export function CreateFormModals(props) {
  const [formValues, setFormValues] = useState(
    props.initialValues || {}
  );

  const [cstomRadio, setCstomRadio] = useState(false);

  // Update the form whenever a different slab is opened.
  // The parent also gives this component a key for each slab.
  const handleFieldChange = (label, value) => {
    setFormValues((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  const CloseModalHandle = () => {
    props.setActiveModalInBtnTxtComp(null);
  };

  const handleSave = (e) => {
    e.preventDefault();

    // Send the form values to the parent component.
    if (props.onSave) {
      props.onSave(formValues);
    }

    CloseModalHandle();
  };

  const isView = props.activeModalInBtnTxtComp === "viewBtn";

  return (
    <Modal
      size="lg"
      show={props.activeModalInBtnTxtComp !== null}
      onHide={CloseModalHandle}
      backdrop="static"
      centered
      keyboard={false}
      dialogClassName="rounded-lg shadow-lg"
      contentClassName="rounded-xl shadow-lg overflow-hidden"
    >
      <Modal.Header className="bg-white">
        <Modal.Title className="text-lg font-bold text-[22px]">
          <span className="fw-bold">Slab</span>

          <span className="font-thin ms-2">
            {props.activeModalInBtnTxtComp === "createSlab"
              ? "Create"
              : props.activeModalInBtnTxtComp === "editBtn"
              ? "Edit"
              : "View"}
          </span>
        </Modal.Title>
      </Modal.Header>

      <form onSubmit={handleSave}>
        <Modal.Body className="p-3">
          {props.dataOfForm.map((field) => (
            <div
              key={field.lbl}
              className="relative p-[10px] rounded-sm odd:bg-gray-50 even:bg-white flex flex-col sm:flex-row sm:justify-between gap-2 w-full sm:items-center"
            >
              <label htmlFor={field.lbl} className="sm:w-[25%]">
                {field.lbl}

                {field.required && (
                  <span className="text-red-600">*</span>
                )}
              </label>

              {field.field === "text" ||
              field.field === "number" ||
              field.field === "date" ? (
                <input
                  id={field.lbl}
                  type={field.field}
                  value={formValues[field.lbl] ?? ""}
                  disabled={isView || field.disable}
                  required={field.required}
                  onChange={(e) =>
                    handleFieldChange(field.lbl, e.target.value)
                  }
                  className="border border-gray-200 bg-white p-[6px] outline-none w-full sm:w-[70%] disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              ) : field.field === "checkbox" ? (
                <input
                  id={field.lbl}
                  type="checkbox"
                  checked={formValues[field.lbl] || false}
                  disabled={isView || field.disable}
                  onChange={(e) =>
                    handleFieldChange(field.lbl, e.target.checked)
                  }
                  className="h-[18px] w-[18px]"
                />
              ) : field.field === "textArea" ? (
                <textarea
                  id={field.lbl}
                  rows={4}
                  value={formValues[field.lbl] ?? ""}
                  disabled={isView || field.disable}
                  required={field.required}
                  onChange={(e) =>
                    handleFieldChange(field.lbl, e.target.value)
                  }
                  className="border border-gray-200 w-full sm:w-[70%] bg-white p-[6px] outline-none resize-y disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              ) : field.field === "select" ? (
  <div className="w-full sm:w-[70%]">
    <Select2
      mainContext={field.lbl}
      disable={isView || field.disable}
      arr={field.options || props.arr || []}
    />
  </div>
              ) : null}
            </div>
          ))}
        </Modal.Body>

        <Modal.Footer className="bg-gray-50 border-t border-gray-200">
          {isView ? (
            <Button
              type="button"
              className="border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
              onClick={CloseModalHandle}
            >
              <FontAwesomeIcon icon={faXmark} />
              Close
            </Button>
          ) : (
            <>
              <Button
                type="submit"
                className="text-white border border-[#5CB85C] bg-[#5CB85C] flex gap-[10px] items-center"
              >
                <FontAwesomeIcon icon={faCheck} />
                Save
              </Button>

              <Button
                type="button"
                className="border border-[#E05D6F] bg-[#E05D6F] flex gap-[10px] items-center"
                onClick={CloseModalHandle}
              >
                <FontAwesomeIcon icon={faXmark} />
                Cancel
              </Button>
            </>
          )}
        </Modal.Footer>
      </form>
    </Modal>
  );
}
export function MissingPolicyCreateModal({ show, onHide, onSave,value}) {
  const [name, setName] = useState("Absent");
//   const [noDeduct, setNoDeduct] = useState(false);
  const [description, setDescription] = useState("");

  const [slabs, setSlabs] = useState(() =>
    INITIAL_SLABS.map((slab) => ({ ...slab }))
  );

  // Controls which operation the reusable modal performs.
  const [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp] =
    useState(null);

  // Stores the slab currently being edited or viewed.
  const [selectedSlab, setSelectedSlab] = useState(null);

  // Open Create modal.
  const handleCreateSlab = () => {
    setSelectedSlab(null);
    setActiveModalInBtnTxtComp("createSlab");
  };

  // Open Edit modal for the selected record.
  const handleEditSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("editBtn");
  };

  // Open View modal for the selected record.
  const handleViewSlab = (slab) => {
    setSelectedSlab(slab);
    setActiveModalInBtnTxtComp("viewBtn");
  };

  // Delete a particular slab.
  const handleDelete = (id) => {
    setSlabs((prev) =>
      prev.filter((slab) => slab.id !== id)
    );
  };

  // This function receives values from CreateFormModals.
  const handleSlabSave = (formValues) => {
    const newSlabData = {
      id: selectedSlab?.id ?? Date.now(),

      min: formValues["Min Days"],
      max: formValues["Max Days"],
      deductionType: formValues["Deduction Type"],
      description: formValues["Description"] || "",
      fallbackType: formValues["FallBack Type"] || "",
    };

    if (activeModalInBtnTxtComp === "createSlab") {
      // Add a new slab to the existing records.
      setSlabs((prev) => [...prev, newSlabData]);
    }

    if (activeModalInBtnTxtComp === "editBtn") {
      // Update only the selected slab.
      setSlabs((prev) =>
        prev.map((slab) =>
          slab.id === selectedSlab.id
            ? newSlabData
            : slab
        )
      );
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        name,
        noDeduct,
        description,
        slabs,
      });
    }

    onHide();
  };

  const hasSlabs = slabs.length > 0;

  // Values displayed in the reusable form.
  const slabInitialValues = selectedSlab
    ? {
        "Min Days": selectedSlab.min ?? "",
        "Max Days": selectedSlab.max ?? "",
        "Deduction Type": selectedSlab.deductionType ?? "",
        Description: selectedSlab.description ?? "",
        "FallBack Type": selectedSlab.fallbackType ?? "",
      }
    : {
        "Min Days": "",
        "Max Days": "",
        "Deduction Type": "",
        Description: "",
        "FallBack Type": "",
      };

  const slabFields = [
    {
      lbl: "Min Days",
      field: "number",
      required: true,
      disable: false,
    },
    {
      lbl: "Max Days",
      field: "number",
      required: false,
      disable: false,
    },
    {
      lbl: "Deduction Type",
      field: "select",
      required: true,
      disable: false,
      options: ["Per Day Salary"],
    },
    {
      lbl: "Description",
      field: "textArea",
      required: false,
      disable: false,
    },
    {
      lbl: "FallBack Type",
      field: "select",
      required: false,
      disable: false,
      options: ["Per Day Salary"],
    },
  ];

  return (
    <>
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
            <span className="font-normal ml-2">{value == 'absent'?'Create':'Edit'}</span>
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

          {/* Slabs heading */}
          <div className="flex items-center justify-between border-b border-gray-300 pb-3 mt-5">
            <h6 className="m-0 font-bold text-[#333]">
              <FontAwesomeIcon icon={faList} className="mr-3" />
              Slabs
            </h6>

            <button
              type="button"
              onClick={handleCreateSlab}
              className="bg-[#4A0AA8] text-white text-[13px] font-semibold rounded-lg px-4 py-2 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faPlus} />
              Create
            </button>
          </div>

          {/* Slabs table */}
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
                  <tr
                    key={slab.id}
                    className="bg-[#F9F9F9] align-middle"
                  >
                    <td className="p-3 text-[12px]">
                      {slab.description}
                    </td>

                    <td className="p-3">{slab.min}</td>
                    <td className="p-3">{slab.max}</td>
                    <td className="p-3">{slab.deductionType}</td>

                    <td className="p-3">
                      <div className="flex gap-1">
                        <ActionIcon
                          icon={faPen}
                          color="#5CB85C"
                          title="Edit"
                          onClick={() => handleEditSlab(slab)}
                        />

                        <ActionIcon
                          icon={faEye}
                          color="#4A0AA8"
                          title="View"
                          onClick={() => handleViewSlab(slab)}
                        />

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

      {/* One reusable modal for Create, Edit, and View */}
      {activeModalInBtnTxtComp !== null && (
        <CreateFormModals
          key={`${activeModalInBtnTxtComp}-${selectedSlab?.id ?? "new"}`}
          activeModalInBtnTxtComp={activeModalInBtnTxtComp}
          setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
          initialValues={slabInitialValues}
          dataOfForm={slabFields}
          onSave={handleSlabSave}
        />
      )}
    </>
  );
}
