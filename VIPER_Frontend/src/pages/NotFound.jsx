import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-mono font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-4">Page not found</p>
        <a href="/" className="text-primary hover:underline font-mono">
          Return to Mission Control
        </a>
      </div>
    </div>
  );
};

export default NotFound;
