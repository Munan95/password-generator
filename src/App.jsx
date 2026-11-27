import { useState } from "react";
import { toast, Bounce } from "react-toastify";

const App = () => {
  const [password, setPassword] = useState("");
  const [item, setItem] = useState(6);

  const generatePassword = () => {

    let charecters = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM";
    charecters = charecters + "1234567890";
    charecters = charecters + "!@#$%^&*(){}[];'/><,.";

    let newPassword = "";

    for (let i = 0; i < item; i++) {
      let random = Math.floor(Math.random() * charecters.length);
      newPassword = newPassword + charecters[random];
    }

    setPassword(newPassword);
    toast.success('Password Generated!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  const addItem = (i) => {
    setItem(i);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    toast.success('Copied!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <>
      <div className="flex justify-center items-center w-full min-h-screen bg-pink-50">
        <div className="flex flex-col justify-center items-center px-14 py-8 bg-amber-50 rounded-md">

          <p className="text-2xl font-bold py-4">Password Generator</p>
          <div className="flex flex-col text-base">
            <input
              type="number"
              className="bg-amber-50 m-2 p-2 rounded-md border border-gray-500/30"
              placeholder="8"
              value={item}
              onChange={(i) => addItem(i.target.value)}
            />

            <input
              type="text"
              className="bg-amber-50 m-2 p-2 rounded-md border border-gray-500/30"
              placeholder="Generate password"
              value={password}
              readOnly
            />
          </div>

          <div className="flex flex-row text-base">
            <button
              onClick={generatePassword}
              className="p-2 m-2 bg-gray-800 text-white rounded-md hover:bg-gray-900"
            >
              Generate Password
            </button>

            <button
              onClick={copyPassword}
              className="p-2 m-2 bg-green-700 text-white rounded-md hover:bg-green-800"
            >
              Copy
            </button>
          </div>

        </div>
      </div>
    </>
  )
};

export default App;