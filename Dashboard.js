import WasteForm from "./WasteForm";
import WasteList from "./WasteList";

function Dashboard() {
  return (
    <div>
      <h2>📊 Waste Dashboard</h2>
      <WasteForm />
      <WasteList />
    </div>
  );
}

export default Dashboard;