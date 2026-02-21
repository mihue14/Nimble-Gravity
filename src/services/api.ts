import type { CandidateI } from "../types/candidate.type";
import type { JobI } from "../types/job.types";

const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

const CANDIDATE_MAIL = "samirjose675@gmail.com";

export const getCandidate = async (): Promise<CandidateI> => {
  const res = await fetch(
    `${BASE_URL}/api/candidate/get-by-email?email=${CANDIDATE_MAIL}`,
  );
  return await res.json();
};

export const getJobs = async (): Promise<JobI[]> => {
  const res = await fetch(`${BASE_URL}/api/jobs/get-list`);
  return await res.json();
};

export const applyJob = async (
  jobId: string,
  repoUrl: string,
): Promise<number> => {
  try {
    const candidate = await getCandidate();
    const payload = {
      uuid: candidate.uuid,
      applicationId: candidate.applicationId,
      jobId: jobId,
      candidateId: candidate.candidateId,
      repoUrl: repoUrl,
    };

    const res = await fetch(`${BASE_URL}/api/candidate/apply-to-job`, {
      body: JSON.stringify(payload),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.status;
  } catch (error) {
    console.error(error);
    throw new Error();
  }
};
