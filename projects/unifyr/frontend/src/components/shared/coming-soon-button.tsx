"use client";

import { forwardRef } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { showComingSoonToast } from "@/lib/toast";

export interface ComingSoonButtonProps extends Omit<ButtonProps, "onClick"> {
  /** Feature name to show in the toast (e.g., "Share", "Advanced filters") */
  featureName?: string;
  /** Whether to show as disabled (grayed out) instead of normal styling */
  showAsDisabled?: boolean;
}

/**
 * ComingSoonButton
 *
 * A button that shows a "Coming soon" toast when clicked.
 * Use this for features that are planned but not yet implemented.
 *
 * @example
 * ```tsx
 * // Basic usage - shows generic "Coming soon" toast
 * <ComingSoonButton>Share</ComingSoonButton>
 *
 * // With feature name - shows "Share is coming soon."
 * <ComingSoonButton featureName="Share">
 *   <Share size={16} /> Share
 * </ComingSoonButton>
 *
 * // Shown as disabled (grayed out)
 * <ComingSoonButton featureName="Filters" showAsDisabled>
 *   Filters
 * </ComingSoonButton>
 * ```
 */
export const ComingSoonButton = forwardRef<
  HTMLButtonElement,
  ComingSoonButtonProps
>(({ featureName, showAsDisabled, className, children, ...props }, ref) => {
  const handleClick = () => {
    showComingSoonToast(featureName);
  };

  return (
    <Button
      ref={ref}
      onClick={handleClick}
      aria-disabled={showAsDisabled}
      className={className}
      {...props}
      // Override disabled prop to allow click for toast
      disabled={false}
      style={
        showAsDisabled
          ? { opacity: 0.5, cursor: "not-allowed", ...props.style }
          : props.style
      }
    >
      {children}
    </Button>
  );
});

ComingSoonButton.displayName = "ComingSoonButton";
