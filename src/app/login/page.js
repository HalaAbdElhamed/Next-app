// import {signIn} from "next-auth/react"
// import { redirect } from "next/dist/server/api-utils";
// import React from "react";


// export const metadata = {
//   title: "Login",
//   description: "Login to your account",
// };

// export default function Login() {
// async function LOGIN(){
//   "use server"
//    await signIn("google",{redirectTo:"/products"})
//   }

  
//   return (
//     <div>
//       <h1 className="text-3xl font-bold">
//         Login Page
//       </h1>
//       <form action={LOGIN}>
//         <button className="btn">siginInWithGoogle</button>
//       </form>
//     </div>
//   );
// }



import React from "react";
import { signIn } from "../auth";

export const metadata = {
  title: "Login",
  description: "Login Page",
};

export default function Login() {

  async function LOGIN() {
    "use server";

    // await signIn("google", {
    //   redirectTo: "/",
    // });
   await signIn("google", {
      redirectTo: "/post",
      prompt: "select_account",
    });

  }

  return (
    <form action={LOGIN}>
  
      <button className="btn btn-primary">
        Sign In With Google
      </button>
    </form>
  );
}