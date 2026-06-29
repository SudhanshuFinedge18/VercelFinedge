import axios from "axios";

export const contactUs = async (data: {
  fullName: string;
  mobile: string;
  comment: string;
}) => {
  const response = await axios.post(
    "http://localhost:8003/client/contact-us",
    data,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  console.log(response)

  return response.data;
};