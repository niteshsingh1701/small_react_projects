import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbolAllowed, setSymbolAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // useRef hook
  const passwordRef = useRef(null); // Reference to the password input field

  const genratePassword = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (numberAllowed) str += "0123456789";
    if (symbolAllowed) str += "!@#$%^&*()_+[]{}|;:,.<>?";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char); // Generate a random character from the string
    }

    setPassword(pass);
  }, [length, numberAllowed, symbolAllowed]); // Memoized password generation

  const copyPassword = () => {
    passwordRef.current.select(); // Select the text in the input
    passwordRef.current.setSelectionRange(0, 99999); // For mobile devices
    window.navigator.clipboard.writeText(password);
  };

  useEffect(() => {
    // Generate password when component mounts or dependencies change
    genratePassword(); // Generate password on initial render
  }, [length, numberAllowed, symbolAllowed, genratePassword]); // Regenerate password when dependencies change

  return (
    <>
      <h1 className="text-4xl font-bold text-white">Password Generator</h1>

      <div className="w-full max-w-md mx-auto bg-gray-100 rounded-lg shadow-md mt-8">
        <div className="flex items-center gap-3 justify-center p-4">
          <input
            type="text"
            value={password}
            ref={passwordRef} // Reference to the input field
            readOnly
            placeholder="Generated Password"
            className="border-2 border-gray-300 p-2 rounded-md"
          />
          <button
            className="bg-blue-500 text-white p-2 rounded-md"
            onClick={copyPassword}
          >
            Copy
          </button>
        </div>
        <div className="flex flex-col items-center justify-center p-4">
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <label htmlFor="range">{length}</label>
        </div>
        <div className="flex items-center justify-center gap-4 p-4">
          <div className="flex items-center justify-center p-4 gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={(e) => setNumberAllowed(e.target.checked)}
              id="number-checkbox"
            />
            <label htmlFor="number-checkbox">Include Numbers</label>
          </div>
          <div className="flex items-center justify-center p-4 gap-2">
            <input
              type="checkbox"
              checked={symbolAllowed}
              onChange={(e) => setSymbolAllowed(e.target.checked)}
              id="symbol-checkbox"
            />
            <label htmlFor="symbol-checkbox">Include Symbols</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
