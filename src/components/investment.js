import "./investment.css"
import { Link } from "react-router-dom";

function Investment(){
    return(
        <div className="div12">
            <h1 className="h1" style={{color: "#F8D47A"}}>Diverse Investment Opportunities</h1>
              <div className="dd1">
                <div className="div3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24"><g fill="none" stroke="#F8D47A" stroke-width="1">
                        <path d="M14.054 5.985a.94.94 0 0 0-.836-.485h-2.402a.96.96 0 0 0-.865.526c-.566 1.134-1.83 3.877-1.943 5.97a.004.004 0 0 1-.004.004a.004.004 0 0 0-.004.004V18.5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-6.497L15.997 12l-.003-.003c-.1-2.39-1.368-4.965-1.94-6.012Z"/>
                    <rect width="6" height="2" x="9" y="3.5" rx=".5"/><path stroke-linecap="round" d="M10 12.5V18"/></g></svg>
                    <h1 style={{color:"#F8D47A"}}>DairyFarm</h1>
                    <p>Invest in sustainable dairy farming operations with proven 
                        returns and steady income streams.</p>
                       <Link to="/inv"><button className="but" style={{color:"#F8D47A"}}>Learn More</button></Link>
                </div>
                <div className="div3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24">
                    <path fill="#F8D47A" d="M7.5 11h9.1c.3 0 .5-.3.4-.6l-1-6c0-.2-.3-.4-.5-.4h-7c-.2 0-.5.2-.5.4l-1 6v.1c0 .3.2.5.5.5m1.4-6h6.2l.8 5H8.1zM22 13.4c0-.2-.2-.4-.5-.4h-7c-.2 0-.5.2-.5.4l-1 6v.1c0 .3.2.5.5.5h9.1c.3 0 .5-.3.4-.6zM14.1 19l.8-5h6.2l.8 5zm-4.6-6h-7c-.2 0-.5.2-.5.4l-1 6v.1c0 .3.2.5.5.5h9.1c.3 0 .5-.3.4-.6l-1-6c0-.2-.3-.4-.5-.4m-7.4 6l.8-5h6.2l.8 5z"/></svg>
                <h1 style={{color:"#F8D47A"}}>Gold</h1>
                <p>Secure your wealth with precious metal investments backed by physical assets 
                    and market expertise.</p>
                <Link to="/inv"><button className="but" style={{color:"#F8D47A"}}>Learn More</button></Link>
                </div>
                </div>
                <div className="dd1">
                <div className="div3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 32 32"><rect width="80" height="80" fill="none"/>
                    <path fill="#F8D47A" d="m24.251 21.37l2.194 1.462A1 1 0 0 0 27.8 22.6l3-4l-1.6-1.2l-2.433 3.244l-2.212-1.476a1 1 0 0 0-1.369.25L20 23.879V16h-2v10a2 2 0 0 0 2 2h10v-2h-9.057zM2 21h14v2H2zm0 5h14v2H2zm9-10v-5h1a4.005 4.005 0 0 0 4-4V4h-3a3.98 3.98 0 0 0-2.747 1.107A6 6 0 0 0 5 2H2v3a6.007 6.007 0 0 0 6 6h1v5H2v2h14v-2zm2-10h1v1a2 2 0 0 1-2 2h-1V8a2 2 0 0 1 2-2M8 9a4.005 4.005 0 0 1-4-4V4h1a4.005 4.005 0 0 1 4 4v1z"/></svg>
                <h1 style={{color:"#F8D47A"}}>Agriculture</h1>
                <p>Participate in profitable agricultural ventures 
                    from crop cultivation to organic farming projects.</p>
                    <Link to="/inv"><button className="but" style={{color:"#F8D47A"}}>Learn More</button></Link>
                </div>
                <div className="div3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 16 16"><g fill="#F8D47A"><path d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022M6 8.694L1 10.36V15h5zM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5z"/>
                    <path d="M2 11h1v1H2zm2 0h1v1H4zm-2 2h1v1H2zm2 0h1v1H4zm4-4h1v1H8zm2 0h1v1h-1zm-2 2h1v1H8zm2 0h1v1h-1zm2-2h1v1h-1zm0 2h1v1h-1zM8 7h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zM8 5h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zm0-2h1v1h-1z"/></g></svg>
                <h1 style={{color:"#F8D47A"}}>RealEstate</h1>
                <p>Diversify your portfolio with strategic 
                    real estate investments in residential and commercial properties.</p>
                    <Link to="/inv"><button className="but" style={{color:"#F8D47A"}}>Learn More</button></Link>
                </div>
              </div>
              
        </div>
    )
}

export default Investment;