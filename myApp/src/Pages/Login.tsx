// src/pages/SignIn.tsx
import * as React from "react";
import {
  Box,
  Button,
  CssBaseline,
  FormControl,
  FormLabel,
  TextField,
  Typography,
  Card as MuiCard,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { AxiosInstance } from "../Route/AxiosInstance"; // your axios base setup

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "420px",
  padding: theme.spacing(3),
  margin: "auto",
  borderRadius: "16px",
  background: "linear-gradient(135deg, #ed42a6ff 0%, #ab32e8ff 100%)",
  color: "#fff",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15), 0 12px 40px rgba(0,0,0,0.2)",
}));

const SignInContainer = styled(Box)(({ theme }) => ({
  height: "100vh",
  display: "grid",
  placeItems: "center",
  background: "linear-gradient(rgba(46, 59, 228, 0.85), rgba(96, 222, 247, 0.85))",
  padding: theme.spacing(4),
}));

export default function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [passwordError, setPasswordError] = React.useState("");

  const validateInputs = () => {
    let isValid = true;

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email.");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required.");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInputs()) return;

    try {
      // 🔹 Check if user exists in JSON server
      const res = await AxiosInstance.get(`/users?email=${email}&password=${password}`);

      if (res.data.length > 0) {
        const user = res.data[0];
        // Ensure displayName is set for dashboard
        const userForDashboard = {
          ...user,
          displayName: user.displayName || user.name || "Guest",
        };
        localStorage.setItem("user", JSON.stringify(userForDashboard));
        toast.success(`Welcome back, ${userForDashboard.displayName}! 🎉`);
        navigate("/dashboard");
      } else {
        toast.error("Invalid email or password.");
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <>
      <CssBaseline />
      <SignInContainer>
        <Card>
          <Typography
            component="h1"
            variant="h4"
            sx={{ fontWeight: "bold", textAlign: "center", mb: 2 }}
          >
            Sign In
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* Email */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Email
              </FormLabel>
              <TextField
                required
                fullWidth
                id="email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={!!emailError}
                helperText={emailError}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000" },
                }}
              />
            </FormControl>

            {/* Password */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Password
              </FormLabel>
              <TextField
                required
                fullWidth
                type="password"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!passwordError}
                helperText={passwordError}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000" },
                }}
              />
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ fontWeight: "bold" }}
            >
              Sign In
            </Button>
          </Box>
        </Card>
      </SignInContainer>
    </>
  );
}
