import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ShipWheel.ts
const ShipWheel = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "8"
	}), path({ d: "M12 2v7.5" }), path({ d: "m19 5-5.23 5.23" }), path({ d: "M22 12h-7.5" }), path({ d: "m19 19-5.23-5.23" }), path({ d: "M12 14.5V22" }), path({ d: "M10.23 13.77 5 19" }), path({ d: "M9.5 12H2" }), path({ d: "M10.23 10.23 5 5" }), circle({
		cx: "12",
		cy: "12",
		r: "2.5"
	}));
};
export { ShipWheel };

//# sourceMappingURL=ShipWheel.js.map