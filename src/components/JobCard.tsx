import { useState } from "react";
import type { JobI } from "../types/job.types";
import { applyJob } from "../services/api";
import { sileo } from "sileo";

interface JobCardProps {
  job: JobI;
}

const JobCard = ({ job }: JobCardProps) => {
  const [repoUrl, setRepoUrl] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!repoUrl) return;

      const res = await applyJob(job.id, repoUrl);

      if (res !== 200) {
        return sileo.error({
          title: "¡ERROR!",
          description: `Hubo un error en la postulación para ${job.title}`,
          position: "top-right",
          duration: 5000,
          fill: "black",
          styles: {
            title: "text-white! font-bold text-sm tracking-tight",
            description: "text-white! text-xs mt-1 leading-relaxed",
          },
        });
      }

      sileo.success({
        title: "¡Postulación Enviada!",
        description: `Te postulaste con éxito para ${job.title}`,
        position: "top-right",
        duration: 5000,
        fill: "black",
        styles: {
          title: "text-white! font-bold text-sm tracking-tight",
          description: "text-white! text-xs mt-1 leading-relaxed",
        },
      });
      setRepoUrl("");
    } catch (error) {
      console.error(error);
      sileo.error({
        title: "¡ERROR!",
        description: `Hubo un error en la postulación para ${job.title}`,
        position: "top-right",
        duration: 5000,
        fill: "black",
        styles: {
          title: "text-white! font-bold text-sm tracking-tight",
          description: "text-white! text-xs mt-1 leading-relaxed",
        },
      });
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all mb-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Lado Izquierdo: Título de la posición */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800">{job.title}</h3>
        </div>
      </div>
      <div className="flex-1">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="url"
            placeholder="https://github.com/tu-usuario/tu-repo"
            required
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
          />
          <button
            type="submit"
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default JobCard;
