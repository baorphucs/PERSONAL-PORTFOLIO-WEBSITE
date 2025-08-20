import "./home.css";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";
import ButtonCustom from "../../components/button/ButtonCustom";
export default function Home() {
  return (
    <>
      <div className="slide"></div>
      <div className="section home">
        <div className="color-block"></div>

        <div className="home-img">
          <img src="/assests/portfolio.jpg" alt="" />
        </div>

        <div className="home-text">
          <div className="home-text-wrap">
            <h1>
              I&#39;m Pham Ngoc Bao Phuc
              <span>Web Developer</span>
            </h1>
            <p>
              Hi, I’m Phuc!<br />
              As a tech enthusiast with a deep passion for web development, 
              I’m driven by the desire to craft websites that are not only fast
               and reliable but also meaningful and user-centric. My goal is to
                build digital experiences that truly make a difference — blending clean,
                 intuitive design with real-world functionality.<br />
                I’m constantly exploring new technologies, frameworks, and best practices to stay
                 ahead of the curve. For me, learning is a lifelong journey, and each project is an opportunity
                  to grow, create impact, and deliver exceptional value to users and clients alike.<br />
                  I’m excited to connect, collaborate, and contribute to innovative web solutions!
            </p>
            <ButtonCustom>
              <Link to="/about">
                <span className="btn-text">About</span>
                <span className="btn-icon">
                  <ArrowForwardIcon />
                </span>
              </Link>
            </ButtonCustom>
            <ButtonCustom className="ml-[48px]">
              <Link to="/project">
                <span className="btn-text">Project</span>
                <span className="btn-icon">
                  <ArrowForwardIcon />
                </span>
              </Link>
            </ButtonCustom>
            <ButtonCustom className="ml-[48px]">
              <a
                  href=""
                  rel="noopener"
                  download
                > 
                <Link>
                  <span className="btn-text">download CV</span>
                  <span className="btn-icon">
                    <ArrowForwardIcon />
                  </span>
                </Link>
              </a> 
            </ButtonCustom>               
          </div>
        </div>
      </div>
    </>
  );
}
