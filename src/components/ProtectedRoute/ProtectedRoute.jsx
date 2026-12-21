import { useEffect } from "react";
import { Navigate } from "react-router-dom";

// Só mostra a página de artigos salvos para quem está logado
function ProtectedRoute({ isLoggedIn, isChecking, onUnauthorized, children }) {
  const shouldRedirect = !isChecking && !isLoggedIn;

  useEffect(() => {
    if (shouldRedirect) {
      onUnauthorized();
    }
  }, [shouldRedirect, onUnauthorized]);

  if (isChecking) {
    return null;
  }

  return isLoggedIn ? children : <Navigate to="/" replace />;
}

export default ProtectedRoute;
