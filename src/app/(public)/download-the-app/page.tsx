import type { Metadata } from "next";
import DownloadAppPage from "./DownloadAppPage";
import "./styles.css";

export const metadata: Metadata = {
  title: "Download the App | AttoLearn",
  description: "Open AttoLearn on your phone or tablet using the same account you use on the web.",
};

export default function Page() { return <DownloadAppPage />; }
