import Baw from './Baw.jpg';

function About() {
  return (
    <div style={{ padding: "40px", textAlign: "center", minHeight: "700px" }}>
      <h1 style={{ color: "goldenrod", marginBottom: "30px" }}>About Us</h1>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", gap: "30px" }}>
        <img
          style={{ width: "300px", height: "500px", borderRadius: "10px", objectFit: "cover" }}
          src={Baw}
          alt="About"
        />
        <p
          style={{
            maxWidth: "800px",
            fontSize: "20px",
            lineHeight: "1.8",
            textAlign: "justify",
            color: "whitesmoke",
          }}
        >
          At <strong style={{ color: "goldenrod" }}>Memora (Moments Of Memories)</strong>, we don’t just plan events—we create
          experiences that leave a lasting impression. From weddings filled with elegance and love, to vibrant cultural
          festivals, professional corporate functions, and joyful private celebrations, we handle it all with creativity
          and care. Our dedicated team works closely with you, understanding your vision and bringing it to life with
          seamless planning, innovative ideas, and flawless execution. With a strong network of trusted partners and a
          passion for perfection, we ensure every detail is taken care of so you can relax and enjoy your special
          moments. For us, every event is unique, and our goal is to turn your occasion into an extraordinary memory.
        </p>
      </div>
    </div>
  );
}

export default About;
