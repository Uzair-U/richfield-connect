import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="container page">
      <div className="hero panel">
        <h1>Richfield Connect</h1>
        <p>Connect with students, share ideas, and grow your academic network.</p>
        <Link className="btn-primary" to="/signup">
          Register Now
        </Link>
      </div>

      <div className="feature-grid">
        <article className="panel feature-card">
          <h3>Connect with Peers</h3>
          <p>Build meaningful study connections across campuses.</p>
        </article>
        <article className="panel feature-card">
          <h3>Share Academic Ideas</h3>
          <p>Post insights, questions, and learning updates in one feed.</p>
        </article>
        <article className="panel feature-card">
          <h3>Build Your Profile</h3>
          <p>Create a clear student profile with your interests and goals.</p>
        </article>
      </div>
    </section>
  );
}

export default Home;