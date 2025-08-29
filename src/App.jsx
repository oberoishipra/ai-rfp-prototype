import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileUp, FileText, CheckCircle, Download } from "lucide-react";

export default function App() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Upload RFP",
      icon: <FileUp size={40} />,
      desc: "Upload an RFP document to begin. The system will parse requirements automatically."
    },
    {
      title: "Extract Questions",
      icon: <FileText size={40} />,
      desc: "The AI extracts key questions and compliance points for review."
    },
    {
      title: "Draft Responses",
      icon: <CheckCircle size={40} />,
      desc: "AI generates draft answers using your knowledge base and past proposals."
    },
    {
      title: "Export Proposal",
      icon: <Download size={40} />,
      desc: "Download a polished proposal in Word or PDF format, ready to submit."
    }
  ];

  return (
    <div className="app-container">
      <div className="card">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>{steps[step].icon} {steps[step].title}</h2>
          <p>{steps[step].desc}</p>
        </motion.div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button
          onClick={() => setStep(step === steps.length - 1 ? 0 : step + 1)}
        >
          {step === steps.length - 1 ? "Restart" : "Next"}
        </button>
      </div>
    </div>
  );
}