import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const FindUs = () => {
  return (
    <div className="card bg-base-100 shadow-sm border border-gray-200 rounded-xl">
      <div className="card-body p-4">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Find Us On</h2>

        <div className="divide-y divide-gray-200 border border-gray-200 rounded-lg overflow-hidden">
          {/* Facebook */}
          <div className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition">
            <FaFacebookF className="text-blue-600 text-xl" />
            <span className="text-gray-700 font-medium">Facebook</span>
          </div>

          {/* Twitter */}
          <div className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition">
            <FaTwitter className="text-sky-500 text-xl" />
            <span className="text-gray-700 font-medium">Twitter</span>
          </div>

          {/* Instagram */}
          <div className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition">
            <FaInstagram className="text-pink-500 text-xl" />
            <span className="text-gray-700 font-medium">Instagram</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
