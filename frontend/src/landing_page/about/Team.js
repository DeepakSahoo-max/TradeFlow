import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/DeepakSahoo.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Deepak Kumar Sahoo</h4>
          <h6>Founder & Product Engineer</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Deepak founded TRADEFLOW to make investing and trading simple,
            transparent, and accessible for everyone. Built as a modern trading
            platform, TRADEFLOW focuses on delivering a seamless user experience
            with powerful market insights, real-time analytics, and intuitive
            portfolio management tools.
          </p>
          <p>
             As the creator and developer of TRADEFLOW, Deepak is passionate about full-stack development, artificial intelligence, and financial technology. His goal is to build innovative solutions that empower investors to make smarter financial decisions.
          </p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
