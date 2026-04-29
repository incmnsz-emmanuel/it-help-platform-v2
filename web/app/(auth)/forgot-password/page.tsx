"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Dropdown,
  Field,
  InfoLabel,
  Input,
  Option,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import {
  CalendarLtrRegular,
  ChevronRightRegular,
  EyeOffRegular,
  EyeRegular,
  MailRegular,
} from "@fluentui/react-icons";
import { AuthCard } from "../../components/AuthCard";
import { VerifyCodeStep } from "../../components/auth/VerifyCodeStep";
import {
  StepTransition,
  type StepDirection,
} from "../../components/auth/StepTransition";
import { useIsNarrow } from "../../components/auth/useIsNarrow";

type Step = "email" | "method" | "verify" | "dob" | "newPassword";

const STEP_ORDER: Step[] = [
  "email",
  "method",
  "verify",
  "dob",
  "newPassword",
];

const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const DAYS = Array.from({ length: 31 }, (_, i) => `${i + 1}`);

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
  dobRow: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)",
    columnGap: "8px",
  },
  fullWidth: { width: "100%", minWidth: 0 },
  alt: {
    textAlign: "center",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
  },
});

export default function ForgotPasswordPage() {
  const styles = useStyles();
  const router = useRouter();
  const isNarrow = useIsNarrow();
  const ctlSize: "medium" | "large" = isNarrow ? "large" : "medium";

  const [step, setStep] = React.useState<Step>("email");
  const [direction, setDirection] = React.useState<StepDirection>("forward");
  const [email, setEmail] = React.useState("");
  const [month, setMonth] = React.useState("");
  const [day, setDay] = React.useState("");
  const [year, setYear] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [passwordConfirm, setPasswordConfirm] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);
  const [showPwdConfirm, setShowPwdConfirm] = React.useState(false);

  const goTo = (next: Step) => {
    const cur = STEP_ORDER.indexOf(step);
    const nxt = STEP_ORDER.indexOf(next);
    setDirection(nxt >= cur ? "forward" : "back");
    setStep(next);
  };

  const dobValid = !!(month && day && /^\d{4}$/.test(year));
  const passwordRulesOk =
    password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password);
  const passwordValid =
    passwordRulesOk && password === passwordConfirm && password.length > 0;

  let card: React.ReactNode;

  if (step === "email") {
    card = (
      <AuthCard
        title="Restablecer contraseña"
        description="Ingresa el correo asociado a tu cuenta."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) goTo("method");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel
              htmlFor="forgot-pwd-email"
              required
              info="Usa el correo institucional asociado a tu cuenta."
            >
              Correo electrónico
            </InfoLabel>
            <Input
              id="forgot-pwd-email"
              size={ctlSize}
              type="email"
              value={email}
              onChange={(_, d) => setEmail(d.value)}
              autoFocus
            />
          </div>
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
      </AuthCard>
    );
  } else if (step === "method") {
    card = (
      <AuthCard
        onBack={() => goTo("email")}
        email={email}
        title="¿Cómo deseas restablecer tu contraseña?"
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
              Restablecer mediante correo electrónico
            </span>
            <ChevronRightRegular />
          </Button>
          <Button
            size={ctlSize}
            className={styles.methodButton}
            icon={<CalendarLtrRegular />}
            iconPosition="before"
            onClick={() => goTo("dob")}
          >
            <span style={{ flex: 1, textAlign: "left" }}>
              Otra autenticación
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
        onSuccess={() => goTo("newPassword")}
      />
    );
  } else if (step === "dob") {
    card = (
      <AuthCard
        onBack={() => goTo("method")}
        email={email}
        title="Confirma tu identidad"
        description="Ingresa la fecha de nacimiento registrada en tu cuenta."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (dobValid) goTo("newPassword");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel htmlFor="forgot-pwd-dob-month" required>
              Fecha de nacimiento
            </InfoLabel>
            <div className={styles.dobRow}>
              <Dropdown
                id="forgot-pwd-dob-month"
                size={ctlSize}
                className={styles.fullWidth}
                placeholder="Mes"
                value={month}
                selectedOptions={month ? [month] : []}
                onOptionSelect={(_, d) => setMonth(d.optionValue ?? "")}
              >
                {MONTHS.map((m) => (
                  <Option key={m} value={m}>
                    {m}
                  </Option>
                ))}
              </Dropdown>
              <Dropdown
                size={ctlSize}
                className={styles.fullWidth}
                placeholder="Día"
                value={day}
                selectedOptions={day ? [day] : []}
                onOptionSelect={(_, d) => setDay(d.optionValue ?? "")}
              >
                {DAYS.map((dd) => (
                  <Option key={dd} value={dd}>
                    {dd}
                  </Option>
                ))}
              </Dropdown>
              <Input
                size={ctlSize}
                className={styles.fullWidth}
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={year}
                onChange={(_, d) =>
                  setYear(d.value.replace(/\D/g, "").slice(0, 4))
                }
                placeholder="AAAA"
              />
            </div>
          </div>
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!dobValid}
          >
            Continuar
          </Button>
        </form>
      </AuthCard>
    );
  } else {
    card = (
      <AuthCard
        onBack={() => goTo("method")}
        email={email}
        title="Crea una nueva contraseña"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (passwordValid) router.push("/signin");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel
              htmlFor="forgot-new-pwd"
              required
              info="La contraseña debe de tener 8 caracteres, al menos una mayúscula y al menos una minúscula."
            >
              Nueva contraseña
            </InfoLabel>
            <Input
              id="forgot-new-pwd"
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
          </div>
          <Field label="Repetir contraseña" required className={styles.field}>
            <Input
              size={ctlSize}
              type={showPwdConfirm ? "text" : "password"}
              value={passwordConfirm}
              onChange={(_, d) => setPasswordConfirm(d.value)}
              contentAfter={
                <Button
                  appearance="transparent"
                  size="small"
                  icon={
                    showPwdConfirm ? <EyeOffRegular /> : <EyeRegular />
                  }
                  aria-label={
                    showPwdConfirm
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  onClick={() => setShowPwdConfirm((v) => !v)}
                />
              }
            />
          </Field>
          <Button
            type="submit"
            size={ctlSize}
            appearance="primary"
            className={styles.next}
            disabled={!passwordValid}
          >
            Restablecer contraseña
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
