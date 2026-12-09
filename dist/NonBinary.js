import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/NonBinary.ts
const NonBinary = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 2v10" }), path({ d: "m8.5 4 7 4" }), path({ d: "m8.5 8 7-4" }), circle({
		cx: "12",
		cy: "17",
		r: "5"
	}));
};
export { NonBinary };

//# sourceMappingURL=NonBinary.js.map