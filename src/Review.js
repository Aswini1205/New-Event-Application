import React from "react";

const reviewsData = [
  {
    name: "Abirami, Mylapore",
    rating: 5,
    date: "Sep 10",
    title: "Amazing Wedding Planning!",
    text: "The team organized our wedding perfectly. Every detail was flawless and guests loved it!"
  },
  {
    name: "Dharini, velachery",
    rating: 4,
    date: "Sep 12",
    title: "Great Experience",
    text: "Very professional and organized. Mehndi and Sangeet were beautifully arranged."
  },
  {
    name: "Gayathri, T.nagar",
    rating: 5,
    date: "Sep 15",
    title: "Best Event Organizer",
    text: "They handled everything from Haldi to Reception. Stress-free and memorable experience."
  }
];

const Reviews = () => {
  const averageRating =
    (reviewsData.reduce((sum, r) => sum + r.rating, 0) / reviewsData.length).toFixed(1);

  return (
    <div style={{ padding: "50px", backgroundColor: "#212121ff", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px",color:"whitesmoke" }}>Reviews and Ratings</h2>
      <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>
        
    
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h1 style={{ fontSize: "48px", margin: 0,color:"whitesmoke" }}>{averageRating}</h1>
          <div style={{ display: "flex", alignItems: "center", margin: "10px 0" }}>
            <span style={{ color: "#00b894", fontSize: "24px", color:"wheat" }}>
              {"★".repeat(Math.round(averageRating))}
              {"☆".repeat(5 - Math.round(averageRating))}
            </span>
            <span style={{ marginLeft: "10px", color: "whitesmoke" }}>
              Based on {reviewsData.length} ratings
            </span>
          </div>

          <div style={{ marginTop: "20px" }}>
            <p style={{color:"whitesmoke"}}>Planning Quality: <b>4.5</b></p>
            <div style={{ backgroundColor: "#ddd", height: "8px", borderRadius: "4px", marginBottom: "10px" }}>
              <div style={{ width: "90%", height: "8px", backgroundColor: "#00b894", borderRadius: "4px" }} />
            </div>

            <p style={{color:"whitesmoke"}}>Event Execution: <b>4.6</b></p>
            <div style={{ backgroundColor: "#ddd", height: "8px", borderRadius: "4px", marginBottom: "10px" }}>
              <div style={{ width: "92%", height: "8px", backgroundColor: "#00b894", borderRadius: "4px" }} />
            </div>

            <p style={{color:"whitesmoke"}}>Customer Satisfaction: <b>4.7</b></p>
            <div style={{ backgroundColor: "#ddd", height: "8px", borderRadius: "4px" }}>
              <div style={{ width: "94%", height: "8px", backgroundColor: "#00b894", borderRadius: "4px" }} />
            </div>
          </div>
        </div>

        
        <div style={{ flex: "1", minWidth: "300px" }}>
          {reviewsData.map((review, index) => (
            <div key={index} style={{ backgroundColor: "#fff", padding: "20px", borderRadius: "10px", marginBottom: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <h4 style={{ margin: 0 }}>{review.name}</h4>
                <span>{review.date}</span>
              </div>
              <div style={{ color: "#00b894", marginBottom: "10px" }}>
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </div>
              <h5 style={{ margin: "0 0 10px 0" }}>{review.title}</h5>
              <p style={{ margin: 0 }}>{review.text}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Reviews;
