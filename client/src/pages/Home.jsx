import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
        const res = await axios.post("http://localhost:5000/api/ai/interview", {
            company,
            position,
          });
          
      setResponse(res.data.reply);
    } catch (err) {
      setResponse("Error fetching data 😔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl">
      <h1 className="text-2xl font-bold text-center mb-4 text-blue-600">
        PlacementPrep AI
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter Company Name (e.g. Infosys)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full p-3 border rounded-xl outline-none"
          required
        />
        <input
          type="text"
          placeholder="Enter Position (e.g. Software Engineer)"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full p-3 border rounded-xl outline-none"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          {loading ? "Generating..." : "Generate Insights"}
        </button>
      </form>

      <div className="mt-6 p-4 bg-gray-50 rounded-xl min-h-[150px] border">
        {response ? (
          <div className="whitespace-pre-line text-gray-800">{response}</div>
        ) : (
          <p className="text-gray-400 text-center">
            {loading ? "Please wait..." : "Your AI result will appear here"}
          </p>
        )}
      </div>
    </div>
  );
}
