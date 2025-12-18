import { useState } from "react";
import { Mail } from "lucide-react";
import LoginForm from "./partials/LoginForm";
import RegisterForm from "./partials/RegisterForm";

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white">
      
      {/* LEFT SECTION */}
      <div className="w-full md:w-5/12 bg-sky-500 p-8 text-white flex flex-col justify-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white/20 p-4 rounded-full">
            <Mail className="size-10" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2 text-center">
          Welcome to Chatty
        </h1>

        <p className="text-center opacity-90">
          Connect with friends and family, anytime and anywhere
        </p>

        <div className="mt-10 text-center">
          <p className="text-sm opacity-80">
            Join thousands of users today!
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full md:w-7/12 flex items-center justify-center items-center">
      {isLogin ? (
            <div className="w-full md:w-[400px]">
                <LoginForm onSwitch={() => setIsLogin(false)}/>
                  </div>
      ) : (
            <div className="w-full md:w-[400px]">
                <RegisterForm onSwitch={() => setIsLogin(true)}/>
                  </div>
      )
      }
      </div>
    </div>
  );
};

export default Auth;
