import myImage from "../assets/myImage.jpg";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Home() {
  return (
    <>
      <section id="home" className="bg-gray-950 pt-25 md:pt-30">
        <div className="px-3 max-w-6xl mx-auto">
          <div className=" grid  min-h-screen grid-cols-1 md:grid-cols-2 md:gap-1">
            <div className="border-none">
              <h1 className=" text-5xl leading-14">
                The Journey From{" "}
                <span className="whitespace-nowrap">"Hello World"</span> to
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
                  Production
                </span>
              </h1>
              <p className="text-lg p-name mt-3">This is Pubudu Lakshan...</p>

              <div className="mt-1 flex items-center justify-start gap-3">
                <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-200">
                  Follow Me on
                </h1>
                <div className="flex items-center justify-between gap-5">
                  <a href="https://www.linkedin.com/in/pubudu-lakshan-501064258/">
                    <FaFacebookF />
                  </a>
                  <a href="https://github.com/pubudulakshan9930">
                    <FaGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/pubudu-lakshan-501064258/">
                    <FaLinkedin />
                  </a>
                </div>
              </div>

              <p className="mt-11 text-lg leading-6 pb-5 md:text-1xl font-light">
                I'm an Applied Information Technology graduate passionate about
                software engineering and building meaningful digital solutions.
                I enjoy exploring modern technologies, solving real-world
                problems, and continuously improving my skills to create
                reliable, scalable, and user-friendly applications.
              </p>

              <div>
                <button className="bg-sky-400 rounded-full px-3 py-1">
                  <a
                    href="/public/lakshan_resume.pdf"
                    download="lakshan_resume"
                  >
                    Download CV
                  </a>
                </button>
              </div>
            </div>

            <div className=" flex justify-center border-none mt-5">
              <img
                src={myImage}
                alt="person-image"
                className="w-full rounded-sm object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
