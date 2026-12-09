import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Torus.ts
const Torus = (props = {}) => {
	const { ellipse } = van.tags(svgNamespace);
	return LucideIcon(props, ellipse({
		cx: "12",
		cy: "11",
		rx: "3",
		ry: "2"
	}), ellipse({
		cx: "12",
		cy: "12.5",
		rx: "10",
		ry: "8.5"
	}));
};
export { Torus };

//# sourceMappingURL=Torus.js.map