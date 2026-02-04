import type { Contact } from "../../types";

interface props {
  data: Contact;
  onClose: () => void;
  onShowTable: () => void;
  isEditing:boolean
}
function DisplayPopUp({ data, onClose, onShowTable ,isEditing}: props) {
  return (
    <div className="pop">
      <div className="popup">
      <h3>Form {isEditing?("Updated"):("Submitted")} SuccessFully</h3>

        <p>
          <b>First Name:</b>
          {data.firstName}
        </p>
        <p>
          <b>Middle Name:</b>
          {data.middleName}
        </p>
        <p>
          <b>Last Name:</b>
          {data.lastName}
        </p>
        <p>
          <b>Mobile Number:</b>
          {data.mobileNumber}
        </p>
        <div className="btn">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
          <button className="show-table-btn" onClick={onShowTable}>
            Show Table
          </button>
        </div>
      </div>
    </div>
  );
}
export default DisplayPopUp;
