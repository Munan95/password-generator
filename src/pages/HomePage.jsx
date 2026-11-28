import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import Header from "../components/Header";

const getStrength = (length) => {
  if (length < 6) return { label: "*Weak", color: "text-rose-600/90" };
  if (length >= 6 && length < 10) return { label: "*Average", color: "text-amber-600" };
  return { label: "*Strong", color: "text-emerald-800/90" };
};

const Checkbox = ({ label, onChange }) => {
  const [isChecked, setIsChecked] = useState(true);

  const handleChange = (e) => {
    const checked = e.target.checked;
    setIsChecked(checked);
    onChange?.(checked);
  };

  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={handleChange}
        className="peer sr-only"
      />

      <span
        className="flex h-5 w-5 items-center justify-center rounded border-2
        border-gray-400 transition-all duration-200
        peer-checked:border-emerald-700
        peer-checked:bg-emerald-700
        peer-focus-visible:ring-2
        peer-focus-visible:ring-emerald-500
        peer-focus-visible:ring-offset-2"
      >
        {isChecked && (
          <svg
            className="h-3.5 w-3.5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </span>

      <span className="text-sm font-medium text-gray-700">
        {label}
      </span>
    </label>
  );
};

const HomePage = () => {
  const [password, setPassword] = useState("");
  const [item, setItem] = useState(6);
  const [isUppercase, setIsUppercase] = useState(true);
  const [isLowercase, setIsLowercase] = useState(true);
  const [isNumbers, setIsNumbers] = useState(true);
  const [isSymbols, setIsSymbols] = useState(true);

  const strength = getStrength(item);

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
    toast.success('Password Generated Success!', {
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
      <Header />
      <div className="flex justify-center items-center w-full min-h-screen bg-pink-50">
        <div className="flex flex-col justify-center items-center px-14 py-8 bg-amber-50/70 rounded-md shadow-md">

          <p className="text-2xl font-bold py-4">Password Generator</p>

          <div className="flex flex-row gap-4">
            {/* Uppercase */}
            <div className="p-2">
              <Checkbox
                label="Uppercase"
                onChange={setIsUppercase}
              />
            </div>

            {/* Lowercase */}
            <div className="p-2">
              <Checkbox
                label="Lowercase"
                onChange={setIsLowercase}
              />
            </div>

            {/* Numbers */}
            <div className="p-2">
              <Checkbox
                label="Numbers"
                onChange={setIsNumbers}
              />
            </div>

            {/* Symbols */}
            <div className="p-2">
              <Checkbox
                label="Symbols"
                onChange={setIsSymbols}
              />
            </div>
          </div>

          <div className="flex flex-col text-base">
            <input
              type="number"
              className="bg-white m-2 p-2 w-80 rounded-md border border-gray-500/30 shadow-sm"
              placeholder=""
              value={item}
              onChange={(i) => addItem(i.target.value)}
            />

            <div className="flex flex-col">
              <input
                type="text"
                className="bg-white m-2 p-2 w-80 rounded-md border border-gray-500/30 shadow-sm"
                placeholder="Generate password"
                value={password}
                readOnly
              />
              <p className={`flex justify-end pr-2 text-sm font-bold ${strength.color}`}>{strength.label}</p>
            </div>
          </div>

          <div className="flex flex-row gap-4 text-base">
            <button
              onClick={generatePassword}
              className="px-4 py-2 my-2 bg-gray-800 text-white rounded-md shadow-md hover:bg-gray-900"
            >
              Generate Password
            </button>

            <button
              onClick={copyPassword}
              className="px-4 py-2 my-2 bg-emerald-700 text-white rounded-md shadow-md hover:bg-emerald-800"
            >
              Copy
            </button>
          </div>

        </div>
      </div>
    </>
  )
};

export default HomePage;