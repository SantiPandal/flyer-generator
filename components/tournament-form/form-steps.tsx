import { Check } from "lucide-react"

interface FormStepsProps {
  currentStep: number
  steps: string[]
}

export function FormSteps({ currentStep, steps }: FormStepsProps) {
  return (
    <div className="flex items-center justify-center space-x-4">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center">
          <div className="flex items-center space-x-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                index < currentStep
                  ? "bg-accent text-accent-foreground"
                  : index === currentStep
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
            </div>
            <span className={`font-mono text-sm ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
              {step}
            </span>
          </div>

          {index < steps.length - 1 && (
            <div className={`w-12 h-0.5 mx-4 ${index < currentStep ? "bg-accent" : "bg-muted"}`} />
          )}
        </div>
      ))}
    </div>
  )
}
