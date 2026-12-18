import HomePage from "./home-client";

// Self-referencing canonical for the homepage (resolved against metadataBase).
export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomePage />;
}
