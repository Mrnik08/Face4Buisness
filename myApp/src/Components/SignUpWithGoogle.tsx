// src/components/SignUpWithGoogle.tsx
import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import CircularProgress from "@mui/material/CircularProgress";
import GoogleIcon from "@mui/icons-material/Google";
import { signInWithGoogle, signOutUser } from "../firebase/firebaseConfig";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type UserData = {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
  token?: string;
};

const SignUpWithGoogle: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [user, setUser] = React.useState<UserData | null>(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? (JSON.parse(raw) as UserData) : null;
    } catch {
      return null;
    }
  });

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const u = await signInWithGoogle();
      if (u) {
        toast.success("Signed in with Google!");
        setUser(u);
        // navigate to dashboard (optional)
        navigate("/dashboard");
      }
    } catch (err: any) {
      console.error("Google sign-in error", err);
      toast.error(err?.message || "Failed to sign in with Google");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setUser(null);
      toast.success("Signed out");
    } catch (err: any) {
      console.error(err);
      toast.error("Sign out failed");
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 420,
        mx: "auto",
        mt: 6,
        p: 4,
        borderRadius: 2,
        boxShadow: 3,
        bgcolor: "background.paper",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center",
      }}
    >
      <Typography variant="h5" fontWeight="bold">
        Sign in with Google
      </Typography>

      {user ? (
        <>
          <Avatar
            src={user.photoURL || undefined}
            alt={user.displayName || "user"}
            sx={{ width: 80, height: 80 }}
          />
          <Typography variant="h6">{user.displayName}</Typography>
          <Typography color="text.secondary">{user.email}</Typography>

          <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
            <Button variant="outlined" onClick={handleSignOut}>
              Sign out
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                // Example: navigate to dashboard
                navigate("/dashboard");
              }}
            >
              Go to Dashboard
            </Button>
          </Box>
        </>
      ) : (
        <>
          <Button
            variant="contained"
            startIcon={
              loading ? <CircularProgress size={18} color="inherit" /> : <GoogleIcon />
            }
            onClick={handleGoogleSignIn}
            disabled={loading}
            sx={{
              bgcolor: "#fff",
              color: "#000",
              px: 3,
              py: 1,
              fontWeight: "bold",
              "&:hover": { bgcolor: "#f3f3f3" },
            }}
          >
            {loading ? "Connecting..." : "Sign in with Google"}
          </Button>

        </>
      )}
    </Box>
  );
};

export default SignUpWithGoogle;
