// import "react-phone-number-input/style.css";
// import PhoneInput from 'react-phone-number-input';
// // import { useState } from "react";

// interface props{
//   setNumber:string
// }

// function PhoneNumber({setNumber}:props) {
//   //  const [value, setValue] = useState()
//   return (
//     <PhoneInput
//     international
//     defaultCountry="IN"
//       placeholder="Enter phone number"
//       // value={value}
//       // onChange={()=>setValue}
//       onChange={(e) => {
//             const value = e.target.value;
//             setNumber(value);

//           }}
//       />
//   )
// }
// export default PhoneNumber;

import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";

import "react-phone-number-input/style.css";

interface Props {
  value: string;
  setNumber: (value: string) => void;
}

function PhoneNumber({ value, setNumber }: Props) {
  return (
    <div>
    <PhoneInput
      international
      defaultCountry="IN"
      placeholder="Enter phone number"
      value={value}
      onChange={(val) => setNumber(val || "")}
    />
    {value &&<span >{ isValidPhoneNumber(value) ? '' : 'Invalid Mobile Number'}</span>}
    </div>
  );
}

export default PhoneNumber;
