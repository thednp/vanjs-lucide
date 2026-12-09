import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserKey.ts
const UserKey = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M20 11v6" }), path({ d: "M20 13h2" }), path({ d: "M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" }), circle({
		cx: "10",
		cy: "7",
		r: "4"
	}), circle({
		cx: "20",
		cy: "19",
		r: "2"
	}));
};
export { UserKey };

//# sourceMappingURL=UserKey.js.map