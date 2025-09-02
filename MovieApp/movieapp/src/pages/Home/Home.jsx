import './Home.css';
import Navbar from '../../components/Navbar/Navbar.jsx';

import hero_banner from '../../assets/hero--banner.jpg';
import hero_title from '../../assets/the--protector.avif';
import play_icon from '../../assets/pay--icon.jpg';
import info_icon from '../../assets/info1--icon.jpg';

import TitleCards from "../../components/TitleCards/TitleCards";
import Footer from '../../components/Footer/Footer.jsx';

const Home = () => {
  return (
    <div className="home">
      <Navbar />

      {/* Hero Banner */}
      <div className="hero">
        <img src={hero_banner} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Cinema is a matter of whats in the frame and whats out... <br />
            If you want a happy ending, that depends of course, on where you stop your story...
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" /> Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" /> More Info
            </button>
          </div>
          <TitleCards/>
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"} />
        <TitleCards title={"Upcoming"} category={"upcoming"} />
        <TitleCards title={"Top Picks For You"} category={"now_playing"} />
      </div>

      <Footer />
    </div>
  )
}

export default Home;
