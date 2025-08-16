import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import AddStudent from './Components/AddStudent';
import Content from './Components/Content';
import Dataapi from './Components/Dataapi';
import EditStudent from './Components/EditStudent';
import FAQ from './Components/FAQ';
import Feedback from './Components/Feedback';
import History from './Components/History';

import Settings from './Components/Settings';
import Shorts from './Components/Shorts';
import Sidebar from './Components/Sidebar';
import StudentInfo from './Components/StudentInfo';
import Subscription from './Components/Subscription';
import WatchLater from './Components/WatchLater';
import YTMusic from './Components/YTMusic';
import YourChannel from './Components/YourChannel';
import YourVideos from './Components/YourVideos';
import MyVideos from './Components/MyVideos';




function App() {
  return (
    <>
    <div className='container-fluid'>
    <div className='row'>
       <BrowserRouter>
      <Sidebar></Sidebar>
    {/* <Content> </Content>     */}
   <Routes>
  
  <Route path='/' element={<Content/>}></Route>
  <Route path='/Shorts' element={<Shorts/>}></Route>
  <Route path='/subscription' element={<Subscription/>}></Route>
  <Route path='/YTMusic' element={<YTMusic/>}></Route> 
  <Route path='/YourChannel' element={<YourChannel/>}></Route>
  <Route path='/MyVideos' element={<MyVideos/>}></Route>
  <Route path='/WatchLater' element={<WatchLater/>}></Route>
  
  <Route path='/Settings' element={<Settings/>}></Route>
  <Route path='/History' element={<History/>}></Route>
  <Route path='/faq' element={<FAQ/>}></Route>
  <Route path='/YourVideos' element={<YourVideos/>}></Route>
  <Route path='/Feedback' element={<Feedback/>}></Route>
  <Route path='/Products' element={<Dataapi></Dataapi>}></Route>
  <Route path='/AddStudent' element={<AddStudent/>}></Route>
  <Route path='/StudentInfo' element={<StudentInfo/>}></Route>
  <Route path='EditStudent' element={<EditStudent/>}></Route>
  


 </Routes>
 </BrowserRouter>
  
    </div>
    </div>  
 
    </>  
  );  
}

export default App;


