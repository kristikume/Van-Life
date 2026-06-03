import React, { useState } from "react";
import {
  Form,
  redirect,
  useActionData,
  useLoaderData,
  useNavigate,
  useNavigation,
} from "react-router-dom";
import { loginUser } from "../api";

// NEW WAY TO HANDLE FORMS IN REACT ROUTER (offload the work from state to react router)

export function loader({ request }) {
  return new URL(request.url).searchParams.get("message");
}

export async function action({ request }) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");
  // console.log(email, password);
  // we use pathname so we can redirect user to a nested protected route if possible || to /host
  const pathname =
    new URL(request.url).searchParams.get("redirectTo") || "/host";
  try {
    // to log in the user we use the loginUser function,
    // which expect an object with email and password properties and returns a Promise
    const data = await loginUser({ email, password });
    // console.log("login success:", data);
    // we save the logged in status in localStroage in the key "loggedin"
    localStorage.setItem("loggedin", "true");
    // console.log("redirecting...");
    const response = redirect(pathname);
    response.body = true;
    return response;
  } catch (err) {
    return err.message;
  }
}

function Login() {
  const errorMessage = useActionData(); //takes the error message that we throw on the api.js
  // console.log(errorMessage);
  const message = useLoaderData();
  const navigation = useNavigation(); //dont mistake it with useNavigate()
  // console.log(navigation);

  return (
    <div className="login-container">
      <h1>Sign in to your account</h1>
      {/* this message is shown if the user tries to go to /host without being logged in, it comes from utils.js */}
      {message && <h3 className="red">{message}</h3>}
      {errorMessage && <h3 className="red">{errorMessage}</h3>}

      {/* we use the "replace" prop so when the user click the back button doesnt land on the Login page again */}
      <Form method="post" className="login-form" replace>
        <input name="email" type="email" placeholder="Email address" />
        <input name="password" type="password" placeholder="Password" />
        <button disabled={navigation.state === "submitting"}>
          {navigation.state === "submitting" ? "Logging in.." : "Log in"}
        </button>
      </Form>
    </div>
  );
}

export default Login;

/* 
OLD WAYS TO HANDLE FORMS IN REACT (with sad path included):


// this loader function is to get the message from the url that we put in the utils.js
export function loader({ request }) {
  return new URL(request.url).searchParams.get("message");
}

function Login() {
  const message = useLoaderData();
  const navigate = useNavigate()

  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    loginUser(loginFormData)
      .then(data => {
                navigate("/host", { replace: true })
            })
      .catch((err) => setError(err))
      .finally(() => setStatus("idle"));
    // console.log(loginFormData);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="login-container">
      <h1>Sign in to your account</h1>
      {// this message is shown if the user tries to go to /host without being logged in //}
      {message && <h3 className="red">{message}</h3>}
      {error && <h3 className="red">{error.message}</h3>}
      <form onSubmit={handleSubmit} className="login-form">
        <input
          name="email"
          onChange={handleChange}
          type="email"
          placeholder="Email address"
          value={loginFormData.email}
        />
        <input
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="Password"
          value={loginFormData.password}
        />
        <button disabled={status === "submitting"}>
          {status === "submitting" ? "Logging in.." : "Log in"}
        </button>
      </form>
    </div>
  );
}

*/
