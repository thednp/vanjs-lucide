import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ListTodo.ts
const ListTodo = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M13 5h8" }), path({ d: "M13 12h8" }), path({ d: "M13 19h8" }), path({ d: "m3 17 2 2 4-4" }), rect({
		x: "3",
		y: "4",
		width: "6",
		height: "6",
		rx: "1"
	}));
};
export { ListTodo };

//# sourceMappingURL=ListTodo.js.map