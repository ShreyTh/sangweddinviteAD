import heroImg from "../assets/hero.webp";
import { Emph, Flourish } from "./Ornaments.jsx";
import { wedding } from "../config.js";

export default function Hero() {
  return (
    <header className="hero">
      <figure className="hero-art">
        <img
          src={heroImg}
          width="1672"
          height="941"
          alt="Lord Shree Swaminarayan, Jeevanpran Shree Abji Bapashree and Jeevanpran Shree Muktajeevan Swamibapa above Smruti Mandir, with the Acharyas"
        />
      </figure>
      <div className="hero-text">
        <p className="invocation"><Emph text={wedding.invocation} /></p>
        <h1 className="names">
          <span>{wedding.bride}</span>
          <small>weds</small>
          <span>{wedding.groom}</span>
        </h1>
        <Flourish />
        <p className="hero-place">{wedding.city}</p>
      </div>
    </header>
  );
}
