import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { HiUserCircle } from "react-icons/hi2";

import Card from "../common/Card";
import Button from "../common/Button";

function LoginCard() {
  return (
    <Card className="max-w-md w-full">
      <div className="flex flex-col items-center text-center">

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-6">
          <HiUserCircle className="text-[#003B73] text-5xl" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-[#003B73]">
          Executive Login
        </h2>

        {/* Description */}
        <p className="text-slate-600 mt-4 leading-7">
          Secure access for executives, production managers,
          supervisors and administrators.
        </p>

        {/* Button */}
        <Link
          to="/login"
          className="w-full mt-8"
        >
          <Button fullWidth>
            <span className="flex items-center justify-center gap-2">
              Login
              <HiArrowRight />
            </span>
          </Button>
        </Link>

      </div>
    </Card>
  );
}

export default LoginCard;