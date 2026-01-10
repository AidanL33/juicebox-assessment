"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TextInput from "@/components/form/TextInput";
import { useFormData } from "@/context/FormContext";
import LottiePlayer from "@/components/animations/LottiePlayer";
import animationData from "@/public/lottie/JB2G_JAI.json";

export default function FormPage() {
  const router = useRouter();
  const { data, setData } = useFormData();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const next = () => {
    if (step === 1 && !data.firstName) {
      setError("First name is required");
      return;
    }

    if (step === 2 && !data.email) {
      setError("Email is required");
      return;
    }

    setError("");

    if (step === 2) {
      router.push("/result");
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      router.push("/tutorial");
    } else {
      setStep(step - 1);
    }
  };

  const isStep1Valid = data.firstName.trim().length > 0;
  const isStep2Valid = data.email.trim().length > 0;

  return (
    <main className="form">
      <header className="tutorial_header">
        <button className="tutorial_icon" onClick={handleBack}>
          ←
        </button>
        <div className="tutorial_logo">juicebox</div>
        <div />
      </header>

      {/* MAIN CONTENT */}
      <div className="form_content">
        <div className="form_visual">
          <LottiePlayer animationData={animationData} />
        </div>

        {step === 1 && (
          <p>Let’s start with the basics. Type in your first name.</p>
        )}

        {step === 2 && (
          <p>How should we contact you? Type in your email address.</p>
        )}
      </div>

      {/* STICKY INPUT */}
      <div className="form_input">
        {step === 1 && (
          <TextInput
            placeholder="First name"
            value={data.firstName}
            onChange={(value) =>
              setData((prev) => ({ ...prev, firstName: value }))
            }
            error={error}
            onSubmit={next}
            isDisabled={!isStep1Valid}
          />
        )}

        {step === 2 && (
          <TextInput
            placeholder="Email address"
            type="email"
            value={data.email}
            onChange={(value) => setData((prev) => ({ ...prev, email: value }))}
            error={error}
            onSubmit={next}
            isDisabled={!isStep2Valid}
          />
        )}
      </div>
    </main>
  );
}
