function About() {
  const guidelines = [
    "Use respectful and professional language.",
    "Share only academic and institution-related content.",
    "Protect student privacy and personal information.",
    "Give constructive feedback when interacting.",
    "Report inappropriate posts to maintain a safe space.",
  ];

  return (
    <section className="container page">
      <div className="panel">
        <h2>About Richfield Connect</h2>
        <p>
          Richfield Connect is an academic social platform designed for students to collaborate,
          share learning ideas, and build positive peer relationships.
        </p>
      </div>

      <div className="panel">
        <h3>Community Guidelines</h3>
        <ul>
          {guidelines.map((guideline) => (
            <li key={guideline}>{guideline}</li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Contact Information</h3>
        <p>Email: support@richfieldconnect.ac.za</p>
        <p>Campus: Braamfontein, Johannesburg</p>
      </div>
    </section>
  );
}

export default About;