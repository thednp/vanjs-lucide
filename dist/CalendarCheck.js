import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CalendarCheck.ts
const CalendarCheck = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M8 2v4" }), path({ d: "M16 2v4" }), rect({
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2"
	}), path({ d: "M3 10h18" }), path({ d: "m9 16 2 2 4-4" }));
};
export { CalendarCheck };

//# sourceMappingURL=CalendarCheck.js.map