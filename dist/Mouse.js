import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Mouse.ts
const Mouse = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		x: "5",
		y: "2",
		width: "14",
		height: "20",
		rx: "7"
	}), path({ d: "M12 6v4" }));
};
export { Mouse };

//# sourceMappingURL=Mouse.js.map