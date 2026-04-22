import SignUpForm from "../components/SignUpForm";

function SignUp() {
  return (
    <section className="container page">
      <div className="panel">
        <h2>Sign Up</h2>
        <p>Create your academic profile to join the student community.</p>
      </div>

      <SignUpForm />
    </section>
  );
}

export default SignUp;
