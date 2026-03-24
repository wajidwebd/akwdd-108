import './App.css'
import { Navbar } from './components/navbar/Navbar';
import { About } from './components/main/aboutus/About';
import { Usestatefile } from './components/concept/Usestatefile';
import { Useeffectfile } from './components/concept/Useeffectfile';
import { Firstfile } from './components/Firstfile';
export const myname = 'lydia';
function App() {


  // var myname = 'lydia';
  // let myage = 30;
  // const role = 'web developer';
  // console.log(myname,myage);

  // useState-> state management. exact - react variable declaration.
  // const [anyname,setAnyname] = useState(datatype);
 
  
  

  
  


  // 1. Components
  // 2. Props and state management
  // 3. Hooks -> useState,useEffect,useContext, and useParms
  // 4. Conditional renderning
  // 5. Plugins or Package importation
  // 6. Projects - Chat and Shoping website.
  // 7. Zustand or Redux Overview.

  return (
    <>
      {/* <Navbar></Navbar>
      <About myage={myage}></About> */}
      {/* <Usestatefile></Usestatefile> */}
      {/* <Useeffectfile></Useeffectfile> */}
      <Firstfile></Firstfile>
    </>
  )
}

export default App
