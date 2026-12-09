import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Dice4.ts
const Dice4 = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2"
	}), path({ d: "M16 8h.01" }), path({ d: "M8 8h.01" }), path({ d: "M8 16h.01" }), path({ d: "M16 16h.01" }));
};
export { Dice4 };

//# sourceMappingURL=Dice4.js.map