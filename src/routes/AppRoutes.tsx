import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import LoginForm from "../components/LoginForm";
import OtpForm from "../components/OtpForm";
import SignUpForm from "../components/SignUpForm";
import CompleteSignUpForm from "../components/CompleteSignUpForm";
import ForgotPasswordForm from "../components/ForgotPasswordForm";
import ResetPasswordForm from "../components/ResetPasswordForm";
import RecoverAccountForm from "../components/RecoverAccountForm";

export const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginForm />} />
    <Route path="/otp" element={<OtpForm />} />
    <Route path="/signup" element={<SignUpForm />} />
    <Route path="/complete-signup" element={<CompleteSignUpForm />} />
    <Route path="/forgot-password" element={<ForgotPasswordForm />} />
    <Route path="/reset-password" element={<ResetPasswordForm />} />
    <Route path="/recover-account" element={<RecoverAccountForm />} />
    <Route path="/dashboard" element={<PrivateRoute><div>Dashboard Page</div></PrivateRoute>} />
  </Routes>
);