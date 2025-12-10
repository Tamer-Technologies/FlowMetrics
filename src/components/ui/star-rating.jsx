import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export const StarRating = ({
  rating = 0,
  maxRating = 5,
  size = 24,
  className = "",
  showValue = false,
  color,
}) => {
  const getStarFill = (index) => {
    const fillAmount = Math.min(Math.max(rating - index, 0), 1);
    return fillAmount;
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center">
        {[...Array(maxRating)].map((_, index) => {
          const fillAmount = getStarFill(index);

          return (
            <div
              key={index}
              className="relative inline-block"
              style={{ width: size, height: size }}
            >
              <Star
                size={size}
                className="absolute top-0 left-0 text-gray-300"
                fill="currentColor"
              />

              <div
                className="absolute top-0 left-0 overflow-hidden"
                style={{ width: `${fillAmount * 100}%` }}
              >
                <Star
                  size={size}
                  className={cn("text-yellow-400", color)}
                  fill="currentColor"
                />
              </div>
            </div>
          );
        })}
      </div>

      {showValue && (
        <span className="ml-2 text-sm font-medium text-muted-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};
