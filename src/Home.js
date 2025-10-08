import baloons from './baloons.jpg';
import tabel from './tabel.avif';
import bballoon from './bballoon.jpg';
import happy from './happy.jpg';
import React from "react";

function Home(){
    return(
        <div>
            <div id="carouselExampleRide" class="carousel slide" data-bs-ride="true">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img style={{height:"600px",width:"1350px"}} src={baloons} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img style={{height:"600px",width:"1350px"}} src={happy} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img style={{height:"600px",width:"1350px"}} src={bballoon} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img style={{height:"600px",width:"1350px"}} src={tabel} class="d-block w-100" alt="..."/>
    </div>

  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleRide" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
<div>
</div>
             
       </div>
    );
}
export default Home;  