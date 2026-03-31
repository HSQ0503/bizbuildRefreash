import Link from "next/link";
import PasswordField from "./PasswordField";

const SignIn = () => {
  return (
    <form action="" className="mt-8 grid grid-cols-2 gap-5">
      <div className="col-span-2">
        <label htmlFor="email" className="form-label">
          Your Email
        </label>
        <input
          type="email"
          className="form-input bg-lighter"
          placeholder="Type Your Email"
          name="email"
          id="email"
          required
        />
      </div>

      <div className="col-span-2">
        <Link
          href="/"
          className="text-lg  float-right mb-2 text-primary underline"
        >
          Forgot Password?
        </Link>

        <PasswordField
          label={"Password"}
          placeholder={"Your password"}
          name={"password"}
        />
      </div>

      <div className="col-span-2">
        <button
          className="btn btn-primary w-full mt-6 mb-4 rounded-full"
          type="submit"
        >
          Sign In
        </button>

        <p className="text-center text-lg">
          Don{"'"}t have an account?{" "}
          <Link href="/signup" className="text-primary underline">
            Sign up for Free
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignIn;
