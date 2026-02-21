import { ScaleLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-transparent">
      <ScaleLoader color="blue" width={6} height={80} />
    </div>
  );
};

export default LoadingSpinner;
