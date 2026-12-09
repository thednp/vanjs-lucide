import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Key.ts
const Key = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }), path({ d: "m21 2-9.6 9.6" }), circle({
		cx: "7.5",
		cy: "15.5",
		r: "5.5"
	}));
};
export { Key };

//# sourceMappingURL=Key.js.map