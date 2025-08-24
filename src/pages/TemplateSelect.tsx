import { Link } from "react-router-dom";

export default function TemplateSelect() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Select a Template</h1>
      <Link to="/new/A"><button>Template A</button></Link>
      <Link to="/new/B" style={{ marginLeft: 10 }}>
        <button>Template B</button>
      </Link>
    </div>
  );
}
