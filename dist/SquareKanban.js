import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareKanban.ts
const SquareKanban = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M8 7v7" }), path({ d: "M12 7v4" }), path({ d: "M16 7v9" }));
};
export { SquareKanban };

//# sourceMappingURL=SquareKanban.js.map