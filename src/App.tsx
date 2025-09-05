import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop";
import DefaultLayout from "./Components/DefaultLayout";
import AuthLayout from "./Components/AuthLayout";
import DashboardLayout from "./Components/DashboardLayout";

// Public Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import FAQ from "./Pages/Faq";
import Affiliate from "./Pages/Affiliate";
import BuyDigitalAsset from "./Pages/BuyDigitalAsset";
import ContactUs from "./Pages/ContactUs";
import Cryptocurrency from "./Pages/Cryptocurrency";
import GoldInvestment from "./Pages/GoldInvestment";
import RealEstate from "./Pages/RealEstate";
import LoanPage from "./Pages/LoanPage";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import TermsAndConditions from "./Pages/TermsAndConditions";
import ForgotPassword from "./Pages/ForgotPassword";
import SignupSuccess from "./Pages/SignupSuccess";

// Dashboard Pages (inside /Dashboard folder)
import DashboardHome from "./Dashboard/DashboardHome";
import MakeDeposit from "./Dashboard/MakeDeposit";
import DepositConfirmation from "./Dashboard/DepositConfirmation";
import Withdrawal from "./Dashboard/Withdrawal";
import WithdrawalConfirmation from "./Dashboard/WithdrawalConfirmation";
import ActiveDeposits from "./Dashboard/ActiveDeposits";
import AccountHistory from "./Dashboard/AccountHistory";
import Referral from "./Dashboard/Referral";
import EditAccount from "./Dashboard/EditAccount";
import TwoFactorAuth from "./Dashboard/TwoFactorAuth";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop>
        <Routes>
          {/* 🌍 Public routes with Default layout */}
          <Route
            path="/"
            element={
              <DefaultLayout>
                <Home />
              </DefaultLayout>
            }
          />
          <Route
            path="/about"
            element={
              <DefaultLayout>
                <About />
              </DefaultLayout>
            }
          />
          <Route
            path="/faq"
            element={
              <DefaultLayout>
                <FAQ />
              </DefaultLayout>
            }
          />
          <Route
            path="/affiliate"
            element={
              <DefaultLayout>
                <Affiliate />
              </DefaultLayout>
            }
          />
          <Route
            path="/buy-digital-asset"
            element={
              <DefaultLayout>
                <BuyDigitalAsset />
              </DefaultLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <DefaultLayout>
                <ContactUs />
              </DefaultLayout>
            }
          />
          <Route
            path="/investment/cryptocurrency"
            element={
              <DefaultLayout>
                <Cryptocurrency />
              </DefaultLayout>
            }
          />
          <Route
            path="/investment/gold"
            element={
              <DefaultLayout>
                <GoldInvestment />
              </DefaultLayout>
            }
          />
          <Route
            path="/investment/real-estate"
            element={
              <DefaultLayout>
                <RealEstate />
              </DefaultLayout>
            }
          />
          <Route
            path="/investment/loan"
            element={
              <DefaultLayout>
                <LoanPage />
              </DefaultLayout>
            }
          />
          <Route
            path="/terms-and-conditions"
            element={
              <DefaultLayout>
                <TermsAndConditions />
              </DefaultLayout>
            }
          />

          {/* 🔑 Auth routes with Auth layout */}
          <Route
            path="/signup"
            element={
              <AuthLayout>
                <Signup />
              </AuthLayout>
            }
          />
          <Route
            path="/login"
            element={
              <AuthLayout>
                <Login />
              </AuthLayout>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <AuthLayout>
                <ForgotPassword />
              </AuthLayout>
            }
          />
          <Route
            path="/signup-success"
            element={
              <AuthLayout>
                <SignupSuccess />
              </AuthLayout>
            }
          />

          {/* 📊 Dashboard routes (all share DashboardLayout, no header/footer) */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="edit-account" element={<EditAccount />} />
            <Route path="make-deposit" element={<MakeDeposit />} />
            <Route path="deposit-confirmation" element={<DepositConfirmation />} />
            <Route path="withdrawal" element={<Withdrawal />} />
            <Route path="withdrawal-confirmation" element={<WithdrawalConfirmation />} />
            <Route path="active-deposit" element={<ActiveDeposits />} />
            <Route path="account-history" element={<AccountHistory />} />
            <Route path="referral-program" element={<Referral />} />
            <Route path="twofa" element={<TwoFactorAuth />} />
          </Route>
        </Routes>
      </ScrollToTop>
    </BrowserRouter>
  );
}

export default App;
