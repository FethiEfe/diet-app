export default function Login() {
  return (
    <div className="max-w-sm mx-auto text-center space-y-4 py-12">
      <h1 className="text-xl font-semibold">Sign in</h1>
      <p className="text-sm text-neutral-500">
        Sign-in uses your Google account. The button below needs a Google OAuth
        client ID configured in the API before it will work end to end.
      </p>
      <button
        type="button"
        className="border border-neutral-300 rounded-md px-4 py-2 text-sm hover:bg-neutral-50"
      >
        Sign in with Google
      </button>
    </div>
  )
}
