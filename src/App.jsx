import { useState } from "react";
import { toast, Bounce } from "react-toastify";

const Checkbox = ({ label, onChange }) => {
  const [isChecked, setIsChecked] = useState(true);

  const handleChange = (e) => {
    const checked = e.target.checked;

    setIsChecked(checked);
    onChange(checked);
  };

  return (
    <div className="checkbox-wrapper">
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
        />
        <span>{label}</span>
      </label>
    </div>
  );
};

const App = () => {
  const [password, setPassword] = useState("");
  const [item, setItem] = useState(6);
  const [isUppercase, setIsUppercase] = useState(true);
  const [isLowercase, setIsLowercase] = useState(true);
  const [isNumbers, setIsNumbers] = useState(true);
  const [isSymbols, setIsSymbols] = useState(true);

  const generatePassword = () => {

    let charecters = "";

    if (isLowercase) {
      charecters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (isUppercase) {
      charecters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (isNumbers) {
      charecters += "0123456789";
    }

    if (isSymbols) {
      charecters += "!@#$%^&*(){}[];'/><,.";
    }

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

          {/* Uppercase */}
          <div className="flex flex-col">
            <Checkbox
              label="Uppercase"
              onChange={setIsUppercase}
            />
          </div>

          {/* Lowercase */}
          <div className="flex flex-col">
            <Checkbox
              label="Lowercase"
              onChange={setIsLowercase}
            />
          </div>

          {/* Numbers */}
          <div className="flex flex-col">
            <Checkbox
              label="Numbers"
              onChange={setIsNumbers}
            />
          </div>

          {/* Symbols */}
          <div className="flex flex-col">
            <Checkbox
              label="Symbols"
              onChange={setIsSymbols}
            />
          </div>

        </div>
      </div>
    </>
  )
};

export default App;