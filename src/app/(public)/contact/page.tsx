const input = "w-full rounded-lg border bg-white px-3 py-2";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 py-12">
      <h1 className="text-3xl font-semibold text-primary">Contact Us</h1>
      <p>Questions, or want to join as a catering partner? Write to us.</p>
      <form
        action="mailto:murad@gmail.com"
        method="post"
        encType="text/plain"
        className="space-y-3"
      >
        <input name="name" required placeholder="Your name" className={input} />
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Message"
          className={input}
        />
        <button className="w-full rounded-lg bg-accent py-2 font-medium text-accent-foreground transition hover:bg-[#C99634]">
          Send via Email
        </button>
      </form>
    </div>
  );
}