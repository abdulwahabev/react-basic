import "./App.scss"

import '../node_modules/bootstrap/dist/js/bootstrap.bundle';

import Routes from "./pages/Routes"
import ScreenLoader from "./components/Misc/ScreenLoader";
import { useAuth } from "./context/AuthContext";

const App = () => {

  const { isAppLoading } = useAuth()
  return (
    <>
      {!isAppLoading
        ? <Routes />
        : <ScreenLoader />

      }
    </>
  )
}

export default App