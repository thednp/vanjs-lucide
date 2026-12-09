import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/UserRoundX.ts
const UserRoundX = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 21a8 8 0 0 1 11.873-7" }), circle({
		cx: "10",
		cy: "8",
		r: "5"
	}), path({ d: "m17 17 5 5" }), path({ d: "m22 17-5 5" }));
};
export { UserRoundX };

//# sourceMappingURL=UserRoundX.js.map