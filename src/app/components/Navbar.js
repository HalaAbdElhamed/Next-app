// import Link from "next/link";
// import { signOut } from "../auth";
// export default function Navbar() {
//  async function SIGNOUT(){
//     "use server"
//   await signOut({redirectTo:"/"})
//   }

//     return (
//  <nav className="bg-blue-600 text-white p-4"> 
      
//   <ul  className="flex gap-6">
//      <li><Link href="/">Home</Link></li>
//      <li><Link href="/about">About</Link></li>
//      <li><Link href="/contact">Contact</Link></li>
//      <li><Link href="/login">Login</Link></li>


//       <li><Link href="/users">Users</Link></li>

//         {/* Posts */}
//         <li>
//           <Link
//             href="/post"
//             className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-yellow-300 transition font-semibold"
//           >
//             Posts Dashboard
//           </Link>
//         </li>
//         <li>  <form action={SIGNOUT}>
//             <button className="btn btn-danger">SignOut</button>
//            </form></li>

//  </ul>
// </nav>
            
//     );
// }

////////\
import Link from "next/link";
import { signOut, auth } from "../auth";

export default async function Navbar() {

  const session = await auth();

  async function SIGNOUT() {
    "use server";

    await signOut({
      redirectTo: "/login",
    });
  }

  return (
    <nav className="bg-blue-600 text-white p-4">

      <ul className="flex gap-6 items-center">

        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/users">Users</Link></li>

        <li>
          <Link
            href="/post"
            className="bg-white text-blue-600 px-4 py-2 rounded-lg"
          >
            Posts Dashboard
          </Link>
        </li>

        {session?.user ? (
          <>
            <li>{session.user.name}</li>

            <li>
              <img
                src={session.user.image}
                width={40}
                height={40}
                alt="user"
                className="rounded-full"
              />
            </li>

            <li>
              <form action={SIGNOUT}>
                <button className="bg-red-500 px-3 py-1 rounded">
                  Sign Out
                </button>
              </form>
            </li>
          </>
        ) : (
          <li>
            <Link href="/login">
              Login
            </Link>
          </li>
        )}

      </ul>
    </nav>
  );
}
