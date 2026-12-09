import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Music.ts
const Music = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M9 18V5l12-2v13" }), circle({
		cx: "6",
		cy: "18",
		r: "3"
	}), circle({
		cx: "18",
		cy: "16",
		r: "3"
	}));
};
export { Music };

//# sourceMappingURL=Music.js.map