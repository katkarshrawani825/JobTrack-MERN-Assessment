import { useEffect, useState } from "react";
import { getApplications } from "./api";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";
import Dashboard from "./components/Dashboard";

function App() {
  const [applications, setApplications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const filteredApplications =
    activeFilter === "all"
      ? applications
      : applications.filter((app) => app.status === activeFilter);

  const loadApplications = () => {
    setLoading(true);
    setLoadError("");
    getApplications()
      .then((res) => setApplications(res.data))
      .catch((err) => {
        setLoadError(
          err.response?.data?.error ||
          "Unable to load applications. Please try again."
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getApplications()
      .then((res) => setApplications(res.data))
      .catch((err) => {
        setLoadError(
          err.response?.data?.error ||
          "Unable to load applications. Please try again."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = (newApp) => {
    setApplications([newApp, ...applications]);
  };

  const handleDelete = (id) => {
    setApplications(applications.filter((app) => app._id !== id));
  };

  const handleUpdate = (updatedApp) => {
    setApplications(
      applications.map((app) =>
        app._id === updatedApp._id ? updatedApp : app,
      ),
    );
  };

  return (
  <div className="max-w-4xl mx-auto py-8 px-4">
    <h1 className="text-3xl font-bold text-gray-800 mb-6">Job Application Tracker</h1>
    <Dashboard
      applications={applications}
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
    />
    {loading && (
      <p className="text-sm text-gray-500 mb-4" role="status">
        Loading applications...
      </p>
    )}
    {loadError && (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4" role="alert">
        <p>{loadError}</p>
        <button
          type="button"
          onClick={loadApplications}
          className="mt-2 text-sm font-medium underline"
        >
          Try again
        </button>
      </div>
    )}
    <ApplicationForm onAdd={handleAdd} />
    <ApplicationList
      applications={filteredApplications}
      onDelete={handleDelete}
      onUpdate={handleUpdate}
    />
  </div>
);
}

export default App;
