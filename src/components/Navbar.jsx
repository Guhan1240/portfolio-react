import logo from "../assets/VL_logo.png";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        {/* <img className="mx-2 w-10" src={logo} alt="logo" /> */}
      </div>
      <div className="m-8 flex items-center justify-center gap-4 text-2xl">
        <a
          href="https://www.linkedin.com/in/guhan-s-508201335"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/Guhan1240"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>
        {/* <a
          href="https://www.instagram.com/kee_rthivani8?igsh=YXRjNXNwajJkeGN2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a> */}
        {/* <FaSquareXTwitter /> */}
      </div>
    </nav>
  );
};

export default Navbar;
