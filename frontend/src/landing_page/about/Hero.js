import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          Invest Smarter. Trade Faster. Grow Together.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5">
          <p>
            TRADEFLOW is a modern trading platform designed to simplify
            investing through intuitive technology and a seamless user
            experience. Our mission is to make financial markets more accessible
            to everyone, from beginners to experienced investors.
          </p>
          <p>
            Built with performance and reliability in mind, TRADEFLOW combines
            real-time market data, secure trading tools, and intelligent
            portfolio management into one unified platform.
          </p>
          <p>
            We believe investing should be transparent, fast, and easy to
            understand. Every feature is designed to help users make informed
            financial decisions with confidence.
          </p>
        </div>
        <div className="col-6 p-5">
          <p>
            Beyond trading, TRADEFLOW aims to promote financial literacy through
            educational resources, market insights, and investment guides that
            help users grow their knowledge alongside their portfolios.
          </p>
          <p>
            Our roadmap includes AI-powered market analysis, personalized
            investment recommendations, advanced charting, and a scalable
            ecosystem built for the next generation of investors.
          </p>
          <p>
            As we continue to evolve, our focus remains on delivering secure,
            innovative, and user-centric financial technology that empowers
            individuals to achieve their investment goals. us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
