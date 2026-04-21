import footerimg from "./images/footerImg.webp";
import app_img1 from "./images/app_img1.svg";
import app_img2 from "./images/app_img2.svg";
import app_img3 from "./images/app_img3.svg";
import app_imgicon1 from "./images/appIcon1.svg";
import app_imgicon2 from "./images/appIcon2.svg";
import app_imgicon3 from "./images/appIcon3.svg";
import app_imgicon4 from "./images/appIcon1.svg";
import "./footer.css";

const Footer = () => {
    return (
        <>
            <div className="footer">
                <div className="footer1" style={{backgroundcolor: 'rgb(242, 245, 247)'}}>
                    <div className="footer_image_box"><img src={footerimg} height="100%" width="425px" /></div>
                    <div className="footer_box1"><h1>TRY THE OLX APP</h1>
                        <p>Buy, sell and find just about anything using <br />the app on your mobile.</p></div>
                    <div class="footer_box1"><h5>GET YOUR APP TODAY</h5>
                        <img className="footer_img" src={app_img1} width="120px" height="100px" />
                        <img className="footer_img" src={app_img2}  width="120px" height="100px" />
                        <img className="footer_img" src={app_img3}  width="120px" height="100px" />
                    </div>

                </div>
                <div className="footer1">
                    <div className="footer_box2">
                        <h5>POPULAR CATEGORIES</h5>
                        <a href="#">Cars</a><br />
                        <a href="#">for rent</a><br />
                        <a href="#">Mobile Phones</a><br />
                        <a href="#">Jobs</a>
                    </div>
                    <div className="footer_box2">
                        <h5>TRENDING SEARCHES</h5>
                        <a href="#">Bikes</a><br />
                        <a href="#">Watches</a><br />
                        <a href="#">Books</a><br />
                        <a href="#">Dogs</a>
                    </div>
                    <div className="footer_box2">
                        <h5>About us</h5>
                        <a href="#">About Dubizzle Group</a><br />
                        <a href="#">OLX Blog</a><br />
                        <a href="#">Contact us</a><br />
                        <a href="#">OLX FOr Bussiness</a>
                    </div>
                    <div className="footer_box2">
                        <h5>OLX</h5>
                        <a href="#">Cars</a><br />
                        <a href="#">for rent</a><br />
                        <a href="#">Mobile Phones</a><br />
                        <a href="#">Jobs</a>
                    </div>
                    <div class="footer_box3">
                        <h5>FOLLOW US</h5>
                        <img src={app_imgicon1}  width="30px" height="20px" />
                        <img src={app_imgicon2}  width="30px" height="20px" />
                        <img src={app_imgicon3} width="30px" height="20px" />
                        <img src={app_imgicon4}  width="30px" height="20px" /><br /><br />
                        <img className="footer_img" src={app_img1}  width="60px" height="50px" />
                        <img className="footer_img" src={app_img2}  width="60px" height="50px" />
                        <img className="footer_img" src={app_img3}  width="60px" height="50px" />
                    </div>
                </div>
                <div className="endingFooter"><h6>Free classifieds in Pakistan . 2006-2023 OLX</h6></div>
            </div>
   
        
        
        </>
    )
}


export default Footer;