import dynamic from "next/dynamic";
const App = dynamic(() => import("../components/TheRealSyllabus"), { ssr: false });
export default function Home() { return <App />; }
