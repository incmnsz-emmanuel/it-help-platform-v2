"use client";

import * as React from "react";
import {
  Link as FluentLink,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { AuthCard } from "../AuthCard";

const LENGTH = 6;

const useStyles = makeStyles({
  codeRow: {
    display: "flex",
    justifyContent: "center",
    columnGap: tokens.spacingHorizontalS,
  },
  codeInput: {
    width: "44px",
    height: "52px",
    textAlign: "center",
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    backgroundColor: "transparent",
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRight: `1px solid ${tokens.colorNeutralStroke1}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    borderLeft: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: tokens.borderRadiusMedium,
    outline: "none",
    transitionProperty: "border-color, box-shadow",
    transitionDuration: "100ms",
    ":focus": {
      borderTopColor: tokens.colorBrandStroke1,
      borderRightColor: tokens.colorBrandStroke1,
      borderBottomColor: tokens.colorBrandStroke1,
      borderLeftColor: tokens.colorBrandStroke1,
      boxShadow: `0 0 0 1px ${tokens.colorBrandStroke1}`,
    },
  },
  resend: {
    alignSelf: "center",
    marginTop: tokens.spacingVerticalS,
  },
});

export function VerifyCodeStep({
  email,
  onBack,
  onSuccess,
}: {
  email: string;
  onBack: () => void;
  onSuccess: () => void;
}) {
  const styles = useStyles();
  const [digits, setDigits] = React.useState<string[]>(() =>
    Array(LENGTH).fill(""),
  );
  const inputs = React.useRef<Array<HTMLInputElement | null>>([]);

  const setDigit = (idx: number, value: string) => {
    setDigits((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  const handleChange = (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const raw = e.target.value.replace(/\D/g, "");
    if (!raw) {
      setDigit(idx, "");
      return;
    }
    if (raw.length === 1) {
      setDigit(idx, raw);
      if (idx < LENGTH - 1) inputs.current[idx + 1]?.focus();
      if (idx === LENGTH - 1) {
        const final = [...digits];
        final[idx] = raw;
        if (final.every((d) => d !== "")) onSuccess();
      }
      return;
    }
    // pasted multiple chars
    const chars = raw.slice(0, LENGTH - idx).split("");
    setDigits((prev) => {
      const next = [...prev];
      chars.forEach((c, i) => (next[idx + i] = c));
      const lastIdx = idx + chars.length - 1;
      const focusIdx = Math.min(lastIdx + 1, LENGTH - 1);
      requestAnimationFrame(() => inputs.current[focusIdx]?.focus());
      if (next.every((d) => d !== "")) {
        requestAnimationFrame(() => onSuccess());
      }
      return next;
    });
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < LENGTH - 1) {
      inputs.current[idx + 1]?.focus();
    }
  };

  return (
    <AuthCard
      onBack={onBack}
      email={email}
      title="Verifica tu correo"
      description="Ingresa el código que enviamos a tu dirección de correo."
    >
      <div className={styles.codeRow}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            className={styles.codeInput}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={LENGTH}
            value={d}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            aria-label={`Dígito ${i + 1}`}
          />
        ))}
      </div>
      <FluentLink className={styles.resend} href="#" onClick={(e) => e.preventDefault()}>
        Reenviar código
      </FluentLink>
    </AuthCard>
  );
}
