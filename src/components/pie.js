import React from "react";
import "./pie.css";

const InvestmentPie = () => {
  return (
    <div className="pie-container">
      <h2>Investment Distribution</h2>
      <div className="pp">
      <div className="pie-chart"></div>
      <div className="legend">
        <div><span className="gold"></span>Gold - 100,000</div>
        <div><span className="realestate"></span>Real Estate - 200,000</div>
        <div><span className="dairyfarm"></span>Dairy Farm - 150,000</div>
        <div><span className="agriculture"></span>Agriculture - 50,000</div>
      </div>
      </div>
    </div>
  );
};

export default InvestmentPie;
