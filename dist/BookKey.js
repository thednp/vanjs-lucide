import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/BookKey.ts
const BookKey = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M13 2H6.5A2.5 2.5 0 0 0 4 4.5v15" }), path({ d: "M17 2v6" }), path({ d: "M17 4h2" }), path({ d: "M20 15.2V21a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }), circle({
		cx: "17",
		cy: "10",
		r: "2"
	}));
};
export { BookKey };

//# sourceMappingURL=BookKey.js.map