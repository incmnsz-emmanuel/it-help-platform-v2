"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Checkbox,
  Combobox,
  Dropdown,
  Field,
  InfoLabel,
  Input,
  Option,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { EyeRegular, EyeOffRegular } from "@fluentui/react-icons";
import { AuthCard } from "../../components/AuthCard";
import { VerifyCodeStep } from "../../components/auth/VerifyCodeStep";
import {
  StepTransition,
  type StepDirection,
} from "../../components/auth/StepTransition";
import { useIsNarrow } from "../../components/auth/useIsNarrow";

type Step = "email" | "verify" | "details" | "name";

const STEP_ORDER: Step[] = ["email", "verify", "details", "name"];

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

const DEPARTMENTS = [
  "Subdirección de Informática",
  "Subdirección de Sistemas",
  "Recursos Humanos",
  "Dirección Médica",
  "Enfermería",
  "Investigación",
  "Enseñanza",
  "Administración",
  "Finanzas",
  "Servicios Generales",
];

const useStyles = makeStyles({
  form: {
    display: "flex",
    flexDirection: "column",
    rowGap: "16px",
  },
  next: { width: "100%", marginTop: "20px" },
  dobRow: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)",
    columnGap: "8px",
  },
  shrink: { minWidth: 0 },
  field: {
    display: "flex",
    flexDirection: "column",
    "> :first-child": { marginBottom: "6px" },
  },
  fullWidth: { width: "100%", minWidth: 0 },
  alt: {
    textAlign: "center",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
  },
  agree: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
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
});

export default function SignUpPage() {
  const styles = useStyles();
  const router = useRouter();
  const isNarrow = useIsNarrow();
  const ctlSize: "medium" | "large" = isNarrow ? "large" : "medium";
  const [step, setStep] = React.useState<Step>("email");
  const [direction, setDirection] = React.useState<StepDirection>("forward");

  const goTo = (next: Step) => {
    const cur = STEP_ORDER.indexOf(step);
    const nxt = STEP_ORDER.indexOf(next);
    setDirection(nxt >= cur ? "forward" : "back");
    setStep(next);
  };

  const [email, setEmail] = React.useState("");
  const [addAuthInfo, setAddAuthInfo] = React.useState(false);
  const [month, setMonth] = React.useState("");
  const [day, setDay] = React.useState("");
  const [year, setYear] = React.useState("");
  const [addPassword, setAddPassword] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [passwordConfirm, setPasswordConfirm] = React.useState("");
  const [showPwd, setShowPwd] = React.useState(false);
  const [showPwdConfirm, setShowPwdConfirm] = React.useState(false);
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [employeeId, setEmployeeId] = React.useState("");
  const [department, setDepartment] = React.useState("");

  let card: React.ReactNode;

  if (step === "email") {
    card = (
      <AuthCard title="Crear una cuenta">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) goTo("verify");
          }}
          className={styles.form}
        >
          <div className={styles.field}>
            <InfoLabel
              htmlFor="signup-email"
              required
              info="Usa tu correo institucional. Si aún no tienes uno, contacta a la Subdirección de TI."
            >
              Correo electrónico
            </InfoLabel>
            <Input
              id="signup-email"
              size={ctlSize}
              type="email"
              value={email}
              onChange={(_, d) => setEmail(d.value)}
              autoFocus
            />
          </div>
          <Button size={ctlSize}
            type="submit"
            appearance="primary"
            className={styles.next}
            disabled={!email.trim()}
          >
            Siguiente
          </Button>
        </form>
        <div className={styles.alt}>
          ¿Ya tienes cuenta?{" "}
          <Link href="/signin" className={styles.brandLink}>
            Iniciar sesión
          </Link>
        </div>
      </AuthCard>
    );
  } else if (step === "verify") {
    card = (
      <VerifyCodeStep
        email={email}
        onBack={() => goTo("email")}
        onSuccess={() => goTo("details")}
      />
    );
  } else if (step === "details") {
    const dobValid = !!(month && day && /^\d{4}$/.test(year));
    const passwordRulesOk =
      password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password);
    const passwordValid =
      passwordRulesOk && password === passwordConfirm && password.length > 0;
    const detailsValid =
      (!addAuthInfo || dobValid) && (!addPassword || passwordValid);

    card = (
      <AuthCard
        onBack={() => goTo("verify")}
        email={email}
        title="Agrega algunos detalles"
        description="Agregar detalles de autenticación extra"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (detailsValid) goTo("name");
          }}
          className={styles.form}
        >
          <Checkbox
            checked={addAuthInfo}
            onChange={(_, d) => setAddAuthInfo(d.checked === true)}
            label="¿Deseas agregar información, como método de autenticación para restablecer tu contraseña de forma segura?"
          />
          {addAuthInfo && (
            <div className={styles.field}>
              <InfoLabel
                htmlFor="signup-dob-month"
                required
                info="Puedes ingresar una que no sea la tuya, pero deberás recordarla, ya que de lo contrario no podrás restablecer tu contraseña de forma segura."
              >
                Fecha de nacimiento
              </InfoLabel>
              <div className={styles.dobRow}>
                <Dropdown
                  id="signup-dob-month"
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
          )}
          <Checkbox
            checked={addPassword}
            onChange={(_, d) => setAddPassword(d.checked === true)}
            label="Añadir contraseña para ingresar, ya que por defecto tendrás que autenticarte a través del código que se te envíe por correo electrónico."
          />
          {addPassword && (
            <>
              <div className={styles.field}>
                <InfoLabel
                  htmlFor="signup-password"
                  required
                  info="La contraseña debe de tener 8 caracteres, al menos una mayúscula y al menos una minúscula."
                >
                  Contraseña
                </InfoLabel>
                <Input
                  id="signup-password"
                  size={ctlSize}
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(_, d) => setPassword(d.value)}
                  contentAfter={
                    <Button
                      appearance="transparent"
                      size="small"
                      icon={
                        showPwd ? <EyeOffRegular /> : <EyeRegular />
                      }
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
                        showPwdConfirm ? (
                          <EyeOffRegular />
                        ) : (
                          <EyeRegular />
                        )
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
            </>
          )}
          <Button size={ctlSize}
            type="submit"
            appearance="primary"
            className={styles.next}
            disabled={!detailsValid}
          >
            {addAuthInfo || addPassword ? "Siguiente" : "Omitir"}
          </Button>
        </form>
      </AuthCard>
    );
  } else {
    const accountValid =
      firstName.trim() &&
      lastName.trim() &&
      employeeId.trim() &&
      department.trim();
    card = (
      <AuthCard
        onBack={() => goTo("details")}
        email={email}
        title="Información de la cuenta"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (accountValid) router.push("/");
          }}
          className={styles.form}
        >
          <Field label="Nombre" required className={styles.field}>
            <Input
              size={ctlSize}
              value={firstName}
              onChange={(_, d) => setFirstName(d.value)}
              autoFocus
            />
          </Field>
          <Field label="Apellidos" required className={styles.field}>
            <Input
              size={ctlSize}
              value={lastName}
              onChange={(_, d) => setLastName(d.value)}
            />
          </Field>
          <div className={styles.field}>
            <InfoLabel
              htmlFor="signup-employee-id"
              required
              info="Solo puedes ingresar números."
            >
              Número de empleado
            </InfoLabel>
            <Input
              id="signup-employee-id"
              size={ctlSize}
              type="text"
              inputMode="numeric"
              value={employeeId}
              onChange={(_, d) =>
                setEmployeeId(d.value.replace(/\D/g, ""))
              }
            />
          </div>
          <Field label="Departamento" required className={styles.field}>
            <Combobox
              size={ctlSize}
              freeform
              clearable
              className={styles.fullWidth}
              value={department}
              selectedOptions={department ? [department] : []}
              onOptionSelect={(_, d) => setDepartment(d.optionText ?? "")}
              onChange={(e) =>
                setDepartment((e.target as HTMLInputElement).value)
              }
            >
              {DEPARTMENTS.filter((d) =>
                d
                  .toLocaleLowerCase("es")
                  .includes(department.toLocaleLowerCase("es")),
              ).map((d) => (
                <Option key={d} value={d}>
                  {d}
                </Option>
              ))}
            </Combobox>
          </Field>
          <Button
            size={ctlSize}
            type="submit"
            appearance="primary"
            className={styles.next}
            disabled={!accountValid}
          >
            Crear cuenta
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
