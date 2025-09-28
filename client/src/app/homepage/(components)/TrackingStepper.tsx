import { StudentRequestData } from "@/types/student";
import React from "react";
import { CheckCircle2Icon } from "lucide-react";

type TrackingStepperProps = {
  request: StudentRequestData;
};

const stepsOrder = ["RECEIVED", "IN PROCESS", "APPROVED", "FOR RELEASING", "RELEASED"];

const TrackingStepper = ({ request }: TrackingStepperProps) => {
  let stepData = stepsOrder.map((status) => {
    const log = request.statusLogs.find((l) => l.status === status);
    return {
      label: status,
      completed: !!log,
      updatedAt: log?.updatedAt,
      updatedBy: log?.updatedBy,
    };
  });

  stepData = stepData.reverse();

  const formatDate = (isoDate?: string) =>
    isoDate
      ? new Date(isoDate).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })
      : "";

  return (
    <div className="mt-10 flex flex-col items-start">
      {stepData.map((step, index) => {
        const nextStep = stepData[index + 1];
        const lineColor =
          step.completed && nextStep?.completed ? "border-gray-500" : "border-gray-300";

        return (
          <div key={step.label} className="flex items-start">
            <div className="flex flex-col items-center mr-4">
              <CheckCircle2Icon
                size={24}
                className={step.completed ? "text-green-600" : "text-gray-300"}
              />
              {index < stepData.length - 1 && (
                <div className={`w-px h-16 border-l-4 ${lineColor}`}></div>
              )}
            </div>

            <div className={`text-lg ${step.completed ? "text-black" : "text-gray-400"}`}>
              <div className="font-semibold">{step.label}</div>
              {step.completed && (
                <div className="text-sm text-gray-500">
                  <div>
                    By: {step.updatedBy?.fullName || "Unknown"} ({step.updatedBy?.office || "N/A"})
                  </div>
                  <div>
                    As of {formatDate(step.updatedAt)}
                  </div>

                  {/* Special text for FOR RELEASING */}
                  {step.label === "FOR RELEASING" && (
                    <div className="text-blue-800 font-medium">
                      MONDAY TO FRIDAY AND UNTIL 5:00PM
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TrackingStepper;

