import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    
    <>
<div className='col-md-2' style={{height:'850px',background:'gray',color:'white'}}>
  <div className='logo' style={{height:'60px'}}>
  <span><i class="fa fa-bars" aria-hidden="true"></i></span>
  <img src='https://stock.adobe.com/in/search?k=youtube+logo' style={{height:'80px',width:'150px',color:'whitesmoke'}} alt=''/>
  </div>
  
    <div className='menu' style={{height:'790px'}}>
        <ul>
        
            <Link to="/" style={{textDecoration:'none'}}><li><i class='fa fa-home fa-fw' aria-hidden='true' style={{paddingRight:'15px'}} ></i>Home</li></Link>
            <Link to="Shorts" style={{ textDecoration:'none'}}><li><i class="fa fa-flash fa-fw" style={{paddingRight:'15px'}}></i>Shorts</li></Link>
            <Link to="Ytmusic" style={{textDecoration:'none'}}><li><i class="fa fa-music fa-fw" style={{paddingRight:'15px'}}></i>YT Music</li></Link>
            <Link to="Subscripition" style={{textDecoration:'none'}}><li><i class="fa fa-handshake-o fa-fw" style={{paddingRight:'25px',fontSize:'15px'}}></i>Subscription</li></Link>
            
        </ul>
        <hr 
        style={{
          background: 'white',
          color: 'white',
          borderColor: 'white',
          height: '3px',
        }}/>
        <ul>
          <Link to="yourchannel" style={{textDecoration:'none'}}><li><i class="fa  fa-user-circle fa-fw" style={{paddingRight:'15px'}}></i>Your Channel</li></Link>
          <Link to="myvideos" style={{textDecoration:'none'}}><li><i class="fa fa-youtube-play fa-fw" style={{paddingRight:'15px'}}></i>Your Videos</li></Link>
          <Link to="watchlater" style={{textDecoration:'none'}}><li><i class="fa fa-video-camera fa-fw" style={{paddingRight:'15px'}}></i>Watch Later</li></Link>
          <Link to="likedvideos" style={{textDecoration:'none'}}><li><i class="fa fa-heart-o fa-fw" style={{paddingRight:'15px'}}></i>Liked Videos</li></Link>
         
        </ul>
        <hr
        style={{
          background: 'white',
          color: 'white',
          borderColor: 'white',
          height: '3px',
        }}/>
        <ul>
          <Link to="settings" style={{textDecoration:'none'}}><li><i class="fa fa-gear fa-fw" style={{paddingRight:'15px'}}></i>Settings</li></Link>
          <Link to="history" style={{textDecoration:'none'}}><li><i class="fa fa-history fa-fw" style={{paddingRight:'15px'}}></i>History</li></Link>
          <Link to="faq" style={{textDecoration:'none'}}><li><i class="fa fa-hand-o-down fa-fw" style={{paddingRight:'15px'}}></i>FAQ</li></Link>
          <Link to="contactus" style={{textDecoration:'none'}}><li><i class="fa fa-phone-square fa-fw" style={{paddingRight:'15px'}}></i>Contact Us</li></Link>
          <Link to="feedback" style={{textDecoration:'none'}}><li><i class="fa fa-thumbs-o-up fa-fw" style={{paddingRight:'15px'}}></i>Send Feedback</li></Link>
          <Link to='products' style={{textDecoration:'none'}}><li><i class="fa fa-phone-square fa-fw" style={{paddingRight:'15px'}}>Products</i></li></Link>
          <Link to='addstudent' style={{textDecoration:'none'}}><li><i class="fa fa-phone-square fa-fw" style={{paddingRight:'15px'}}>AddStudent</i></li></Link>
          <Link to='studentinfo' style={{textDecoration:'none'}}><li><i class="fa fa-phone-square fa-fw" style={{paddingRight:'15px'}}>Studentinfo</i></li></Link>
        </ul>

    </div>
</div>
</>

  )
}
