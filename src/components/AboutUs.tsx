import "./AboutUs.css";

const IMG_BASE = "https://telugubibleradio.com/wp-content/uploads/2025/11";

const BELIEFS = [
  {
    title: "Authority of Scripture",
    text: "The Living Word of the Living God holds supreme authority over every area of life.",
  },
  {
    title: "Hope in God’s Word",
    text: "Listen to clear, scriptural teaching and verse-by-verse explanations from the Living Word of the Living God that bring spiritual depth and understanding.",
  },
  {
    title: "Transformation through Listening",
    text: "Hearing God’s Word leads to faith, renewed relationship, and life transformation.",
  },
  {
    title: "Strengthening Indigenous Missions",
    text: "We believe in empowering local leadership and indigenous missions through God’s Word.",
  },
];

export default function AboutUs() {
  return (
    <>
      <section id="who-we-are" className="aboutus-who section">
        <div className="container aboutus-who__inner">
          <div className="aboutus-who__copy">
            <h1>Who We Are</h1>
            <p className="aboutus-who__verse">
              దేవునిగూర్చి పాడుడి… ఆయన నామమునుబట్టి స్తోత్ర గానము చేయుడి.
              <span> – కీర్తనలు 68:4</span>
            </p>
            <p>
              Telugu Bible Radio is a non-profit Christian Internet Radio
              dedicated to sharing the Good News of our Lord and Saviour Jesus
              Christ. Broadcasting 24×7 from Vijayawada, our mission is to
              strengthen faith, build hope, and foster love through worship,
              biblical teaching, testimonies, and Christ-centered content.
            </p>
          </div>
          <img
            className="aboutus-img"
            src={`${IMG_BASE}/mic1.jpg`}
            alt="Microphone in the Telugu Bible Radio studio"
            loading="lazy"
          />
        </div>
      </section>

      <section id="mission-vision" className="aboutus-mv section">
        <div className="container aboutus-mv__grid">
          <article id="mission">
            <h2>Mission</h2>
            <p>
              To glorify God by sharing the Living Word of the Living God
              through worship, teaching, and spiritual programmes that bring
              peace, healing, and transformation.
            </p>
          </article>
          <article id="vision">
            <h2>Vision</h2>
            <p>
              To reach every home, heart, and nation with the life-giving Gospel
              of Jesus Christ using digital media, and to build a community
              rooted in God’s love and truth.
            </p>
          </article>
        </div>
      </section>

      <section id="identity-community" className="aboutus-identity-community section">
        <div className="container aboutus-identity-community__grid">
          <article id="identity" className="aboutus-identity">
            <h2>Our Identity</h2>
            <p>
              Telugu Bible Radio is an independent, universal, and faith-based
              Christian radio platform. We make the message of Christ accessible
              across cultures, backgrounds, and regions—bringing the Living Word
              to listeners around the world.
            </p>
          </article>
          <article id="community" className="aboutus-community">
            <h2>Our Community</h2>
            <p>
              We are a collaborative community of like-minded believers,
              contributors, pastors, musicians, storytellers, and prayer
              partners. Together, we share the Gospel through worship songs,
              Bible exposition, devotional messages, testimonies, biographies,
              and more—broadcasting 24×7 from our studios in Vijayawada.
            </p>
          </article>
        </div>
      </section>

      <section id="beliefs" className="aboutus-beliefs section">
        <div className="container">
          <h2>What We Believe</h2>
          <p className="aboutus-beliefs__lead">
            Strengthening faith, building hope, and transforming lives through
            Christ-centered content.
          </p>
          <ol className="aboutus-beliefs__grid">
            {BELIEFS.map((b) => (
              <li key={b.title} className="aboutus-belief">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
