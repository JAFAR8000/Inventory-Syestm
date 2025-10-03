import emailjs from "@emailjs/browser";
import { getProducts } from "../firebase/db";
export async function sendEmail(data: {
  product_name: string;
  current_quantity: number;
  min_quantity: number;
}) {
  const userId = JSON.parse(localStorage.getItem("user") || "{}");
  const getUser: any = await getProducts("users", userId.uid);
  const email = getUser.length > 0 ? getUser[0]?.email : false;
  //   const
  try {
    if (email) {
      const res = await emailjs.send(
        "service_uzn87ce",
        "template_m0d3gyk",
        { ...data, owner_email: email },
        "iuZ1nf7NunnCZm3L0"
      );
      const response = await res.text;
      console.log(response);
      console.log("email is correctly sended");
    }
  } catch (error) {
    console.log(error);
  }
}
