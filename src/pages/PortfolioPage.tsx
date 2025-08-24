// src/pages/PortfolioPage.ts
import TemplateA from "../components/templates/TemplateA";

const PortfolioPage = () => {
  

  // ✅ Get data from localStorage
  const data = JSON.parse(localStorage.getItem("portfolioData") || "{}");

  if (!data || !data.hero) {
    return <p>No portfolio data found. Please fill the form first.</p>;
  }

  return (
    <div>
      <TemplateA data={data} />
    </div>
  );
};

export default PortfolioPage;
