import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Database.ts
const Database = (props = {}) => {
	const { ellipse, path } = van.tags(svgNamespace);
	return LucideIcon(props, ellipse({
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3"
	}), path({ d: "M3 5V19A9 3 0 0 0 21 19V5" }), path({ d: "M3 12A9 3 0 0 0 21 12" }));
};
export { Database };

//# sourceMappingURL=Database.js.map