import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/MonitorPause.ts
const MonitorPause = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M10 13V7" }), path({ d: "M14 13V7" }), rect({
		width: "20",
		height: "14",
		x: "2",
		y: "3",
		rx: "2"
	}), path({ d: "M12 17v4" }), path({ d: "M8 21h8" }));
};
export { MonitorPause };

//# sourceMappingURL=MonitorPause.js.map