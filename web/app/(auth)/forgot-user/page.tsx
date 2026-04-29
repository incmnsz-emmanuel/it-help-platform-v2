"use client";

import * as React from "react";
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
  EyeOffRegular,
  EyeRegular,
  KeyRegular,
  MailRegular,
} from "@fluentui/react-icons";
import { AuthCard } from "../../components/AuthCard";
import { VerifyCodeStep } from "../../components/auth/VerifyCodeStep";
import {
  StepTransition,
  type StepDirection,
} from "../../components/auth/StepTransition";
import { useIsNarrow } from "../../components/auth/useIsNarrow";

type Step = "employee" | "method" | "verify" | "password";

const STEP_ORDER: Step[] = ["employee", "method", "verify", "password"];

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
  next: { width: "100%", marginTop: "20px" },
  methodList: {
    display: "flex",
    flexDirection: "column",
    rowGap: "8px",
  },
  methodButton: {
    width: "100%",
    paddingTop: "12px",
    paddingBottom: "12px",
    paddingLeft: "12px",
    paddingRight: "12px",
    height: "auto",
  },
  forgot: {
    color: tokens.colorBrandForegroundLink,
    textDecorationLine: "none",
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightSemibold,
    alignSelf: "flex-start",
  },
});

export default function ForgotUserPage() {
  const styles = useStyles();
  const router = useRouter();
  const isNarrow = useIsNarrow();
  const ctlSize: "medium" | "large" = isNarrow ? "large" : "medium";
  const [step, setStep] = React.useState<Step>("employee");
  const [direction, setDirection] = React.useState<StepDirection>("forward");
  const [employeeId, setEmployeeId] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);

  const goTo = (next: Step) => {
    const cur = STEP_ORDER.indexOf(step);
    const nxt = STEP_ORDER.indexOf(next);
    setDirection(nxt >= cur ? "forward" : "back");
    setStep(next);
  };

  let card: React.ReactNode;

  if (step === "employee") {
    card = (
      <AuthCard
        title="Recuperar tu usuario"
        description="Ingresa tu número de empleado para localizar tu cuenta."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (employeeId.trim()) goTo("method");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel
              htmlFor="forgot-user-id"
              required
              info="Solo puedes ingresar números."
            >
              Número de empleado
            </InfoLabel>
            <Input
              id="forgot-user-id"
              size={ctlSize}
              type="text"
              inputMode="numeric"
              value={employeeId}
              onChange={(_, d) => setEmployeeId(d.value.replace(/\D/g, ""))}
              autoFocus
            />
          </div>
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!employeeId.trim()}
          >
            Siguiente
          </Button>
        </form>
      </AuthCard>
    );
  } else if (step === "method") {
    card = (
      <AuthCard
        onBack={() => goTo("employee")}
        email={`Empleado #${employeeId}`}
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
        email={`Empleado #${employeeId}`}
        onBack={() => goTo("method")}
        onSuccess={() => router.push("/signin")}
      />
    );
  } else {
    card = (
      <AuthCard
        onBack={() => goTo("method")}
        email={`Empleado #${employeeId}`}
        title="Ingresa tu contraseña"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (password) router.push("/signin");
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
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!password}
          >
            Continuar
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
