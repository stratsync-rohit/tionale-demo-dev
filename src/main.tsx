
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { Provider } from "react-redux";
import store from "./store";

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
		createRoot(document.getElementById("root")!).render(
			<Provider store={store}>
				<App />
			</Provider>
		);
	});
