import { useState } from "react";

const App = () => {
  const [ password, setPassword ] = useState("");
  const [ item, setItem ] = useState(6);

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
  }

  const addItem = (i)=>{
    setItem(i);
  }

  return (
    <>
      <div className="flex justify-center items-center w-full min-h-screen">
        <div className="flex flex-col justify-center items-center p-6 bg-amber-600/40 rounded-md">

          <input
            type="number"
            className="bg-amber-50 m-2"
            placeholder="8"
            value={item}
            onChange={(i) => addItem(i.target.value)}
          />

          <input
            type="text"
            className="bg-amber-50 m-2"
            placeholder="Generate password"
            value={password} 
            readOnly
          />

          <button
            onClick={generatePassword}
            className="p-2 m-2 bg-amber-800 text-white rounded-md hover:bg-amber-900"
          >
            Generate
          </button>

        </div>
      </div>
    </>
  )
}

export default App;