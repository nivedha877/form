// import { requestFormReset } from "react-dom";
// import { useState } from "react";

//  function form() {
//   const [studentFirstName, setStudentFirstName] = useState("");
//   const [studentLastName, setStudentLastName] = useState("");
//   const [className, setClassName] = useState("");
//   const [dob, setDob] = useState("");
//   const [guardianFirstName, setGuardianFirstName] = useState("");
//   const [guardianLastName, setGuardianLastName] = useState("");
//   const [street1, setStreet1] = useState("");
//   const [street2, setStreet2] = useState("");
//   const [city, setCity] = useState("");
//   const [region, setRegion] = useState("");
//   const [postalCode, setPostalCode] = useState("");
//   const [country, setCountry] = useState("");
 

//   return (
// // 
//   <form className=" bg-blue-100 p-6 rounded shadow-md w-full max-w-lg justify-items-center">
//     <p className="text-center font-bold text-lg mb-4">School Admission Form</p>
   

//       <label >
//         Student's Name*
//         <input
//           type="text"
//           placeholder="First"
//           value={studentFirstName}
//           onChange={(e) => setStudentFirstName(e.target.value)}
//           className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           type="text"
//           placeholder="Last"
//           value={studentLastName}
//           onChange={(e) => setStudentLastName(e.target.value)}
//           className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </label>
//       <label>
//         Class you want to apply for*
//         for example:Class 2015-2016.
//         <input
//           type="text"
//           placeholder="First"
//           value={className}
//           onChange={(e) => setClassName(e.target.value)}
//           className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <label>
//           Student's DoB*
//           <input 
//           type="date" 
//           value={dob}
//          onChange={(e) => setDob(e.target.value)}
//          className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//          />
//         </label>
//       </label>
//       <label>
//         Parent/Guardian name*
//         <input
//           type="text"
//           placeholder="First"
//           value={guardianFirstName}
//           onChange={(e) => setGuardianFirstName(e.target.value)}
//         className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           type="text"
//           placeholder="Last"
//           value={guardianLastName}
//          onChange={(e) => setGuardianLastName(e.target.value)}
//         className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />

//       </label>
//       <label>
//         Current Address
//         <input
//           type="text"
//           placeholder="Street Address"
//           value={street1}
//           onChange={(e) =>  setStreet1(e.target.value)}
//         className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           type="text"
//           placeholder="Street Address Line 2"
//           value={ street2}
//           onChange={(e) => setStreet2(e.target.value)}
//        className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//        />
//         <input
//           type="text"
//           placeholder="City"
//           value={city}
//           onChange={(e) => setCity(e.target.value)}
//         className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           type="text"
//           placeholder="Region"
//           value={region}
//         onChange={(e) => setRegion(e.target.value)}
//         className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           type="text"
//           placeholder="Postal/Zip code"
//           value={postalCode}
//           onChange={(e) => setPostalCode(e.target.value)}
// className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
// />
//         <input
//           type="text"
//           placeholder="Country"
//           value={country}
//           onChange={(e) => setCountry(e.target.value)}
//        className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//        />
//       </label>


//     </form>
// // </div>
    
   
//   )
// }
// export default form;

// import { useState } from "react";

// function Form() {
//   const [studentFirstName, setStudentFirstName] = useState("");
//   const [studentLastName, setStudentLastName] = useState("");
//   const [className, setClassName] = useState("");
//   const [dob, setDob] = useState("");
//   const [guardianFirstName, setGuardianFirstName] = useState("");
//   const [guardianLastName, setGuardianLastName] = useState("");
//   const [street1, setStreet1] = useState("");
//   const [street2, setStreet2] = useState("");
//   const [city, setCity] = useState("");
//   const [region, setRegion] = useState("");
//   const [postalCode, setPostalCode] = useState("");
//   const [country, setCountry] = useState("");

//   const inputClass =
//     "border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500";

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-blue-100">
//       <form className="bg-white p-6 rounded shadow-md w-[500px]">
//         <p className="text-center font-bold text-lg mb-4">
//           School Admission Form
//         </p>

//         {/* Student Name */}
//         <label className="block mb-4">
//           Student's Name*
//           <div className="flex gap-2 mt-1">
//             <input
//               type="text"
//               placeholder="First"
//               value={studentFirstName}
//               onChange={(e) => setStudentFirstName(e.target.value)}
//               className={inputClass}
//             />
//             <input
//               type="text"
//               placeholder="Last"
//               value={studentLastName}
//               onChange={(e) => setStudentLastName(e.target.value)}
//               className={inputClass}
//             />
//           </div>
//         </label>

//         {/* Class & DOB */}
//         <label className="block mb-4">
//           Class you want to apply for* (e.g. Class 2015-2016)
//           <input
//             type="text"
//             value={className}
//             onChange={(e) => setClassName(e.target.value)}
//             className={`${inputClass} mt-1`}
//           />
//         </label>

//         <label className="block mb-4">
//           Student's DoB*
//           <input
//             type="date"
//             value={dob}
//             onChange={(e) => setDob(e.target.value)}
//             className={`${inputClass} mt-1`}
//           />
//         </label>

//         {/* Guardian Name */}
//         <label className="block mb-4">
//           Parent/Guardian Name*
//           <div className="flex gap-2 mt-1">
//             <input
//               type="text"
//               placeholder="First"
//               value={guardianFirstName}
//               onChange={(e) => setGuardianFirstName(e.target.value)}
//               className={inputClass}
//             />
//             <input
//               type="text"
//               placeholder="Last"
//               value={guardianLastName}
//               onChange={(e) => setGuardianLastName(e.target.value)}
//               className={inputClass}
//             />
//           </div>
//         </label>

//         {/* Address */}
//         <label className="block mb-4">
//           Current Address
//           <input
//             type="text"
//             placeholder="Street Address"
//             value={street1}
//             onChange={(e) => setStreet1(e.target.value)}
//             className={`${inputClass} mt-1`}
//           />
//           <input
//             type="text"
//             placeholder="Street Address Line 2"
//             value={street2}
//             onChange={(e) => setStreet2(e.target.value)}
//             className={`${inputClass} mt-2`}
//           />
//           <input
//             type="text"
//             placeholder="City"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             className={`${inputClass} mt-2`}
//           />
//           <input
//             type="text"
//             placeholder="Region"
//             value={region}
//             onChange={(e) => setRegion(e.target.value)}
//             className={`${inputClass} mt-2`}
//           />
//           <input
//             type="text"
//             placeholder="Postal/Zip code"
//             value={postalCode}
//             onChange={(e) => setPostalCode(e.target.value)}
//             className={`${inputClass} mt-2`}
//           />
//           <input
//             type="text"
//             placeholder="Country"
//             value={country}
//             onChange={(e) => setCountry(e.target.value)}
//             className={`${inputClass} mt-2`}
//           />
//         </label>
//       </form>
//     </div>
//   );
// }

// export default Form;


import { useState } from "react";

function AdmissionForm() {
  const [formData, setFormData] = useState({
    studentFirstName: "",
    studentLastName: "",
    className: "",
    dob: "",
    guardianFirstName: "",
    guardianLastName: "",
    street1: "",
    street2: "",
    city: "",
    region: "",
    postalCode: "",
    country: "",
    phone: "",
    email: "",
  });

  const inputClass =
    "border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500";

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <form className="bg-white p-8 rounded shadow-md w-full max-w-3xl">
        <h2 className="text-center text-2xl font-semibold mb-6">
          School Admission Form
        </h2>

        {/* Student Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            Student's Name<span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First"
              value={formData.studentFirstName}
              onChange={handleChange("studentFirstName")}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Last"
              value={formData.studentLastName}
              onChange={handleChange("studentLastName")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Class */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            Class you want to apply for<span className="text-red-500">*</span>
          </label>
          <p className="text-sm text-gray-500 mb-1">
            For example: Class 2015-2016.
          </p>
          <input
            type="text"
            value={formData.className}
            onChange={handleChange("className")}
            className={inputClass}
          />
        </div>

        {/* DOB */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            Student's DoB<span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.dob}
            onChange={handleChange("dob")}
            className={inputClass}
          />
        </div>

        {/* Guardian Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            Parent/Guardian Name<span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="First"
              value={formData.guardianFirstName}
              onChange={handleChange("guardianFirstName")}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Last"
              value={formData.guardianLastName}
              onChange={handleChange("guardianLastName")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Address */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Current Address</label>
          <input
            type="text"
            placeholder="Street Address"
            value={formData.street1}
            onChange={handleChange("street1")}
            className={`${inputClass} mb-2`}
          />
          <input
            type="text"
            placeholder="Street Address Line 2"
            value={formData.street2}
            onChange={handleChange("street2")}
            className={`${inputClass} mb-2`}
          />
          <div className="grid grid-cols-2 gap-4 mb-2">
            <input
              type="text"
              placeholder="City"
              value={formData.city}
              onChange={handleChange("city")}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Region"
              value={formData.region}
              onChange={handleChange("region")}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Postal / Zip Code"
              value={formData.postalCode}
              onChange={handleChange("postalCode")}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange("country")}
              className={inputClass}
            />
          </div>
        </div>

        {/* Phone */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Phone</label>
          <input
            type="tel"
            placeholder="### ### ####"
            value={formData.phone}
            onChange={handleChange("phone")}
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">
            Email<span className="text-red-500">*</span>
          </label>
          <p className="text-sm text-gray-500 mb-1">
            Your admission confirmation will be sent via email.
          </p>
          <input
            type="email"
            value={formData.email}
            onChange={handleChange("email")}
            className={inputClass}
          />
        </div>
      </form>
    </div>
  );
}

export default AdmissionForm;
