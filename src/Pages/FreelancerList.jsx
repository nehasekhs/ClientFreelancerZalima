import { useEffect, useState } from "react";
import axios from "axios";
import FreelancerCard from "../components/FreelancerCard";

function FreelancersList() {
  const [freelancers, setFreelancers] = useState([]);

  useEffect(() => {
    fetchFreelancers();
  }, []);

  const fetchFreelancers = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/freelancers");
      setFreelancers(data.freelancers);
    } catch (error) {
      console.error("Error fetching freelancers:", error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-5">Available Freelancers</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {freelancers.map(f => (
          <FreelancerCard 
            key={f.id} 
            freelancer={f}
            onOverview={() => {}}
          />
        ))}
      </div>
    </div>
  );
}

export default FreelancersList;
