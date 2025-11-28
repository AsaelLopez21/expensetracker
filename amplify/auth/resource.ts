import { defineAuth } from "@aws-amplify/backend";
export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: "CODE",
      verificationEmailSubject: "Bienvenido a ExpenseTracker!",
      verificationEmailBody: (createCode) =>
        `Confirma tu cuenta usando este código: ${createCode()}`,
    },
  },
});
