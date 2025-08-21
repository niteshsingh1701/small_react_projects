import "./App.css";
import UseContextProvider from "./context/useContextProvider";
import Login from "./component/login";
import Profile from "./component/Profile";

function App() {
  return (
    <UseContextProvider>
      <h1>Hello Nitesh</h1>
      <Login />
      <Profile />
    </UseContextProvider>
  );
}

export default App;
