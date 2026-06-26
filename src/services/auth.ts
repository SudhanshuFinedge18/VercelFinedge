const API_BASE_URL = process.env.BACKEND_URL || "https://api.finedge.in";
// const Test = process.env.BACKEND_TEST_URL || "http://localhost:8003";
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

export const sendOtp = async (mobile: string) => {
  const response = await fetch(`${API_BASE_URL}/client/send-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mobile }),
  });
  console.log("sendOtp response:", response);
  return response.json();
};

export const verifyOtp = async (mobile: string, otp: string) => {
  const response = await fetch(`${API_BASE_URL}/client/verify-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mobile, otp }),
  });
  return response.json();
};

export const sendSignupOtp = async (
  mobile: string,
  email: string,
  captchaToken?: string
) => {
  const response = await fetch(`${API_BASE_URL}/client/signup-send-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobile,
      email,
      captchaToken,
    }),
  });
  return response.json();
};

export const createProspect = async (data:{
    firstName:String,
    lastName:String,
    email:String,
    mobile:String,
})=>{
    const response = await fetch(`https://api.finedge.in/cron/create_web_prospect`,{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify({...data,prospectSource:"FIN_EXP"})

    })
    return response.json();
}



// export const createProspect = async (data: {
//   firstName: string;
//   lastName: string;
//   email: string;
//   mobile: string;
// }) => {
//   const response = await fetch(`${API_BASE_URL}/auth/signup/create-prospect`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       ...data,
//       prospectSource: "FIN_EXP",
//     }),
//   });

//   return response.json();
// };

// export const sendOtp = async (mobile:String)=>{
//     const response = await fetch("https://api.finedge.in/client/send-otp",{
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json"
//         },
//         body:JSON.stringify({ mobile })
//     })
//     return response.json();
// }

// export const verifyOtp = async (mobile:String,otp:String)=>{
//     const response = await fetch("https://api.finedge.in/client/verify-otp",{
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json"
//         },
//         body:JSON.stringify({ mobile, otp })
//     })
//     return response.json();
// }

// export const sendSignupOtp = async(mobile:String,email:String)=>{
//     const response = await fetch("https://www.finedge.in/home/diaSendOTP",{
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json"
//         },
//         body:JSON.stringify({ mobile, email })
//     })
//     return response.json();
// }


// export const createProspect = async (data:{
//     firstName:String,
//     lastName:String,
//     email:String,
//     mobile:String,
// })=>{
//     const response = await fetch("https://www.finedge.in/cron/create_web_prospect",{
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json"
//         },
//         body:JSON.stringify({...data,prospectSource:"FIN_EXP"})

//     })
//     return response.json();
// }

