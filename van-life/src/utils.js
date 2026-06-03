import { redirect } from "react-router-dom";

export async function requireAuth(request) {
  const pathname = new URL(request.url).pathname;
  const isLoggedIn = localStorage.getItem("loggedin");
  // const isLoggedIn = true;

  // if the user not logged in he canot access protected routes(they wont even load)
  if (!isLoggedIn) {
    const response = redirect(
      `/login?message=You must log in first&redirectTo=${pathname}`,
    );
    response.body = true;
    throw response;
  }
  return null;
}

// export async function requireAuth() {
//   const isLogged = false;

//   //   if the user not logged in he canot access protected routes(they wont even load)
//   if (!isLogged) {
//     throw redirect("/login");
//   }
// }
