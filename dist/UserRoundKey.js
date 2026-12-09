import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRoundKey.ts
const UserRoundKey = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M19 11v6" }), path({ d: "M19 13h2" }), path({ d: "M2 21a8 8 0 0 1 12.868-6.349" }), circle({
		cx: "10",
		cy: "8",
		r: "5"
	}), circle({
		cx: "19",
		cy: "19",
		r: "2"
	}));
};
export { UserRoundKey };

//# sourceMappingURL=UserRoundKey.js.map