import React, { useEffect, useState } from "react";
import type { Contact } from "../../types";
import PhoneNumber from "./PhoneNumber";

interface props {
  onSubmit: (data: Contact) => void;
  editData?: Contact | null;
  onShowTable: () => void;
  isEditing: boolean;
}

function FormInput({ onSubmit, editData, isEditing }: props) {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  useEffect(() => {
    if (isEditing && editData) {
      setFirstName(editData.firstName);
      setMiddleName(editData.middleName);
      setLastName(editData.lastName);
      setMobileNumber(editData.mobileNumber);
    } else {
      // when edit mode ends
      setFirstName("");
      setMiddleName("");
      setLastName("");
      setMobileNumber("");
    }
  }, [isEditing, editData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !mobileNumber) {
      alert("Please Fill all Fields")
      return;
    }
    onSubmit({
      firstName,
      middleName: middleName || "-",
      lastName,
      mobileNumber,
    });

    setFirstName("");
    setLastName("");
    setMiddleName("");
    setMobileNumber("");

  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setMiddleName("");
    setMobileNumber("");
  };
  return (
    <div className="form-card">
      <h3 className="Form-Heading">User Details</h3>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="firstName">First Name *</label>
        <input
          type="text"
          name="firstName"
          id="firstName"
          value={firstName}
          placeholder="Enter first Name"
          onChange={(e) => {
            const value = e.target.value;
            if (/^[A-Za-z]*$/.test(value)) {
              setFirstName(value);
            }
          }}
          maxLength={50}
        />

        <br />
        <br />
        <label htmlFor="middleName">Middle Name</label>
        <input
          type="text"
          name="middleName"
          id="middleName"
          value={middleName}
          placeholder="Enter Middle Name"
          onChange={(e) => {
            const value = e.target.value;
            if (/^[A-Za-z]*$/.test(value)) {
              setMiddleName(value);
            }
          }}
          maxLength={50}
        />
        <br />
        <br />
        <label htmlFor="lastName">Last Name *</label>
        <input
          value={lastName}
          type="text"
          name="lastName"
          id="lastName"
          placeholder="Enter Last Name"
          onChange={(e) => {
            const value = e.target.value;
            if (/^[A-Za-z]*$/.test(value)) {
              setLastName(value);
            }
          }}
          maxLength={50}
        />
        <br />
        <br />
        <label htmlFor="phoneNumber">Mobile Number *</label>
        <div className="phoneNumber">
          <PhoneNumber value={mobileNumber} setNumber={setMobileNumber} />
        </div>
        {/* <input
          value={mobileNumber}
          type="tel"
          name="phoneNumber"
          id="phoneNumber"
          placeholder="Enter Mobile Number  "

          onChange={(e) => {
            const value = e.target.value;
            if (/^[6-9]?\d{0,9}$/.test(value)) { 
             setMobileNumber(value);
            }
            
          }}
          minLength={10}

        /> */}
        <br />
        <br />
        <div className="btn-grp1">
          <button type="button" className="cancel-btn" onClick={handleReset}>
            Cancel
          </button>
          <button type="submit" className="subbutton">
            {isEditing ? ("Update") : ("Submit")}
          </button>
        </div>

      </form>
      {/* <div className="btn-grp">
        {/* <button id="show-btn" className="show-table-btn" onClick={onShowTable}
        >Show Data Table</button> 
      </div> */}
    </div>
  );
}
export default FormInput;
