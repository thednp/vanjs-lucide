import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Bandage.ts
const Bandage = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M10 10.01h.01" }), path({ d: "M10 14.01h.01" }), path({ d: "M14 10.01h.01" }), path({ d: "M14 14.01h.01" }), path({ d: "M18 6v12" }), path({ d: "M6 6v12" }), rect({
		x: "2",
		y: "6",
		width: "20",
		height: "12",
		rx: "2"
	}));
};
export { Bandage };

//# sourceMappingURL=Bandage.js.map