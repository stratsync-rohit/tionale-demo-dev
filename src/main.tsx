import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Dynamically load client theme if present and add .client-theme class to <body>
const clientThemeHref = "/client-theme.css";
fetch(clientThemeHref, { method: "HEAD" })
	.then((res) => {
		if (res.ok) {
			const link = document.createElement("link");
			link.rel = "stylesheet";
			link.href = clientThemeHref;
			document.head.appendChild(link);
			document.body.classList.add("client-theme");
		}
	})
	.finally(() => {
		createRoot(document.getElementById("root")!).render(<App />);
	});
