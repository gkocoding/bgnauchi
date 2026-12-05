import { describe, expect, it } from "vitest";
import { registrationSchema } from "@/bg/lib/registration";

const validInput = {
  username: "uchenik7",
  email: "student@example.org",
  password: "sigurna-parola-8",
  termsAccepted: true,
  ageConfirmed: true,
};

describe("registration consent and data limits", () => {
  it("rejects registration without accepting the terms and privacy policy", () => {
    const result = registrationSchema.safeParse({ ...validInput, termsAccepted: false });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(
      "Приеми условията и поверителността, за да продължиш.",
    );
  });

  it("rejects registration without age or parental confirmation", () => {
    const result = registrationSchema.safeParse({ ...validInput, ageConfirmed: false });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe("Потвърди възрастта или родителското съгласие.");
  });

  it("requires a password of at least eight characters", () => {
    expect(registrationSchema.safeParse({ ...validInput, password: "1234567" }).success).toBe(
      false,
    );
    expect(registrationSchema.safeParse({ ...validInput, password: "12345678" }).success).toBe(
      true,
    );
  });

  it("does not add marketing or other unnecessary fields", () => {
    const result = registrationSchema.parse({
      ...validInput,
      marketing: true,
      birthDate: "2015-01-01",
    });
    expect(Object.keys(result).sort()).toEqual([
      "ageConfirmed",
      "email",
      "password",
      "termsAccepted",
      "username",
    ]);
    expect(result).not.toHaveProperty("marketing");
    expect(result).not.toHaveProperty("birthDate");
  });
});
