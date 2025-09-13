// src/pages/Dashboard.tsx
import React, { useEffect, useState } from "react";
import { signOutUser } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { Avatar, Box, Button, Typography, Card } from "@mui/material";

interface UserData {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  token: string;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    } else {
      navigate("/"); // redirect if no user
    }
  }, [navigate]);

  const handleSignOut = async () => {
    await signOutUser();
    navigate("/");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "linear-gradient(to right, #6a11cb, #2575fc)",
      }}
    >
      <Card
        sx={{
          p: 4,
          borderRadius: "16px",
          textAlign: "center",
          maxWidth: 400,
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        }}
      >
        {user && (
          <>
            <Avatar
              src={user.photoURL || undefined}
              alt={user.displayName || "User"}
              sx={{ width: 80, height: 80, margin: "0 auto 16px" }}
            />
            <Typography variant="h5" fontWeight="bold">
              Welcome, {user.displayName || "Guest"} 🎉
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, mb: 3 }}>
              You are logged in with <strong>{user.email}</strong>
            </Typography>
            <Button
              variant="contained"
              color="error"
              onClick={handleSignOut}
              sx={{ fontWeight: "bold" }}
            >
              Sign Out
            </Button>
          </>
        )}
      </Card>
    </Box>
  );
};

export default Dashboard;
