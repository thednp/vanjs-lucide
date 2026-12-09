import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Waypoints.ts
const Waypoints = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m10.586 5.414-5.172 5.172" }), path({ d: "m18.586 13.414-5.172 5.172" }), path({ d: "M6 12h12" }), circle({
		cx: "12",
		cy: "20",
		r: "2"
	}), circle({
		cx: "12",
		cy: "4",
		r: "2"
	}), circle({
		cx: "20",
		cy: "12",
		r: "2"
	}), circle({
		cx: "4",
		cy: "12",
		r: "2"
	}));
};
export { Waypoints };

//# sourceMappingURL=Waypoints.js.map