export default function Education() {
  return (
    <>
      <h2 className="mx-auto text-center mb-8 bg-gradient-to-r from-purple-500 via-purple-700 to-purple-900 text-transparent bg-clip-text text-4xl border-b-2 border-purple-600 font-semibold w-fit">
        Education
      </h2>
      <section className="education space-y-8">
        <div className="mx-auto card shadow-2xl rounded-lg p-6 w-[90%]">
          <div className="card-body">
            <div className="float-end">
              <small>Fall 2022 - Spring 2024</small>
            </div>
            <h5 className="card-title">Bachelors of Science in Computer Science</h5>
            <a href="https://www.cc.gatech.edu/" target="_blank" rel="noreferrer">
              <h6>
                <strong>
                  <em>Georgia Institute of Technology</em>
                </strong>
              </h6>
            </a>
            <h3>Concentration in Artificial Intelligence & Human Computer Interactions</h3>
            <h3>
              <em>Dean&apos;s List & Faculty Honors</em>
            </h3>
            <div className="py-1 education-content">
              <ul>
                <li>
                  Relevant Coursework: Data Structures and Algorithms, Artificial
                  Intelligence, Information Visualization, Computer Organization &amp;
                  Programming, Statistics & Probability, Object Oriented Programming,
                  Applied Combinatorics
                </li>
                <li>
                  Extracurricular Activities:
                  <ul>
                    <li>
                      🧠 Artificial Intelligence in Medicine Society (AIMS)- Executive
                      Vice President
                    </li>
                    <li>🩻 Big Data Big Impact- Medical Imaging Project Lead 2022-2023</li>
                    <li>💻 Big Data Big Impact- Job Scam Prediction Project Lead 2023-2024</li>
                    <li>💡 Idea2Prototype- 2022, 2023</li>
                    <li>✔️ Startup Exchange- Fall 2022 Cohort</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto card shadow-2xl rounded-lg p-6 w-[90%]">
          <div className="card-body">
            <div className="float-end">
              <small>Fall 2018 - Spring 2022</small>
            </div>
            <h5 className="card-title">Highschool Diploma with Highest Distinction</h5>
            <a
              href="https://www.forsyth.k12.ga.us/dhs"
              target="_blank"
              rel="noreferrer"
            >
              <h6>
                <strong>
                  <em>Denmark High School</em>
                </strong>
              </h6>
            </a>
            <h3>Concentration in Computer Science, Math, & Business</h3>
            <h3>
              <em>Top 1% of Graduating Class of 500+ Students</em>
            </h3>
            <div className="py-1 education-content">
              <ul>
                <li>
                  Relevant Coursework: Object Oriented Programming, Linear Algebra,
                  Calculus, Statistics, Business & World
                </li>
                <li>
                  Extracurricular Activities:
                  <ul>
                    <li>
                      👩🏻‍💼 Future Business Leaders of America- National Director & Local
                      Founding Member
                    </li>
                    <li>💻 Computer Science Club- President & Co-Founder</li>
                    <li>📚 Future of Forsyth- President & Co-Founder</li>
                    <li>🧮 Mu Alpha Theta (Math Honor&apos;s Society)- President</li>
                    <li>🧠 National Technical Honors Society, National Honors Society</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
