import type { Contact } from "../../types";

interface props{
 data:Contact[];
 onEdit:(index:number)=>void;
// addNew : ()=>void;
onDelete:(index:number)=>void
}

function UserDataTable({data, onEdit, onDelete}:props){

  return(
    <div className="table-div">
     <div className="table-box">
      <h3>User Data</h3>
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Middle Name</th>
            <th>Last Name</th>
            <th>Mobile Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>{
          data.map((user, index)=>(
            <tr key={index}>
              <td>{user.firstName}</td>
              <td>{user.middleName}</td>
              <td>{user.lastName}</td>
              <td>{user.mobileNumber}</td>
              <td >
                <div className="btn">
                <button className="edit-btn" onClick={()=>onEdit(index)}>Edit</button>
                <button className="delete-btn" onClick={()=>onDelete(index)}>Delete</button>
                </div>
              </td>

            </tr>
          ))}
          </tbody>
      </table>
          {/* <button className="add-btn" onClick={addNew}>Add New Data</button> */}

      </div>
      </div>
  )
}
export default UserDataTable; 