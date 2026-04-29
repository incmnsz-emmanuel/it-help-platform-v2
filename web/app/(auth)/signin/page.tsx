"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Field,
  InfoLabel,
  Input,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import {
  ChevronRightRegular,
  KeyRegular,
  MailRegular,
  EyeRegular,
  EyeOffRegular,
} from "@fluentui/react-icons";
import { AuthCard } from "../../components/AuthCard";
import { VerifyCodeStep } from "../../components/auth/VerifyCodeStep";
import {
  StepTransition,
  type StepDirection,
} from "../../components/auth/StepTransition";
import { useIsNarrow } from "../../components/auth/useIsNarrow";

const useStyles = makeStyles({
  form: {
    display: "flex",
    flexDirection: "column",
    rowGap: "16px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    "> :first-child": { marginBottom: "6px" },
  },
  forgot: {
    alignSelf: "flex-start",
    color: tokens.colorBrandForegroundLink,
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightSemibold,
    textDecorationLine: "none",
    ":hover": {
      color: tokens.colorBrandForegroundLinkHover,
      textDecorationLine: "underline",
    },
  },
  next: { width: "100%", marginTop: "20px" },
  alt: {
    textAlign: "center",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
  },
  brandLink: {
    color: tokens.colorBrandForegroundLink,
    fontWeight: tokens.fontWeightSemibold,
    textDecorationLine: "none",
    ":hover": {
      color: tokens.colorBrandForegroundLinkHover,
      textDecorationLine: "underline",
    },
  },
  methodList: {
    display: "flex",
    flexDirection: "column",
    rowGap: "8px",
  },
  methodButton: {
    width: "100%",
    justifyContent: "flex-start",
    paddingTop: "12px",
    paddingBottom: "12px",
    paddingLeft: "12px",
    paddingRight: "12px",
    height: "auto",
  },
});

type Step = "email" | "method" | "verify" | "password";

const STEP_ORDER: Step[] = ["email", "method", "verify", "password"];

export default function SignInPage() {
  const styles = useStyles();
  const router = useRouter();
  const isNarrow = useIsNarrow();
  const ctlSize: "medium" | "large" = isNarrow ? "large" : "medium";
  const [step, setStep] = React.useState<Step>("email");
  const [direction, setDirection] = React.useState<StepDirection>("forward");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);

  const goTo = (next: Step) => {
    const cur = STEP_ORDER.indexOf(step);
    const nxt = STEP_ORDER.indexOf(next);
    setDirection(nxt >= cur ? "forward" : "back");
    setStep(next);
  };

  let card: React.ReactNode;

  if (step === "email") {
    card = (
      <AuthCard title="Iniciar sesión">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) goTo("method");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel
              htmlFor="signin-email"
              info="Usa el correo institucional asociado a tu cuenta del Centro de apoyo de TI."
            >
              Correo electrónico
            </InfoLabel>
            <Input
              id="signin-email"
              size={ctlSize}
              type="email"
              value={email}
              onChange={(_, d) => setEmail(d.value)}
              autoFocus
            />
          </div>
          <Link href="/forgot-user" className={styles.forgot}>
            ¿Olvidaste tu usuario?
          </Link>
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!email.trim()}
          >
            Siguiente
          </Button>
        </form>
        <div className={styles.alt}>
          ¿Nuevo aquí?{" "}
          <Link href="/signup" className={styles.brandLink}>
            Crear una cuenta
          </Link>
        </div>
      </AuthCard>
    );
  } else if (step === "method") {
    card = (
      <AuthCard
        onBack={() => goTo("email")}
        email={email}
        title="¿Cómo deseas autenticarte?"
      >
        <div className={styles.methodList}>
          <Button
            size={ctlSize}
            className={styles.methodButton}
            icon={<MailRegular />}
            iconPosition="before"
            onClick={() => goTo("verify")}
          >
            <span style={{ flex: 1, textAlign: "left" }}>
              Autenticar a través del correo electrónico
            </span>
            <ChevronRightRegular />
          </Button>
          <Button
            size={ctlSize}
            className={styles.methodButton}
            icon={<KeyRegular />}
            iconPosition="before"
            onClick={() => goTo("password")}
          >
            <span style={{ flex: 1, textAlign: "left" }}>
              Autenticar con la contraseña
            </span>
            <ChevronRightRegular />
          </Button>
        </div>
      </AuthCard>
    );
  } else if (step === "verify") {
    card = (
      <VerifyCodeStep
        email={email}
        onBack={() => goTo("method")}
        onSuccess={() => router.push("/")}
      />
    );
  } else {
    card = (
      <AuthCard
        onBack={() => goTo("method")}
        email={email}
        title="Ingresa tu contraseña"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (password) router.push("/");
          }}
          className={styles.form}
        >
          <Field label="Contraseña" required className={styles.field}>
            <Input
              size={ctlSize}
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={(_, d) => setPassword(d.value)}
              autoFocus
              contentAfter={
                <Button
                  appearance="transparent"
                  size="small"
                  icon={showPwd ? <EyeOffRegular /> : <EyeRegular />}
                  aria-label={
                    showPwd ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  onClick={() => setShowPwd((v) => !v)}
                />
              }
            />
          </Field>
          <Link href="/forgot-password" className={styles.forgot}>
            ¿Olvidaste tu contraseña?
          </Link>
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!password}
          >
            Iniciar sesión
          </Button>
        </form>
      </AuthCard>
    );
  }

  return (
    <StepTransition step={step} direction={direction}>
      {card}
    </StepTransition>
  );
}
