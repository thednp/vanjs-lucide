import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Link2Off.ts
const Link2Off = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M9 17H7A5 5 0 0 1 7 7" }), path({ d: "M15 7h2a5 5 0 0 1 4 8" }), line({
		x1: "8",
		x2: "12",
		y1: "12",
		y2: "12"
	}), line({
		x1: "2",
		x2: "22",
		y1: "2",
		y2: "22"
	}));
};
export { Link2Off };

//# sourceMappingURL=Link2Off.js.map