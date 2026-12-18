import type { Metadata } from "next";
import { Suspense } from "react";
import JoinChooser from "./JoinChooser";
import "./styles.css";

export const metadata: Metadata = { title: "Join | AttoLearn" };

export default function Page() { return <Suspense fallback={<div className="mx-auto max-w-[1150px] px-4 py-16">Loading Join options…</div>}><JoinChooser /></Suspense>; }
