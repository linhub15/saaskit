export function Login() {
  return (
    <>
      <form
        action="https://127.0.0.1:8000/api/auth/signin?success_url=/protected"
        method="GET"
      >
        <button type="submit">Sign in with Google</button>
      </form>
    </>
  );
}
