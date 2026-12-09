import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Mars.ts
const Mars = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M16 3h5v5" }), path({ d: "m21 3-6.75 6.75" }), circle({
		cx: "10",
		cy: "14",
		r: "6"
	}));
};
export { Mars };

//# sourceMappingURL=Mars.js.map