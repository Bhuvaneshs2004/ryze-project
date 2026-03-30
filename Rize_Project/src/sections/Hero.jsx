import LiquidEther from '../components/Shuffle/LiquidEther';
import './Hero.css';

export default function Hero() {
  return (
    <div className="hero-wrapper">

      {/* BACKGROUND */}
      <div className="hero-bg">
        <LiquidEther
colors={['#2563EB', '#22D3EE', '#A78BFA']}
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          resolution={0.5}
          autoDemo
        />
      </div>

      {/* CONTENT */}
      <section className="hero" id="home">
        <div className="hero__content">
          <h1>DESIGN</h1>
          <h1>DEVELOP & DELIVER</h1>
        </div>

        <p className="hero__tagline">
          ALL IN ONE PLACE
        </p>
      </section>

    </div>
  );
}