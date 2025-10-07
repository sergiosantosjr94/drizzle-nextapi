"use client";

import { loginUser } from "@/actions/login-actions";
import { useState } from "react";

const LoginPage = () => {
  const [message, setMessage] = useState<string>("Teste");
  return (
    <div className="flex flex-col justify-center items-center">
      <button
        onClick={async () => {
          // Typesafe action called from client.
          const res = await loginUser({
            username: "johndoe",
            password: "123456",
          });

          console.log(res);
          // Result keys.
          const { data, validationErrors, serverError } = res;

          if (validationErrors || serverError) {
            console.error(validationErrors, serverError);
            return;
          }
          if (data?.success) {
            setMessage(data.success);
          }
        }}
      >
        Log in
      </button>
      {message}
    </div>
  );
};
export default LoginPage;
