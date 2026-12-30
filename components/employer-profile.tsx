import { Edit } from "lucide-react";
import { User } from "lucide-react";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <p className="text-sm mb-3">Sample profile for preview.</p>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        <div className="w-40 h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0">
          <User className="w-full h-full p-6 text-white" aria-label="No profile photo" />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl font-bold mb-2">Robert Jane</h1>
            <button type="button" disabled title="Not available in this preview" className="text-white hover:text-blue-200">
              <Edit className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-2xl mb-4">Amazon</h2>

          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-medium">Department : </span>
              Human Resource
            </p>
            <p className="text-lg">
              <span className="font-medium">Contact No : </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
