import { useNavigate } from "react-router-dom";
import { Button } from "./button";

export function SignInButton() {
  const navigate = useNavigate();
  return (
    <Button
      onClick={() => navigate("/auth/login")}
      className="bg-gold hover:bg-amber-600 text-navy font-bold border-none"
    >
      Sign In
    </Button>
  );
}
