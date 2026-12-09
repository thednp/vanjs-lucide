import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Venus.ts
const Venus = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 15v7" }), path({ d: "M9 19h6" }), circle({
		cx: "12",
		cy: "9",
		r: "6"
	}));
};
export { Venus };

//# sourceMappingURL=Venus.js.map