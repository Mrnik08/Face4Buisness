import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import MuiCard from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import { GoogleIcon } from "../Components/CustomIcons";
import { useNavigate } from "react-router-dom";
import { AxiosInstance } from "../Route/AxiosInstance";
import { toast } from "react-hot-toast";
import { MenuItem, Select } from "@mui/material";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "450px",
  padding: theme.spacing(1),
  gap: theme.spacing(1),
  overflow: "visible",
  margin: "auto",
  borderRadius: "16px",
  background: "linear-gradient(135deg, #ed42b7ff 0%, #600835ff 100%)",
  color: "#fff",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15), 0 12px 40px rgba(0,0,0,0.2)",
}));

const SignUpContainer = styled(Box)(({ theme }) => ({
  height: "100vh",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  alignItems: "center",
  padding: theme.spacing(4),
  background:
    "linear-gradient(rgba(46, 59, 228, 0.85), rgba(96, 222, 247, 0.85))",
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    textAlign: "center",
  },
}));

export default function SignUp() {
  const navigate = useNavigate();

  // Controlled inputs
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [age, setAge] = React.useState("");
  const [gender, setGender] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Errors
  const [nameError, setNameError] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [ageError, setAgeError] = React.useState("");
  const [genderError, setGenderError] = React.useState("");
  const [passwordError, setPasswordError] = React.useState("");

  const validateInputs = () => {
    let isValid = true;

    if (!name.trim() || /\d/.test(name)) {
      setNameError("Name must not contain numbers.");
      isValid = false;
    } else {
      setNameError("");
    }

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email address.");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!password || password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (!age || isNaN(Number(age)) || Number(age) < 0) {
      setAgeError("Please enter a valid age.");
      isValid = false;
    } else {
      setAgeError("");
    }

    if (!gender) {
      setGenderError("Gender is required.");
      isValid = false;
    } else {
      setGenderError("");
    }

    return isValid;
  };

 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  if (!validateInputs()) return;

  try {
    const res = await AxiosInstance.post("/users", {
      name,
      email,
      password,
      age,
      gender,
    });

    if (res?.status === 200 || res?.status === 201 || res?.data?.success) {
      toast.success(res?.data?.message || "User registered successfully!");

     
      const newUser = {
        uid: Date.now().toString(), 
        displayName: name,
        email: email,
        photoURL: null,
        token: "dummy-token", // you can replace with JWT if backend provides
      };
      localStorage.setItem("user", JSON.stringify(newUser));

      // Clear inputs
      setName("");
      setEmail("");
      setPassword("");
      setAge("");
      setGender("");

      // ✅ Navigate to dashboard
      navigate("/login");
    } else {
      toast.error(
        res?.data?.message || "Registration failed. Please try again."
      );
    }
  } catch (err: any) {
    console.error(err);
    toast.error(err?.response?.data?.message || "Something went wrong!");
  }
};

  return (
    <>
      <CssBaseline />
      <SignUpContainer>
        {/* LEFT SIDE - Company Overview */}
        <Box sx={{ p: 4, color: "#fff" }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Welcome to Face4Business 🚀
          </Typography>
          <Typography variant="h6" sx={{ maxWidth: 500, opacity: 0.9 }}>
            Join a growing community where innovation meets simplicity. Manage
            your tasks, collaborate with teams, and achieve more — all in one
            powerful dashboard.
          </Typography>
        </Box>

        {/* RIGHT SIDE - Sign Up Card */}
        <Card>
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: "100%", fontWeight: "bold", textAlign: "center" }}
          >
            Sign up
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* Name */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Full Name
              </FormLabel>
              <TextField
                autoComplete="name"
                name="name"
                required
                type="text"
                fullWidth
                id="name"
                placeholder="Nikhil"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={!!nameError}
                helperText={nameError}
                FormHelperTextProps={{ sx: { color: '#ffcccc', fontWeight: 'bold' } }}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000" },
                }}
              />
            </FormControl>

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
                name="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={!!emailError}
                helperText={emailError}
                FormHelperTextProps={{ sx: { color: '#ffcccc', fontWeight: 'bold' } }}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000" },
                }}
              />
            </FormControl>

            {/* Age */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Age
              </FormLabel>
              <TextField
                required
                fullWidth
                id="age"
                type="number"
                placeholder="Your age"
                name="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                error={!!ageError}
                helperText={ageError}
                FormHelperTextProps={{ sx: { color: '#ffcccc', fontWeight: 'bold' } }}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000" },
                }}
              />
            </FormControl>

            {/* Gender */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Gender
              </FormLabel>
              <Select
                required
                fullWidth
                id="gender"
                name="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                displayEmpty
                sx={{ backgroundColor: "#fff", color: "#000" }}
              >
                <MenuItem value="">Gender</MenuItem>
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </Select>
            </FormControl>

            {/* Password */}
            <FormControl>
              <FormLabel sx={{ color: "white", fontWeight: "bold" }}>
                Create Password
              </FormLabel>
              <TextField
                required
                fullWidth
                name="password"
                type="password"
                placeholder="••••••"
                id="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!passwordError}
                helperText={passwordError}
                FormHelperTextProps={{ sx: { color: '#ffcccc', fontWeight: 'bold' } }}
                InputProps={{
                  sx: { backgroundColor: "#fff", color: "#000000ff" },
                }}
              />
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ fontWeight: "bold" }}
            >
              Sign up
            </Button>
          </Box>

          <Divider sx={{ color: "#fff" }}>
            <Typography sx={{ color: "#fff" }}>or</Typography>
          </Divider>

          {/* Google Button - White BG + Black text */}
          <Button
            fullWidth
            variant="outlined"
            onClick={() => navigate("/sign-up-google")}
            startIcon={<GoogleIcon />}
            sx={{
              backgroundColor: "#fff",
              color: "#000",
              borderColor: "#fff",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#f1f1f1" },
            }}
          >
            Sign up with Google
          </Button>

          <Typography sx={{ textAlign: "center", mt: 2, color: "#fff" }}>
            Already have an account?{" "}
            <Link
              href="/Login"
              variant="body2"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Sign in
            </Link>
          </Typography>
        </Card>
      </SignUpContainer>
    </>
  );
}
