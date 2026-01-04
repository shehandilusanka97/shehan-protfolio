import { portfolioData } from '@/lib/data'
interface PageLoaderProps {
  loading: boolean;
}


export default function PageLoader({ loading }: PageLoaderProps) {
  if (!loading) return null;

  return (
    <div className="page-loader fixed top-0 left-0 w-full h-full bg-gradient-luxury flex justify-center items-center z-9999">
      <div className="loader-content text-center">
        <div className="loader-logo text-4xl font-bold mb-4 animate-pulse">{portfolioData.logoText}.</div>
        <div className="loader-bar w-48 h-1 bg-gray-700 rounded-full overflow-hidden mx-auto">
          <div className="loader-progress h-full bg-linear-to-r from-primary-500 to-primary-300 animate-loading"></div>
        </div>
      </div>
    </div>
  );
}