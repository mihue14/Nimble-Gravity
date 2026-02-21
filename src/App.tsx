import { useEffect, useState } from "react";
import { getCandidate, getJobs } from "./services/api";
import JobCard from "./components/JobCard";
import type { JobI } from "./types/job.types";
import type { CandidateI } from "./types/candidate.type";
import LoadingSpinner from "./components/LoadingSpinner";

const App = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<JobI[]>([]);
  const [, setCandidate] = useState<CandidateI>();

  useEffect(() => {
    const fetchData = async () => {
      const [jobs, candidate] = await Promise.all([getJobs(), getCandidate()]);
      setJobs(jobs);
      setCandidate(candidate);
    };

    fetchData().finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <div className="w-1/2 mx-auto p-2">
        {jobs.map((job, index) => {
          return <JobCard job={job} key={index} />;
        })}
      </div>
    </section>
  );
};

export default App;
