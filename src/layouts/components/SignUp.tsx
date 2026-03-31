import Link from "next/link";
import PasswordField from "./PasswordField";

const SignUp = () => {

  return (
    <form action="" className="mt-8 grid grid-cols-2 gap-5">
      <div className="col-span-2">
        <label htmlFor="name" className="form-label">
          Your Full Name
        </label>
        <input
          type="text"
          className="form-input bg-lighter"
          placeholder="Type Your Full Name"
          name="name"
          id="name"
          required
        />
      </div>

      <div className="col-span-2">
        <label htmlFor="email" className="form-label">
          Your Email
        </label>
        <input
          type="email"
          className="form-input bg-lighter"
          placeholder="joneemail@gmail.com"
          name="email"
          id="email"
          required
        />
      </div>

      <div className="sm:col-span-1 col-span-2">
        <PasswordField
          label={"Password"}
          placeholder={"Your password"}
          name={"password"}
        />
      </div>
      <div className="sm:col-span-1 col-span-2">
        <PasswordField
          label={"Confirm Password"}
          placeholder={"Confirm your password"}
          name={"confirm_password"}
        />
      </div>
      <div className="col-span-2">
        <label htmlFor="agree_policy" className="flex items-center gap-2">
          <input
            type="checkbox"
            id="agree_policy"
            name="agree_policy"
            required
          />{" "}
          I agree to the{" "}
          <Link href="/terms-of-service" className="text-primary underline">
            Terms and Conditions
          </Link>
        </label>

        <button
          className="btn btn-primary w-full mt-6 mb-4 rounded-full"
          type="submit"
        >
          Sign Up
        </button>

        <p className="text-center text-lg">
          Have an account ?{" "}
          <Link href="/signin" className="text-primary underline">
            Log In
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignUp;
