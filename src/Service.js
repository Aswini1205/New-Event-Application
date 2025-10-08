import Marriage from './Marriage.jpg';
import enage from './enage.jpg';
import mehandi from './mehandi.png';
import Haldi from './Haldi.jpeg';
import Reception from './Reception.jpg';
import Birthday from './Birthday1.jpg';
import Anniva from './Anniva.jpg';
import Private from './private.webp';
import Baby from './baby.jpg';
import Corporate from './Corporate1.jpg';
import College from './College.jpg';
import Music from './Music.jpg';
import './Service.css';   

function Service() {
  return (
    <div style={{color:"goldenrod", marginTop:"30px"}}>
      <h3 style={{textAlign:"center"}}>Wedding & Pre-Wedding Ceremonies :</h3>
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        
        <div className="card" style={{ width: "14rem" }}>
          <img src={enage} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Engagement Function</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={mehandi} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Mehandi Function</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Haldi} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Haldi Ceremony</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Reception} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Reception</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Marriage} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Wedding Day</h5>
          </div>
        </div>
      </div>

    
      <h3 style={{textAlign:"center",marginTop:"30px"}}>Personal Celebrations :</h3><br />
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        <div className="card" style={{ width: "14rem" }}>
          <img src={Birthday} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Birthday Parties</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Anniva} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Anniversaries</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Private} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Private Gatherings</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Baby} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Baby Shower / Gender Reveal</h5>
          </div>
        </div>
      </div>

    
      <h3 style={{textAlign:"center",marginTop:"30px",marginBottom:"30px"}}>Cultural & Entertainment Events :</h3>  
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
        <div className="card" style={{ width: "14rem" }}>
          <img src={College} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Cultural & Religious Festivals</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Corporate} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}} className="card-title">Corporate Events</h5>
          </div>
        </div>

        <div className="card" style={{ width: "14rem" }}>
          <img src={Music} className="card-img-top hover-img" alt="Marriage" />
          <div className="card-body">
            <h5 style={{textAlign:"center"}}  className="card-title">DJ & Music</h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
