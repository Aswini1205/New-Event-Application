import React from "react";

const packages = [
  {
    name: "ELITE",
    price: 1000000,
    features: [
      "Hair And Make Up",
      "Appetizers and Meal Service",
      "Wedding Cake",
      "Bar Service",
      "Champagne & Cider Toast",
      "Invitations & Accessories",
      "DJ & MC Services",
      "Chairs & Linens",
      "Centerpieces",
      "Photobooth",
    ],
  },
  {
    name: "GOLD",
    price: 500000,
    features: [
      "Appetizers and Meal Service",
      "Hair And Make Up",
      "Wedding Cake",
      "Photographer",
      "Bar Service",
      "Reception Decor",
      "DJ & MC Services",
      "Centerpieces",
    ],
  },
  {
    name: "PREMIER",
    price: 300000,
    features: [
      "Hair And Make Up",
      "Appetizers and Meal Services",
      "Invitations & Accessories",
      "DJ & MC Services",
      "Wedding Cake",
    ],
  },
  {
    name: "ELEGANT",
    price: 100000,
    features: [
      "Hair And Make Up",
      "Photographer",
      "Appetizers",
      "Decorations",
    ],
  },
  {
    name: "CLASSIC",
    price: 50000,
    features: [
      "Hair And Make Up",
      "Appetizers",
      "DJ Services",
    ],
  },
];

const WeddingPackages = () => {
  return (
    <div style={{ padding: "50px", textAlign: "center", backgroundColor: "#212121ff" }}>
      <h1 style={{ color: "#FFD700" }}>OUR WEDDING PACKAGES</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              width: "250px",
              margin: "10px",
              padding: "20px",
              textAlign: "center",
              backgroundColor: "#212121ff",
              color: "#fff",
            }}
          >
            <h3 style={{ color: "#FFA500" }}>{pkg.name}</h3>
            <p><b>This Package Includes:</b></p>
            <ul style={{ textAlign: "left" }}>
              {pkg.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <p style={{ fontSize: "18px", fontWeight: "bold", color: "#1fdef7ff" }}>
              Price: ₹{pkg.price.toLocaleString("en-IN")}
            </p>
            <button
              style={{
                backgroundColor: "red",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              VIEW DETAILS
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeddingPackages;
