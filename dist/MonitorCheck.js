import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/MonitorCheck.ts
const MonitorCheck = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m9 10 2 2 4-4" }), rect({
		width: "20",
		height: "14",
		x: "2",
		y: "3",
		rx: "2"
	}), path({ d: "M12 17v4" }), path({ d: "M8 21h8" }));
};
export { MonitorCheck };

//# sourceMappingURL=MonitorCheck.js.map