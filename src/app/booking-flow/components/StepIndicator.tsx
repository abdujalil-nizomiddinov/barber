'use client';
import React from 'react';
import { Check } from 'lucide-react';

type StepIndicatorProps = {
  currentStep: number;
  steps: string[];
};

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="w-full" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={steps.length}>
      {/* Jarayon paneli (Progress bar) */}
      <div className="h-1 bg-zinc-800 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
            background: 'linear-gradient(90deg, #A07830, #E8C96A)',
          }}
        />
      </div>

      {/* Bosqich belgilari (Step dots) */}
      <div className="flex items-center justify-between">
        {steps.map((label, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;

          return (
            <div key={`step-dot-${label}`} className="flex flex-col items-center gap-1.5">
              <div
                className="step-indicator"
                style={{
                  background: isCompleted
                    ? 'rgba(201,168,76,0.15)'
                    : isActive
                    ? 'linear-gradient(135deg, #A07830, #C9A84C)'
                    : '#1A1A1A',
                  border: isCompleted
                    ? '1px solid rgba(201,168,76,0.4)'
                    : isActive
                    ? 'none' :'1px solid #2A2A2A',
                  color: isCompleted ? '#C9A84C' : isActive ? '#0A0A0A' : '#555',
                }}
                aria-current={isActive ? 'step' : undefined}
              >
                {isCompleted ? <Check size={14} aria-label="Bajarildi" /> : stepNum}
              </div>
              <span
                className="text-xs font-500 hidden sm:block"
                style={{ color: isActive ? '#C9A84C' : isCompleted ? '#888' : '#444' }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}