import { useState } from "react";
import ButtonHero from "../components/heroSections/ButtonHero.jsx";
import Globe from "react-globe.gl";

function About() {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("mostafa.b.saad@gmail.com");
    setHasCopied(true);

    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <section className="c-space my-20" id="about">
      <div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
        {/* grid 1 */}
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img
              src="assets/grid1.png"
              alt="grid-1"
              className="w-full sm:h-[276px] h-fit object-contain"
            />

            <div>
              <p className="grid-headtext">Hi, I'm Mostafa Belal</p>
              <p className="grid-subtext">
                Senior Full Stack Engineer with 5+ years of experience
                delivering enterprise web platforms and safety-critical
                automotive software. Currently building a multi-tenant,
                white-label collaboration platform serving 50,000+ users at PwC
                ETIC with React micro-frontends, NestJS, TypeScript, REST and
                GraphQL APIs, and enterprise SSO. A background in ISO 26262
                model-based design and embedded C/C++ brings strong discipline
                in testing, traceability, and reliability.
              </p>
            </div>
          </div>
        </div>
        {/* grid 2 */}
        <div className="col-span-1 xl:row-span-3">
          <div className="grid-container">
            <img
              src="assets/grid2.png"
              alt="grid-2"
              className="w-full sm:h-[276px] h-fit object-contain"
            />

            <div>
              <p className="grid-headtext">Tech Stack</p>
              <p className="grid-subtext">
                Proficient in TypeScript, React, Next.js, micro-frontends,
                NestJS, Node.js, Express, GraphQL, REST, .NET, FastAPI, SSO
                (SAML 2.0, OAuth 2.0, OIDC), MySQL, PostgreSQL, MongoDB,
                DynamoDB, Redis, Docker, GitLab CI/CD, AWS, Nginx, C/C++,
                Python, MATLAB/Simulink, AUTOSAR, and ISO 26262.
              </p>
            </div>
          </div>
        </div>
        {/* grid 3 */}
        <div className="col-span-1 xl:row-span-4">
          <div className="grid-container">
            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
              <Globe
                height={326}
                width={326}
                backgroundColor="rgba(0, 0, 0, 0)"
                backgroundImageOpacity={0.5}
                showAtmosphere
                showGraticules
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                labelsData={[
                  {
                    lat: 26.8206, // Egypt's latitude
                    lng: 30.8025, // Egypt's longitude
                    text: "Egypt",
                    color: "white",
                    size: 90,
                  },
                ]}
                markersData={[
                  {
                    id: "marker1",
                    city: "Cairo",
                    color: "red",
                    coordinates: [30.8025, 26.8206],
                    value: 1,
                  },
                ]}
              />
            </div>
            <div>
              <p className="grid-headtext">
                I’m very flexible with time zone communications & locations
              </p>
              <p className="grid-subtext">
                I'm based in Cairo, Egypt and open to remote work worldwide.
              </p>
              <ButtonHero
                name="Contact Me"
                isBeam
                containerClass="w-full mt-10"
              />
            </div>
          </div>
        </div>
        {/* grid 4 */}
        <div className="xl:col-span-2 xl:row-span-3">
          <div className="grid-container">
            <img
              src="assets/grid3.png"
              alt="grid-3"
              className="w-full sm:h-[266px] h-fit object-contain"
            />

            <div>
              <p className="grid-headtext">
                Strong Communication & Collaboration
              </p>
              <p className="grid-subtext">
                Strong communication skills with demonstrated ability to
                collaborate effectively in cross-functional teams and deliver
                client-focused solutions. Proficient in API development,
                database design, cloud deployment, and performance optimization.
                Experience in Agile development methodologies and CI/CD pipeline
                implementation.
              </p>
            </div>
          </div>
        </div>
        {/* grid 5 */}
        <div className="xl:col-span-1 xl:row-span-2">
          <div className="grid-container">
            <img
              src="assets/grid4.png"
              alt="grid-4"
              className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
            />

            <div className="space-y-2">
              <p className="grid-subtext text-center">Contact me</p>
              <div className="copy-container" onClick={handleCopy}>
                <img
                  src={hasCopied ? "assets/tick.svg" : "assets/copy.svg"}
                  alt="copy"
                />
                <p className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">
                  mostafa.b.saad@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
