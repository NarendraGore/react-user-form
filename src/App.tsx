import FormInput from "./components/form/FormInput";
import "./index.css";
import "./App.css";
import DisplayPopUp from "./components/popup/DisplayPopUp";
import { useState } from "react";
import UserDataTable from "./components/table/UserDataTable";

import type { Contact } from "./types";
import NoData from "./components/NoData";

function App() {
  const [popUp, setPopUp] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Contact[]>([]);
  const [currentData, setCurrentData] = useState<Contact | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const isEditing = editIndex !== null;

  const handleSubmit = (data: Contact) => {
    setCurrentData(data);
    setPopUp(true);
  };

  const handleSave = () => {
    if (!currentData) return;

    if (editIndex !== null) {
      setFormData((prev) =>
        prev.map((item, i) => (i === editIndex ? currentData : item)),
      );
      setEditIndex(null);
    } else {
      setFormData((prev) => [...prev, currentData]);
    }
    setPopUp(false);
    setCurrentData(null);
    // setShowTable(true);
    // setShowForm(false);
  };

  const handleEdit = (index: number) => {
    setCurrentData(formData[index]);
    setEditIndex(index);
    setShowForm(true);
    setShowTable(false);

    // console.log("edited")
  };

  const handleDelete = (index: number) => {
    if (confirm("you want to delete this entry ?")) {
      setFormData((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleAddNew = () => {
    // setShowForm(true);
    // setShowTable(false);
    setCurrentData(null);
    setEditIndex(null);
  };

  return (
    <div>
      <div className="btn-bar">
        <button
          className=" nav-btn "
          // id="addbtn"
          onClick={() => {
            setShowForm(!showForm);
            setShowTable(false);
            handleAddNew();
          }}
        >
          Add User
        </button>
        <button
          className="nav-btn "
          // id="showbtn"
          onClick={() => {
            setShowTable(!showTable);
            setShowForm(false);
          }}
        >
          {showTable ? "Hide Table" : "Show Table"}
        </button>
      </div>
      {/* <h3>Hello World!</h3> */}
      {showForm && (
        <FormInput
          onSubmit={handleSubmit}
          editData={currentData}
          onShowTable={() => {
            handleSave();
            setShowTable(true);
            setShowForm(false);
          }}
          isEditing={isEditing}
        ></FormInput>
      )}

      {/* <PhoneInput></PhoneInput> */}

      {popUp && currentData && (
        <DisplayPopUp
          isEditing={isEditing}
          data={currentData}
          onClose={() => {
            setPopUp(false);
            handleSave();
          }}
          onShowTable={() => {
            handleSave();
            setShowTable(true);
            setShowForm(false);
          }}
        />
      )}

      {showTable &&
        (formData.length > 0 ? (
          <UserDataTable
            onEdit={handleEdit}
            data={formData}
            // addNew={handleAddNew}
            onDelete={handleDelete}
          />
        ) : (
          <NoData></NoData>
        ))}
    </div>
  );
}
export default App;
