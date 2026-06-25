import React from 'react'
import Contact from './Contact';

function Home() {
  return (
  <>
    <section className="hero">
      <div className="hero-content">
        <p className="subtitle">The Futuristic School</p>

        <h2>
          STEPING STONES <br />
          INTERNATIONAL <br />
          SCHOOL
        </h2>

        <p className="affiliation">
          CBSE Affiliated | Affiliation No. 1131053
        </p>

        <button className="admission-btn">
          Admission Open 2026-27
        </button>
      </div>

      <div className="hero-image">
        <img
          src="https://www.iadb.org/sites/default/files/styles/landscape_3x2_1440000_1440x960_100/public/migration/Laptop-education-achievement-school-children-Latin-America-Caribbean.jpg?h=e845b32d&itok=rVj-T1C9"
          alt="Student"
        />
      </div>
    </section>

    <section className="magezine">
      <div className="magezine1">
        <h2>Our Magazine</h2>
        <p>
          Our school magazine is a platform for students to showcase their
        </p>
      </div>
    </section>

   </>
  );
}

export default Home;