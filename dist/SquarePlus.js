import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquarePlus.ts
const SquarePlus = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M8 12h8" }), path({ d: "M12 8v8" }));
};
export { SquarePlus };

//# sourceMappingURL=SquarePlus.js.map