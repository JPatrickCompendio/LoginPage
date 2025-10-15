import React from "react";
import Form from "./components/Form";
import "./App.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
function App() {
  const notifySuccess = (message) => toast.success(message);
  const notifyError = (message) => toast.error(message);

  const handleLogin = (username, password) => {
    if (username === "patrick" && password === "compend") {
      notifySuccess("Login Successful! Welcome " + username);
    } else {
      notifyError("Invalid username or password");
    }
  };
  return (
    <div className="app-container">
      <Form onLogin={handleLogin} />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
