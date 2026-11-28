"use client";

import { CircleAlert } from "lucide-react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="container inner-page"><div className="empty-state" role="alert"><CircleAlert size={38} /><h1>Wystąpił błąd podczas wczytywania</h1><p>Spróbuj ponownie za chwilę.</p><button className="btn btn-primary" type="button" onClick={reset}>Spróbuj ponownie</button></div></div>;
}
