import React from "react";
import { auth } from "../auth";

async function Contact() {
    const user=await auth()
    console.log(user.user);
    

  return <div>Contact</div>;
}

export default Contact;
