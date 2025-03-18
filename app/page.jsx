import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Put names to faces</h1>
      <p>Help for working out who is in an unlabelled family photo.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Ask relatives; they usually know.</small></p>
    </main>
  );
}
