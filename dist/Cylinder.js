import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Cylinder.ts
const Cylinder = (props = {}) => {
	const { ellipse, path } = van.tags(svgNamespace);
	return LucideIcon(props, ellipse({
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3"
	}), path({ d: "M3 5v14a9 3 0 0 0 18 0V5" }));
};
export { Cylinder };

//# sourceMappingURL=Cylinder.js.map