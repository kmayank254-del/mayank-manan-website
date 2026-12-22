export default function Loading() {
  return (
    <section className="container-site py-24" aria-busy="true">
      <div className="h-4 w-32 rounded bg-ember" />
      <div className="mt-6 h-14 max-w-xl rounded-xl bg-ember" />
      <div className="mt-6 h-6 max-w-lg rounded bg-ember/70" />
    </section>
  );
}
